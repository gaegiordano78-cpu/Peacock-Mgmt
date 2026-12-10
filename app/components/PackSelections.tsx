"use client";
import { useEffect, useMemo, useState } from "react";

// Selezioni che i clienti inviano dalle pagine pack del sito (sì / forse / no su ogni modello).
const SITE = "https://peacockmodels.com";
const DIGITALS = "https://digitals.peacockmodels.com/d/";
const POLA_FIELDS = ["pola_primo_piano", "pola_mezzo_busto", "pola_figura_intera", "pola_profilo_sx", "pola_profilo_dx", "video_1", "video_2", "video_3"];
const norm = (t: string) => (t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
// "Giusy De Rossi" -> "giusy d", come il nome mostrato sul sito ("Giusy D.")
const shortName = (nome: string) => { const p = norm(nome).split(" "); return p.length > 1 ? `${p[0]} ${p[1][0]}` : p[0] || ""; };

// Collega i modelli del sito (slug e nome breve) alle schede dell'app, per arrivare alle polas.
function buildMatcher(modelle: any[]) {
  const bySlug = new Map<string, any>();
  const byShort = new Map<string, any[]>();
  const byFirst = new Map<string, any[]>();
  for (const m of modelle) {
    const slug = /\/(?:modello|models)\/([^/?#]+)/.exec(m.link_sito || "");
    if (slug) bySlug.set(slug[1].toLowerCase(), m);
    const sh = shortName(m.nome); const first = norm(m.nome).split(" ")[0];
    if (sh) byShort.set(sh, [...(byShort.get(sh) || []), m]);
    if (first) byFirst.set(first, [...(byFirst.get(first) || []), m]);
  }
  return (v: any) => {
    const hit = bySlug.get(String(v.modello_slug || "").toLowerCase());
    if (hit) return hit;
    const n = norm(v.modello_nome);
    const a = byShort.get(n);
    if (a && a.length === 1) return a[0];
    if (!n.includes(" ")) { const b = byFirst.get(n); if (b && b.length === 1) return b[0]; }
    return null;
  };
}
const hasPolas = (m: any) => POLA_FIELDS.some(k => m[k]);
const pageSize = 30;
const button = { padding: "12px 16px", borderRadius: 12, border: "1px solid #ddd", background: "#fff", color: "#111", cursor: "pointer", font: "inherit" };
const chip = (on: boolean) => ({ ...button, padding: "8px 14px", borderRadius: 100, background: on ? "#111" : "#fff", color: on ? "#fff" : "#111", borderColor: on ? "#111" : "#ddd" });
const GROUPS: [string, string, string][] = [["si", "Sì", "#166534"], ["forse", "Forse", "#92400e"], ["no", "No", "#777"]];

export default function PackSelections({ client, onBack }: { client: any; onBack: () => void }) {
  const [rows, setRows] = useState<any[]>([]);
  const [onlyNew, setOnlyNew] = useState(false);
  const [page, setPage] = useState(0);
  const [count, setCount] = useState(0);
  const [refresh, setRefresh] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");
  const [modelle, setModelle] = useState<any[]>([]);
  const [copied, setCopied] = useState("");
  const [opzioni, setOpzioni] = useState<any[]>([]);
  const match = useMemo(() => buildMatcher(modelle), [modelle]);

  useEffect(() => {
    client.from("modelle").select(`id,nome,link_sito,share_token,${POLA_FIELDS.join(",")}`)
      .then(({ data }: any) => setModelle(data || []));
  }, [client]);

  const copyLink = async (id: string, url: string) => {
    try { await navigator.clipboard.writeText(url); setCopied(id); setTimeout(() => setCopied(""), 2500); }
    catch { window.prompt("Copia il link", url); }
  };

  useEffect(() => {
    let active = true;
    setLoading(true); setError("");
    (async () => {
      try {
        let query = client.from("pack_selezioni")
          .select("id,pack_slug,pack_titolo,cliente,nota,stato,created_at,updated_at,pack_selezioni_voci(modello_slug,modello_nome,scelta)", { count: "exact" })
          .order("updated_at", { ascending: false });
        if (onlyNew) query = query.eq("stato", "nuova");
        const result = await query.range(page * pageSize, (page + 1) * pageSize - 1);
        if (result.error) throw new Error("Selezioni non disponibili. Riprova.");
        // Le opzioni si leggono a parte: se la tabella non c'è ancora, le selezioni si vedono lo stesso.
        const ids = (result.data || []).map((r: any) => r.id);
        const opz = ids.length ? await client.from("opzioni").select("selezione_id,modello_nome,modello_slug,data_da,data_a,stato").in("selezione_id", ids) : { data: [] };
        if (active) { setRows(result.data || []); setCount(result.count || 0); setOpzioni(opz.data || []); }
      } catch (e: any) { if (active) { setRows([]); setError(e.message || "Selezioni non disponibili."); } }
      finally { if (active) setLoading(false); }
    })();
    return () => { active = false; };
  }, [client, onlyNew, page, refresh]);

  const setStato = async (id: string, stato: string) => {
    if (busy) return;
    setBusy(id); setError("");
    const { error: e } = await client.from("pack_selezioni").update({ stato }).eq("id", id);
    if (e) setError("Non sono riuscito ad aggiornare la selezione. Riprova.");
    else setRows(list => list.map(r => r.id === id ? { ...r, stato } : r));
    setBusy("");
  };

  return <section style={{ padding: 20, maxWidth: 900, margin: "0 auto", fontFamily: "'Helvetica Neue', sans-serif" }}>
    <button style={button} onClick={onBack}>← Indietro</button>
    <h1 style={{ fontSize: 24 }}>Selezioni pack</h1>
    <p style={{ color: "#666", lineHeight: 1.5 }}>Le scelte che i clienti inviano dalle pagine pack del sito. Se un cliente rimanda la selezione dallo stesso dispositivo, la nuova sostituisce la precedente.</p>
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
      <button style={chip(!onlyNew)} onClick={() => { setOnlyNew(false); setPage(0); }}>Tutte</button>
      <button style={chip(onlyNew)} onClick={() => { setOnlyNew(true); setPage(0); }}>Solo nuove</button>
      <button style={{ ...button, padding: "8px 14px", borderRadius: 100 }} onClick={() => setRefresh(r => r + 1)}>Aggiorna</button>
    </div>
    {error && <p role="alert" style={{ color: "#b91c1c" }}>{error}</p>}
    {loading ? <p role="status">Caricamento…</p> : !error && <p>{count === 0 ? (onlyNew ? "Nessuna selezione nuova." : "Nessuna selezione ricevuta.") : `${count} ${count === 1 ? "selezione" : "selezioni"}`}</p>}
    {rows.map(r => {
      const voci: any[] = r.pack_selezioni_voci || [];
      return <article key={r.id} style={{ background: "white", border: "1px solid #ddd", borderRadius: 14, padding: 16, margin: "12px 0" }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "baseline", flexWrap: "wrap" }}>
          <strong style={{ fontSize: 17 }}>{r.cliente || "Senza nome"} · {r.pack_titolo || r.pack_slug}</strong>
          {r.stato === "nuova" && <span style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", background: "#111", color: "#fff", borderRadius: 100, padding: "4px 10px" }}>Nuova</span>}
        </div>
        <p style={{ color: "#555", fontSize: 14, margin: "6px 0 12px" }}>Inviata il {new Date(r.updated_at).toLocaleString("it-IT", { timeZone: "Europe/Rome", dateStyle: "short", timeStyle: "short" })}</p>
        {GROUPS.map(([k, label, color]) => {
          const list = voci.filter(v => v.scelta === k);
          if (!list.length) return null;
          return <p key={k} style={{ fontSize: 15, lineHeight: 1.5, margin: "6px 0" }}>
            <strong style={{ color }}>{label} ({list.length})</strong>{" "}
            {list.map((v, i) => <span key={v.modello_slug}>{i > 0 ? ", " : ""}<a href={`${SITE}/models/${v.modello_slug}`} target="_blank" rel="noreferrer" style={{ color: "#111" }}>{v.modello_nome || v.modello_slug}</a></span>)}
          </p>;
        })}
        {(() => {
          const o = opzioni.filter(x => x.selezione_id === r.id && x.stato !== "rilasciata");
          if (!o.length) return null;
          const d = (t: string) => t.split("-").reverse().join("/");
          return <p style={{ fontSize: 15, lineHeight: 1.5, margin: "6px 0" }}>
            <strong>Opzione chiesta ({o.length})</strong> {o.map(x => x.modello_nome || x.modello_slug).join(", ")} · {o[0].data_da === o[0].data_a ? d(o[0].data_da) : `${d(o[0].data_da)} → ${d(o[0].data_a)}`}
          </p>;
        })()}
        {r.nota && <p style={{ fontSize: 14, background: "#f6f6f6", borderRadius: 10, padding: 12, whiteSpace: "pre-wrap", margin: "12px 0 0" }}>{r.nota}</p>}
        {(() => {
          // Polas dei modelli scelti con "sì": un solo link ai digitals, nell'ordine della selezione.
          const scelti = voci.filter(v => v.scelta === "si");
          if (!scelti.length || !modelle.length) return null;
          const found = scelti.map(v => ({ v, m: match(v) }));
          const pronti = found.filter(x => x.m && x.m.share_token && hasPolas(x.m));
          const senza = found.filter(x => x.m && !hasPolas(x.m)).map(x => x.v.modello_nome || x.v.modello_slug);
          const ignoti = found.filter(x => !x.m).map(x => x.v.modello_nome || x.v.modello_slug);
          const url = DIGITALS + pronti.map(x => x.m.share_token).join(",");
          return <div style={{ borderTop: "1px solid #eee", marginTop: 14, paddingTop: 12 }}>
            <p style={{ fontSize: 14, margin: "0 0 8px" }}><strong>Polas dei scelti</strong> · {pronti.length} su {scelti.length} pronte</p>
            {senza.length > 0 && <p style={{ fontSize: 13, color: "#92400e", margin: "0 0 6px" }}>Senza polas nell’app: {senza.join(", ")}</p>}
            {ignoti.length > 0 && <p style={{ fontSize: 13, color: "#b91c1c", margin: "0 0 6px" }}>Non trovati nell’app: {ignoti.join(", ")}</p>}
            {pronti.length > 0 && <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
              <button style={button} onClick={() => copyLink(r.id, url)}>{copied === r.id ? "Link copiato ✓" : "Copia link polas"}</button>
              <a style={{ ...button, textDecoration: "none", display: "inline-block" }} href={url} target="_blank" rel="noreferrer">Apri le polas</a>
            </div>}
          </div>;
        })()}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 14 }}>
          <a style={{ ...button, textDecoration: "none", display: "inline-block" }} href={`${SITE}/pack/${r.pack_slug}`} target="_blank" rel="noreferrer">Apri il pack</a>
          {r.stato === "nuova"
            ? <button style={button} disabled={busy === r.id} onClick={() => setStato(r.id, "vista")}>Segna come vista</button>
            : <button style={button} disabled={busy === r.id} onClick={() => setStato(r.id, "nuova")}>Rimetti tra le nuove</button>}
        </div>
      </article>;
    })}
    {!loading && count > pageSize && <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <button style={button} disabled={!page} onClick={() => setPage(p => p - 1)}>Precedenti</button>
      <span>{page + 1} / {Math.ceil(count / pageSize)}</span>
      <button style={button} disabled={(page + 1) * pageSize >= count} onClick={() => setPage(p => p + 1)}>Successive</button>
    </div>}
  </section>;
}
