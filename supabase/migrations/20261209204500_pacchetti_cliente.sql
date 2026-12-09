-- Peacock Mgmt: pack cliente con selezione
-- Crea solo oggetti nuovi: non tocca modelle, jobs, castings né notify-casting.
-- In fase selezione la foto è foto_profilo; se manca, il primo piano (poi il mezzo busto).

create extension if not exists pgcrypto;

-- 1. Il pack: uno per cliente e richiesta. Un solo link per tutto il ciclo.
create table public.pacchetti (
  id uuid primary key default gen_random_uuid(),
  cliente text not null,                       -- MAIUSCOLO, come in jobs.cliente
  titolo text,                                 -- es. "DIESEL SS27 - UOMO"
  messaggio text,                              -- riga in testa al pack, facoltativa
  token text not null unique default encode(gen_random_bytes(12), 'hex'),
  fase text not null default 'selezione'
    check (fase in ('selezione', 'polas')),    -- selezione: foto profilo; polas: solo i scelti, con polas e video
  stato text not null default 'bozza'
    check (stato in ('bozza', 'inviato', 'chiuso')),
  scade_il timestamptz,                        -- null = non scade
  visto_il timestamptz,                        -- prima apertura del cliente
  selezione_il timestamptz,                    -- ultimo invio della selezione
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on public.pacchetti (stato, created_at desc);

-- 2. I modelli nel pack, in ordine, con la scelta del cliente.
create table public.pacchetto_modelli (
  id uuid primary key default gen_random_uuid(),
  pacchetto_id uuid not null references public.pacchetti(id) on delete cascade,
  modella_id text not null references public.modelle(id) on delete cascade,
  posizione int not null default 0,
  scelta text check (scelta in ('si', 'forse', 'no')),   -- null = il cliente non ha scelto
  nota_cliente text check (length(nota_cliente) <= 500),
  scelto_il timestamptz,
  created_at timestamptz not null default now(),
  unique (pacchetto_id, modella_id)
);
create index on public.pacchetto_modelli (pacchetto_id, posizione);
create index on public.pacchetto_modelli (modella_id);

-- updated_at automatico
create or replace function public.touch_updated_at() returns trigger
language plpgsql as $$ begin new.updated_at = now(); return new; end $$;
create trigger pacchetti_touch before update on public.pacchetti
  for each row execute function public.touch_updated_at();

-- 3. Accesso: tabelle chiuse a tutti tranne l'admin. Il cliente passa solo dalle due funzioni sotto.
alter table public.pacchetti enable row level security;
alter table public.pacchetto_modelli enable row level security;
create policy "admin pacchetti" on public.pacchetti
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin pacchetto_modelli" on public.pacchetto_modelli
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- 4. Lettura pubblica del pack dal token (stesso schema di get_digitals).
--    Nome abbreviato come nei digitals, niente misure, niente dati personali.
create or replace function public.get_pacchetto(p_token text)
returns json language plpgsql security definer set search_path = public as $$
declare p public.pacchetti;
begin
  select * into p from public.pacchetti
   where token = p_token and stato <> 'bozza'
     and (scade_il is null or scade_il > now());
  if not found then return null; end if;

  update public.pacchetti set visto_il = now() where id = p.id and visto_il is null;

  return json_build_object(
    'cliente', p.cliente, 'titolo', p.titolo, 'messaggio', p.messaggio,
    'fase', p.fase, 'chiuso', p.stato = 'chiuso',
    'modelli', coalesce((
      select json_agg(json_build_object(
        'id', pm.id,
        'nome', initcap(split_part(trim(m.nome), ' ', 1)) ||
          case when position(' ' in trim(m.nome)) > 0
            then ' ' || upper(left(regexp_replace(trim(m.nome), '^\S+\s+', ''), 1)) || '.' else '' end,
        'foto', coalesce(nullif(m.foto_profilo, ''), nullif(m.pola_primo_piano, ''), nullif(m.pola_mezzo_busto, '')),
        'scelta', pm.scelta,
        'nota', pm.nota_cliente,
        -- polas e video solo in fase polas e solo per i modelli scelti
        'digitals', case when p.fase = 'polas' and pm.scelta = 'si' then json_build_object(
          'pola_primo_piano', m.pola_primo_piano, 'pola_mezzo_busto', m.pola_mezzo_busto,
          'pola_figura_intera', m.pola_figura_intera, 'pola_profilo_sx', m.pola_profilo_sx,
          'pola_profilo_dx', m.pola_profilo_dx, 'pola_mani', m.pola_mani,
          'pola_tatuaggio_1', m.pola_tatuaggio_1, 'pola_tatuaggio_2', m.pola_tatuaggio_2,
          'pola_tatuaggio_3', m.pola_tatuaggio_3,
          'video_1', m.video_1, 'video_2', m.video_2, 'video_3', m.video_3) end
      ) order by pm.posizione)
      from public.pacchetto_modelli pm join public.modelle m on m.id = pm.modella_id
      where pm.pacchetto_id = p.id
        and (p.fase = 'selezione' or pm.scelta = 'si')
    ), '[]'::json)
  );
end $$;

-- 5. Il cliente invia la selezione: [{"id": "<pacchetto_modelli.id>", "scelta": "si", "nota": "..."}]
create or replace function public.invia_selezione(p_token text, p_scelte json)
returns boolean language plpgsql security definer set search_path = public as $$
declare p public.pacchetti;
begin
  select * into p from public.pacchetti
   where token = p_token and stato = 'inviato' and fase = 'selezione'
     and (scade_il is null or scade_il > now());
  if not found then return false; end if;

  update public.pacchetto_modelli pm
     set scelta = s.scelta,
         nota_cliente = left(s.nota, 500),
         scelto_il = now()
    from json_to_recordset(p_scelte) as s(id uuid, scelta text, nota text)
   where pm.id = s.id and pm.pacchetto_id = p.id
     and (s.scelta is null or s.scelta in ('si', 'forse', 'no'));

  update public.pacchetti set selezione_il = now() where id = p.id;
  return true;
end $$;

revoke all on function public.get_pacchetto(text) from public;
revoke all on function public.invia_selezione(text, json) from public;
grant execute on function public.get_pacchetto(text) to anon, authenticated;
grant execute on function public.invia_selezione(text, json) to anon, authenticated;
