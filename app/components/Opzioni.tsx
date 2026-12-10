"use client";
import { useEffect, useMemo, useState } from "react";

// Opzioni chieste dai clienti dalle pagine pack: modello, date, ordine di arrivo.
const SITE = "https://peacockmodels.com";
const button = { padding: "12px 16px", borderRadius: 12, border: "1px solid #ddd", background: "#fff", color: "#111", cursor: "pointer", font: "inherit" };
const chip = (on: boolean) => ({ ...button, padding: "8px 14px", borderRadius: 100, background: on ? "#111" : "#fff", color: on ? "#fff" : "#111", borderColor: on ? "#111" : "#ddd" });
const day = (d: string) => d.split("-").reverse().join("/");
const range = (a: string, b: string) => a === b ? day(a) : `${day(a)} → ${day(b)}`;
const ORD = ["", "1ª", "2ª", "3ª", "4ª", "5ª"];
const overlap = (a: any, b: any) => a.data_da <= b.data_a && b.data_da <= a.data_a;

// Posizione in fila: quante opzioni aperte dello stesso modello, sugli stessi giorni, sono arrivate prima.
// Un'opzione confermata passa davanti a tutte.
export function livello(o: any, all: any[]) {
  if (o.stato === "rilasciata") return 0;
  const davanti = (x: any) => {
    if (x.stato === "confermata" && o.stato !== "confermata") return true;
    if (o.stato === "confermata" && x.stato !== "confermata") return false;
    return x.created_at < o.created_at;
  };
  return all.filter(x => x.id !== o.id && x.stato !== "rilasciata" && x.modello_slug === o.modello_slug && overlap(x, o) && davanti(x)).length + 1;
}

export default function Opzioni({ client, onBack }: { client: any; onBack: () => void }) {
  const [rows, setRows] = useState<any[]>([]);
  const [filter, setFilter] = useState("aperte"); // aperte | tutte
  const [refresh, setRefresh] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true); setError("");
    (async () => {
      const today = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      const { data, error: e } = await client.from("opzioni")
        .select("id,selezione_id,pack_slug,pack_titolo,cliente,modello_slug,modello_nome,data_da,data_a,stato,created_at")
        .gte("data_a", today).order("data_da").order("created_at").limit(500);
      if (!active) return;
      if (e) { setRows([]); setError("Opzioni non disponibili. Riprova."); }
      else setRows(data || []);
      setLoading(false);
    })();
    return () => { active = false; };
  }, [client, refresh]);

  const withLevel = useMemo(() => rows.map(o => ({ ...o, livello: livello(o, rows) })), [rows]);
  const shown = withLevel.filter(o => filter === "tutte" || o.stato !== "rilasciata");

  const setStato = async (id: string, stato: string) => {
    if (busy) return;
    setBusy(id); setError("");
    const { error: e } = await client.from("opzioni").update({ stato, updated_at: new Date().toISOString() }).eq("id", id);
    if (e) setError("Non sono riuscito ad aggiornare l’opzione. Riprova.");
    else setRows(list => list.map(r => r.id === id ? { ...r, stato } : r));
    setBusy("");
  };

  return <section style={{ padding: 20, maxWidth: 900, margin: "0 auto", fontFamily: "'Helvetica Neue', sans-serif" }}>
    <button style={button} onClick={onBack}>← Indietro</button>
    <h1 style={{ fontSize: 24 }}>Opzioni</h1>
    <p style={{ color: "#666", lineHeight: 1.5 }}>Le opzioni che i clienti chiedono dalle pagine pack, da oggi in avanti. Prima e seconda opzione seguono l’ordine di arrivo; un’opzione confermata passa davanti alle altre.</p>
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
      <button style={chip(filter === "aperte")} onClick={() => setFilter("aperte")}>Aperte</button>
      <button style={chip(filter === "tutte")} onClick={() => setFilter("tutte")}>Tutte</button>
      <button style={{ ...button, padding: "8px 14px", borderRadius: 100 }} onClick={() => setRefresh(r => r + 1)}>Aggiorna</button>
    </div>
    {error && <p role="alert" style={{ color: "#b91c1c" }}>{error}</p>}
    {loading ? <p role="status">Caricamento…</p> : !error && <p>{shown.length === 0 ? "Nessuna opzione." : `${shown.length} ${shown.length === 1 ? "opzione" : "opzioni"}`}</p>}
    {shown.map(o => {
      const conflitto = o.livello > 1;
      return <article key={o.id} style={{ background: "white", border: `1px solid ${conflitto ? "#f59e0b" : "#ddd"}`, borderRadius: 14, padding: 16, margin: "12px 0", opacity: o.stato === "rilasciata" ? .55 : 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "baseline", flexWrap: "wrap" }}>
          <strong style={{ fontSize: 17 }}>
            <a href={`${SITE}/models/${o.modello_slug}`} target="_blank" rel="noreferrer" style={{ color: "#111" }}>{o.modello_nome || o.modello_slug}</a> · {range(o.data_da, o.data_a)}
          </strong>
          <span style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", borderRadius: 100, padding: "4px 10px",
            background: o.stato === "confermata" ? "#166534" : o.stato === "rilasciata" ? "#eee" : conflitto ? "#fef3c7" : "#111",
            color: o.stato === "confermata" ? "#fff" : o.stato === "rilasciata" ? "#777" : conflitto ? "#92400e" : "#fff" }}>
            {o.stato === "confermata" ? "Confermata" : o.stato === "rilasciata" ? "Rilasciata" : `${ORD[o.livello] || o.livello + "ª"} opzione`}
          </span>
        </div>
        <p style={{ color: "#555", fontSize: 14, margin: "6px 0 12px" }}>{o.cliente} · pack {o.pack_titolo || o.pack_slug} · chiesta il {new Date(o.created_at).toLocaleString("it-IT", { timeZone: "Europe/Rome", dateStyle: "short", timeStyle: "short" })}</p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {o.stato === "attiva" && <button style={{ ...button, background: "#111", color: "#fff", borderColor: "#111" }} disabled={busy === o.id} onClick={() => setStato(o.id, "confermata")}>Conferma</button>}
          {o.stato !== "rilasciata" && <button style={button} disabled={busy === o.id} onClick={() => setStato(o.id, "rilasciata")}>Rilascia</button>}
          {o.stato !== "attiva" && <button style={button} disabled={busy === o.id} onClick={() => setStato(o.id, "attiva")}>Rimetti in opzione</button>}
          <a style={{ ...button, textDecoration: "none", display: "inline-block" }} href={`${SITE}/pack/${o.pack_slug}`} target="_blank" rel="noreferrer">Apri il pack</a>
        </div>
      </article>;
    })}
  </section>;
}
