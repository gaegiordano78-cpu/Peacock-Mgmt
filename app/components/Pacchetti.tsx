// @ts-nocheck
"use client";
import { useEffect, useMemo, useState } from "react";

// Pack cliente (solo admin): crea, invia, legge le scelte, passa alle polas, chiude.
const BASE = "https://digitals.peacockmodels.com/p/";
const btn = { padding: "10px 14px", borderRadius: 12, border: "1px solid #ddd", background: "#fff", color: "#111", cursor: "pointer", font: "inherit", fontSize: 14 };
const dark = { ...btn, background: "#111", color: "#fff", border: "1px solid #111" };
const input = { width: "100%", padding: 12, border: "1px solid #ddd", borderRadius: 10, font: "inherit", boxSizing: "border-box", minWidth: 0 };
const pill = (bg, fg = "#111") => ({ display: "inline-block", padding: "2px 8px", borderRadius: 100, background: bg, color: fg, fontSize: 11, letterSpacing: ".04em" });
const SCELTA = { si: ["SÌ", "#111", "#fff"], forse: ["FORSE", "#E9E4D8"], no: ["NO", "#F2F2F2", "#999"] };
const STATO = { bozza: "Bozza", inviato: "Inviato", chiuso: "Chiuso" };
const fmt = d => d ? new Date(d).toLocaleString("it-IT", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : "";

export default function Pacchetti({ client, onBack }) {
  const [packs, setPacks] = useState([]);
  const [modelle, setModelle] = useState([]);
  const [open, setOpen] = useState(null);          // pack aperto
  const [righe, setRighe] = useState([]);          // pacchetto_modelli del pack aperto
  const [nuovo, setNuovo] = useState(null);        // form nuovo pack
  const [cerca, setCerca] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const toast = t => { setMsg(t); setTimeout(() => setMsg(""), 2500); };

  const loadPacks = async () => {
    const { data, error } = await client.from("pacchetti")
      .select("*, pacchetto_modelli(scelta)").order("created_at", { ascending: false }).limit(100);
    if (error) return toast("Errore: " + error.message);
    setPacks(data || []);
  };
  const loadRighe = async id => {
    const { data } = await client.from("pacchetto_modelli").select("*").eq("pacchetto_id", id).order("posizione");
    setRighe(data || []);
  };

  useEffect(() => {
    loadPacks();
    client.from("modelle").select("id,nome,pola_primo_piano,pola_mezzo_busto,foto_profilo").order("nome")
      .then(({ data }) => setModelle(data || []));
  }, []);

  const byId = useMemo(() => Object.fromEntries(modelle.map(m => [m.id, m])), [modelle]);
  const thumb = m => m && (m.foto_profilo || m.pola_primo_piano || m.pola_mezzo_busto);

  const apri = async p => { setOpen(p); setNuovo(null); await loadRighe(p.id); };
  const aggiorna = async patch => {
    setBusy(true);
    const { data, error } = await client.from("pacchetti").update(patch).eq("id", open.id).select().single();
    setBusy(false);
    if (error) return toast("Errore: " + error.message);
    setOpen(data); loadPacks();
  };
  const copia = async p => {
    try { await navigator.clipboard.writeText(BASE + p.token); toast("Link copiato ✓"); }
    catch { prompt("Copia il link", BASE + p.token); }
  };

  const salvaNuovo = async invia => {
    if (!nuovo.cliente.trim()) return toast("Scrivi il cliente");
    if (!nuovo.ids.length) return toast("Scegli almeno un modello");
    setBusy(true);
    const { data: p, error } = await client.from("pacchetti").insert({
      cliente: nuovo.cliente.trim().toUpperCase(),
      titolo: nuovo.titolo.trim().toUpperCase() || null,
      messaggio: nuovo.messaggio.trim() || null,
      stato: invia ? "inviato" : "bozza",
    }).select().single();
    if (error) { setBusy(false); return toast("Errore: " + error.message); }
    const { error: e2 } = await client.from("pacchetto_modelli")
      .insert(nuovo.ids.map((id, i) => ({ pacchetto_id: p.id, modella_id: id, posizione: i })));
    setBusy(false);
    if (e2) return toast("Errore modelli: " + e2.message);
    if (invia) copia(p);
    await loadPacks(); apri(p);
  };

  const elimina = async () => {
    if (!confirm("Eliminare questo pack? Il link smette di funzionare.")) return;
    await client.from("pacchetti").delete().eq("id", open.id);
    setOpen(null); loadPacks();
  };

  const conta = p => {
    const c = { si: 0, forse: 0, no: 0 };
    (p.pacchetto_modelli || []).forEach(r => { if (r.scelta) c[r.scelta]++; });
    return c;
  };

  const header = (title, back) => (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18, gap: 8 }}>
      <button style={btn} onClick={back}>←</button>
      <div style={{ fontWeight: 700, fontSize: 18, flex: 1, textAlign: "center" }}>{title}</div>
      <div style={{ width: 44 }} />
    </div>
  );

  // ── NUOVO PACK ──
  if (nuovo) {
    const term = cerca.trim().toLowerCase();
    const lista = modelle.filter(m => !term || (m.nome || "").toLowerCase().includes(term));
    const sposta = (i, d) => setNuovo(n => {
      const ids = [...n.ids]; const j = i + d; if (j < 0 || j >= ids.length) return n;
      [ids[i], ids[j]] = [ids[j], ids[i]]; return { ...n, ids };
    });
    return (
      <div style={{ maxWidth: 760, margin: "0 auto", padding: 20 }}>
        {header("Nuovo pack", () => setNuovo(null))}
        <div style={{ display: "grid", gap: 10, marginBottom: 18 }}>
          <input style={input} placeholder="Cliente (es. DIESEL)" value={nuovo.cliente} onChange={e => setNuovo({ ...nuovo, cliente: e.target.value })} />
          <input style={input} placeholder="Titolo (facoltativo, es. SS27 UOMO)" value={nuovo.titolo} onChange={e => setNuovo({ ...nuovo, titolo: e.target.value })} />
          <textarea style={{ ...input, minHeight: 60 }} placeholder="Una riga per il cliente (facoltativa, in inglese se estero)" value={nuovo.messaggio} onChange={e => setNuovo({ ...nuovo, messaggio: e.target.value })} />
        </div>

        {nuovo.ids.length > 0 && (
          <div style={{ marginBottom: 18 }}>
            <div style={{ fontSize: 12, color: "#767676", marginBottom: 6 }}>Nel pack, in quest'ordine ({nuovo.ids.length})</div>
            {nuovo.ids.map((id, i) => (
              <div key={id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0", borderBottom: "1px solid #f0f0f0" }}>
                <span style={{ width: 22, color: "#999", fontSize: 12 }}>{i + 1}</span>
                <span style={{ flex: 1 }}>{byId[id]?.nome}</span>
                <button style={{ ...btn, padding: "4px 10px" }} onClick={() => sposta(i, -1)}>↑</button>
                <button style={{ ...btn, padding: "4px 10px" }} onClick={() => sposta(i, 1)}>↓</button>
                <button style={{ ...btn, padding: "4px 10px" }} onClick={() => setNuovo({ ...nuovo, ids: nuovo.ids.filter(x => x !== id) })}>✕</button>
              </div>
            ))}
          </div>
        )}

        <input style={{ ...input, marginBottom: 10 }} placeholder="Cerca modello" value={cerca} onChange={e => setCerca(e.target.value)} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))", gap: 10, maxHeight: 420, overflowY: "auto", marginBottom: 18 }}>
          {lista.map(m => {
            const on = nuovo.ids.includes(m.id);
            return (
              <div key={m.id} onClick={() => setNuovo({ ...nuovo, ids: on ? nuovo.ids.filter(x => x !== m.id) : [...nuovo.ids, m.id] })}
                style={{ cursor: "pointer", border: on ? "2px solid #111" : "2px solid transparent", borderRadius: 10, padding: 3 }}>
                <div style={{ aspectRatio: "3/4", background: "#F2F2F2", borderRadius: 8, overflow: "hidden" }}>
                  {thumb(m) && <img src={thumb(m)} alt="" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
                </div>
                <div style={{ fontSize: 11, marginTop: 4, lineHeight: 1.2 }}>{m.nome}</div>
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", gap: 8, position: "sticky", bottom: 0, background: "#fff", padding: "10px 0" }}>
          <button style={{ ...btn, flex: 1 }} disabled={busy} onClick={() => salvaNuovo(false)}>Salva bozza</button>
          <button style={{ ...dark, flex: 2 }} disabled={busy} onClick={() => salvaNuovo(true)}>Crea e copia il link</button>
        </div>
        {msg && <Toast t={msg} />}
      </div>
    );
  }

  // ── DETTAGLIO PACK ──
  if (open) {
    const ordinate = [...righe].sort((a, b) => (a.scelta === "si" ? 0 : a.scelta === "forse" ? 1 : a.scelta ? 3 : 2) - (b.scelta === "si" ? 0 : b.scelta === "forse" ? 1 : b.scelta ? 3 : 2) || a.posizione - b.posizione);
    const si = righe.filter(r => r.scelta === "si").length;
    return (
      <div style={{ maxWidth: 760, margin: "0 auto", padding: 20 }}>
        {header(open.cliente, () => { setOpen(null); loadPacks(); })}
        {open.titolo && <div style={{ textAlign: "center", color: "#767676", marginTop: -10, marginBottom: 14 }}>{open.titolo}</div>}
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "center", marginBottom: 14 }}>
          <span style={pill("#F2F2F2")}>{STATO[open.stato]}</span>
          <span style={pill("#F2F2F2")}>{open.fase === "polas" ? "Fase polas" : "Fase selezione"}</span>
          {open.visto_il ? <span style={pill("#E6F2E6")}>Aperto {fmt(open.visto_il)}</span> : open.stato !== "bozza" && <span style={pill("#F2F2F2", "#999")}>Non ancora aperto</span>}
          {open.selezione_il && <span style={pill("#111", "#fff")}>Selezione {fmt(open.selezione_il)}</span>}
        </div>

        <div style={{ display: "grid", gap: 8, marginBottom: 20 }}>
          {open.stato === "bozza" && <button style={dark} disabled={busy} onClick={async () => { await aggiorna({ stato: "inviato" }); copia(open); }}>Attiva e copia il link</button>}
          {open.stato !== "bozza" && <button style={dark} onClick={() => copia(open)}>Copia il link</button>}
          {open.stato !== "bozza" && open.fase === "selezione" && (
            <button style={btn} disabled={busy || !si} onClick={() => aggiorna({ fase: "polas" })}>
              Passa alle polas ({si} con Sì) — stesso link
            </button>
          )}
          {open.fase === "polas" && <button style={btn} disabled={busy} onClick={() => aggiorna({ fase: "selezione" })}>Torna alla selezione</button>}
          {open.stato === "inviato" && <button style={btn} disabled={busy} onClick={() => aggiorna({ stato: "chiuso" })}>Chiudi (il cliente vede, non sceglie più)</button>}
          {open.stato === "chiuso" && <button style={btn} disabled={busy} onClick={() => aggiorna({ stato: "inviato" })}>Riapri</button>}
        </div>

        {ordinate.map(r => {
          const m = byId[r.modella_id]; const s = SCELTA[r.scelta];
          return (
            <div key={r.id} style={{ display: "flex", gap: 12, alignItems: "center", padding: "8px 0", borderBottom: "1px solid #f0f0f0" }}>
              <div style={{ width: 48, height: 64, background: "#F2F2F2", borderRadius: 6, overflow: "hidden", flexShrink: 0 }}>
                {thumb(m) && <img src={thumb(m)} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600 }}>{m?.nome || r.modella_id}</div>
                {r.nota_cliente && <div style={{ fontSize: 13, color: "#555", marginTop: 2 }}>“{r.nota_cliente}”</div>}
              </div>
              {s ? <span style={pill(s[1], s[2])}>{s[0]}</span> : <span style={pill("#fff", "#bbb")}>—</span>}
            </div>
          );
        })}

        <button style={{ ...btn, marginTop: 30, color: "#B00020" }} onClick={elimina}>Elimina pack</button>
        {msg && <Toast t={msg} />}
      </div>
    );
  }

  // ── LISTA ──
  return (
    <div style={{ maxWidth: 760, margin: "0 auto", padding: 20 }}>
      {header("Pack clienti", onBack)}
      <button style={{ ...dark, width: "100%", marginBottom: 18 }} onClick={() => { setCerca(""); setNuovo({ cliente: "", titolo: "", messaggio: "", ids: [] }); }}>+ Nuovo pack</button>
      {packs.length === 0 && <div style={{ textAlign: "center", color: "#999", padding: 40 }}>Nessun pack</div>}
      {packs.map(p => {
        const c = conta(p); const tot = (p.pacchetto_modelli || []).length;
        return (
          <div key={p.id} onClick={() => apri(p)} style={{ cursor: "pointer", padding: "12px 0", borderBottom: "1px solid #f0f0f0" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
              <span style={{ fontWeight: 700 }}>{p.cliente}{p.titolo ? <span style={{ fontWeight: 400, color: "#767676" }}> · {p.titolo}</span> : null}</span>
              <span style={{ fontSize: 12, color: "#999" }}>{fmt(p.created_at)}</span>
            </div>
            <div style={{ display: "flex", gap: 6, marginTop: 6, flexWrap: "wrap" }}>
              <span style={pill("#F2F2F2")}>{STATO[p.stato]}</span>
              {p.fase === "polas" && <span style={pill("#F2F2F2")}>Polas</span>}
              <span style={pill("#F2F2F2")}>{tot} modelli</span>
              {p.selezione_il && <span style={pill("#111", "#fff")}>{c.si} sì · {c.forse} forse · {c.no} no</span>}
              {!p.selezione_il && p.visto_il && <span style={pill("#E6F2E6")}>Aperto</span>}
            </div>
          </div>
        );
      })}
      {msg && <Toast t={msg} />}
    </div>
  );
}

function Toast({ t }) {
  return <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", background: "#111", color: "#fff", padding: "10px 18px", borderRadius: 100, fontSize: 14, zIndex: 200 }}>{t}</div>;
}
