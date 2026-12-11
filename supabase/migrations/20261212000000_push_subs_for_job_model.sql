-- Iscrizioni push del solo model di un job: usata per la notifica "bonifico effettuato".
create or replace function public.get_push_subs_job(p_job_id bigint)
returns table(endpoint text, p256dh text, auth text)
language plpgsql
security definer
set search_path to ''
as $$
begin
  if not public.is_admin() then raise exception 'Non autorizzato'; end if;
  return query
    select s.endpoint, s.p256dh, s.auth
    from public.jobs j
    join public.modelle m on upper(trim(m.nome)) = upper(trim(j.modella))
    join public.push_subs s on s.user_id = m.user_id
    where j.id = p_job_id;
end $$;

revoke execute on function public.get_push_subs_job(bigint) from public, anon;
grant execute on function public.get_push_subs_job(bigint) to authenticated, service_role;
