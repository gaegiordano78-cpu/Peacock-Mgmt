// @ts-nocheck
"use client";
import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

// Pack cliente: un link per tutto il ciclo.
// Fase "selezione": foto + nome, il cliente sceglie Yes / Maybe / No.
// Fase "polas": solo i modelli scelti, con polas e video (riquadri vuoti mai mostrati).
const supabase = createClient(
  "https://xtpafxourildjnofeulr.supabase.co",
  "sb_publishable_u9bT7JY0grFwVFrRnLxkhw_fVI84jIC"
);

const POLAS = [
  ["pola_primo_piano", "Close-up"], ["pola_mezzo_busto", "Half body"], ["pola_figura_intera", "Full length"],
  ["pola_profilo_sx", "Profile L"], ["pola_profilo_dx", "Profile R"], ["pola_mani", "Hands"],
  ["pola_tatuaggio_1", "Tattoo"], ["pola_tatuaggio_2", "Tattoo"], ["pola_tatuaggio_3", "Tattoo"],
];
const VIDEOS = [["video_1", "Introduction"], ["video_2", "Walk"], ["video_3", "Free"]];
const CHOICES = [["si", "Yes"], ["forse", "Maybe"], ["no", "No"]];

const css = `
  .pk { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #111; background: #FFF; min-height: 100vh; -webkit-font-smoothing: antialiased; }
  .pk-wrap { max-width: 1180px; margin: 0 auto; padding: 0 20px 120px; }
  .pk-head { display: flex; align-items: center; justify-content: space-between; padding: 28px 0 22px; border-bottom: 1px solid #111; }
  .pk-head img { height: 34px; }
  .pk-kicker { font-size: 11px; letter-spacing: .18em; text-transform: uppercase; text-align: right; }
  .pk-title { font-size: clamp(30px, 5vw, 54px); font-weight: 700; letter-spacing: -.03em; line-height: 1; margin: 36px 0 10px; text-transform: uppercase; }
  .pk-msg { font-size: 15px; line-height: 1.5; max-width: 620px; margin: 0 0 8px; }
  .pk-hint { font-size: 11px; letter-spacing: .14em; text-transform: uppercase; color: #8A8A8A; margin: 0 0 28px; }
  .pk-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 28px 12px; }
  .pk-card .pk-img { background: #F2F2F2; aspect-ratio: 3/4; overflow: hidden; cursor: zoom-in; }
  .pk-card img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .pk-name { font-size: 13px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; margin: 10px 0 8px; }
  .pk-ch { display: flex; gap: 4px; }
  .pk-ch button { flex: 1; padding: 8px 0; border: 1px solid #111; background: #FFF; color: #111; font: inherit; font-size: 11px; letter-spacing: .12em; text-transform: uppercase; cursor: pointer; }
  .pk-ch button.on { background: #111; color: #FFF; }
  .pk-ch button:disabled { cursor: default; opacity: .5; }
  .pk-note { width: 100%; box-sizing: border-box; margin-top: 6px; padding: 7px 8px; border: 1px solid #E6E6E6; font: inherit; font-size: 12px; }
  .pk-bar { position: fixed; left: 0; right: 0; bottom: 0; background: #FFF; border-top: 1px solid #111; padding: 14px 20px; display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .pk-bar span { font-size: 11px; letter-spacing: .14em; text-transform: uppercase; }
  .pk-send { padding: 14px 28px; background: #111; color: #FFF; border: 0; font: inherit; font-size: 12px; letter-spacing: .16em; text-transform: uppercase; cursor: pointer; }
  .pk-send:disabled { opacity: .4; cursor: default; }
  .pk-model { padding: 44px 0 40px; border-bottom: 1px solid #E6E6E6; }
  .pk-mname { font-size: clamp(28px, 4.5vw, 48px); font-weight: 700; letter-spacing: -.03em; line-height: 1; margin: 0 0 22px; text-transform: uppercase; }
  .pk-pgrid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; max-width: 980px; }
  .pk-cell { background: #F2F2F2; aspect-ratio: 3/4; overflow: hidden; cursor: zoom-in; }
  .pk-cell img, .pk-cell video { width: 100%; height: 100%; object-fit: contain; display: block; }
  .pk-vgrid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 8px; max-width: 980px; }
  .pk-vgrid .pk-cell { aspect-ratio: 9/16; background: #000; cursor: default; }
  .pk-cap { font-size: 10px; letter-spacing: .14em; text-transform: uppercase; color: #8A8A8A; margin-top: 6px; }
  .pk-empty { padding: 120px 0; text-align: center; font-size: 13px; letter-spacing: .14em; text-transform: uppercase; color: #8A8A8A; }
  .pk-foot { padding: 34px 0 0; font-size: 11px; letter-spacing: .14em; text-transform: uppercase; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; }
  .pk-foot a { color: #111; }
  .pk-lb { position: fixed; inset: 0; background: rgba(255,255,255,.97); z-index: 100; display: flex; align-items: center; justify-content: center; cursor: zoom-out; padding: 20px; }
  .pk-lb img { max-width: 100%; max-height: 100%; object-fit: contain; }
  @media (max-width: 900px) { .pk-grid { grid-template-columns: repeat(3, 1fr); } }
  @media (max-width: 640px) { .pk-grid { grid-template-columns: repeat(2, 1fr); } .pk-pgrid, .pk-vgrid { grid-template-columns: repeat(2, 1fr); } }
`;

export default function Pack({ params }) {
  const token = decodeURIComponent(params.token || "").replace(/[^a-f0-9]/gi, "").slice(0, 64);
  const [pack, setPack] = useState(undefined);   // undefined = loading, null = non disponibile
  const [picks, setPicks] = useState({});        // id -> { scelta, nota }
  const [state, setState] = useState("idle");    // idle | sending | sent | error
  const [zoom, setZoom] = useState("");

  const load = () =>
    supabase.rpc("get_pacchetto", { p_token: token }).then(({ data }) => {
      setPack(data || null);
      if (data?.modelli) {
        const init = {};
        data.modelli.forEach(m => { init[m.id] = { scelta: m.scelta || null, nota: m.nota || "" }; });
        setPicks(init);
      }
    });

  useEffect(() => {
    if (typeof window !== "undefined" && window.__hideSplash) window.__hideSplash();
    load();
  }, [token]);

  const set = (id, patch) => { setPicks(p => ({ ...p, [id]: { ...p[id], ...patch } })); if (state === "sent") setState("idle"); };
  const chosen = Object.values(picks).filter(p => p.scelta === "si").length;
  const answered = Object.values(picks).filter(p => p.scelta).length;
  const locked = pack?.chiuso;

  const send = async () => {
    setState("sending");
    const scelte = Object.entries(picks).map(([id, p]) => ({ id, scelta: p.scelta, nota: (p.nota || "").slice(0, 500) }));
    const { data, error } = await supabase.rpc("invia_selezione", { p_token: token, p_scelte: scelte });
    setState(!error && data ? "sent" : "error");
  };

  return (
    <div className="pk">
      <style>{css}</style>
      <div className="pk-wrap">
        <header className="pk-head">
          <img src="/logo-peacock.png" alt="Peacock Models" />
          <div className="pk-kicker">{pack?.fase === "polas" ? "Digitals" : "Selection"}{pack?.cliente ? <><br />{pack.cliente}</> : null}</div>
        </header>

        {pack === undefined && <div className="pk-empty">Loading</div>}
        {pack === null && <div className="pk-empty">Link not available</div>}

        {pack && pack.fase === "selezione" && (
          <>
            <h1 className="pk-title">{pack.titolo || pack.cliente}</h1>
            {pack.messaggio && <p className="pk-msg">{pack.messaggio}</p>}
            <p className="pk-hint">{locked ? "Selection closed" : "Choose yes, maybe or no for each talent, then send"}</p>
            <div className="pk-grid">
              {pack.modelli.map(m => (
                <div className="pk-card" key={m.id}>
                  <div className="pk-img" onClick={() => m.foto && setZoom(m.foto)}>
                    {m.foto && <img src={m.foto} alt={m.nome} loading="lazy" />}
                  </div>
                  <div className="pk-name">{m.nome}</div>
                  <div className="pk-ch">
                    {CHOICES.map(([v, l]) => (
                      <button key={v} disabled={locked} className={picks[m.id]?.scelta === v ? "on" : ""}
                        onClick={() => set(m.id, { scelta: picks[m.id]?.scelta === v ? null : v })}>{l}</button>
                    ))}
                  </div>
                  {!locked && picks[m.id]?.scelta && picks[m.id].scelta !== "no" && (
                    <input className="pk-note" maxLength={500} placeholder="Note (optional)" value={picks[m.id]?.nota || ""}
                      onChange={e => set(m.id, { nota: e.target.value })} />
                  )}
                </div>
              ))}
            </div>
            {!locked && (
              <div className="pk-bar">
                <span>
                  {state === "sent" ? "Selection sent — thank you" :
                   state === "error" ? "Not sent, please try again" :
                   `${chosen} selected · ${answered}/${pack.modelli.length} answered`}
                </span>
                <button className="pk-send" disabled={!answered || state === "sending"} onClick={send}>
                  {state === "sending" ? "Sending" : state === "sent" ? "Update" : "Send selection"}
                </button>
              </div>
            )}
          </>
        )}

        {pack && pack.fase === "polas" && (
          <>
            <h1 className="pk-title">{pack.titolo || pack.cliente}</h1>
            {pack.modelli.length === 0 && <div className="pk-empty">No talents selected</div>}
            {pack.modelli.map(m => {
              const d = m.digitals || {};
              const pol = POLAS.filter(([k]) => d[k]);
              const vids = VIDEOS.filter(([k]) => d[k]);
              return (
                <section className="pk-model" key={m.id}>
                  <h2 className="pk-mname">{m.nome}</h2>
                  {pol.length > 0 && (
                    <div className="pk-pgrid">
                      {pol.map(([k, l]) => (
                        <div key={k}>
                          <div className="pk-cell" onClick={() => setZoom(d[k])}><img src={d[k]} alt={`${m.nome} — ${l}`} loading="lazy" /></div>
                          <div className="pk-cap">{l}</div>
                        </div>
                      ))}
                    </div>
                  )}
                  {vids.length > 0 && (
                    <div className="pk-vgrid">
                      {vids.map(([k, l]) => (
                        <div key={k}>
                          <div className="pk-cell"><video src={d[k] + "#t=0.1"} controls playsInline preload="metadata" /></div>
                          <div className="pk-cap">{l}</div>
                        </div>
                      ))}
                    </div>
                  )}
                  {pol.length === 0 && vids.length === 0 && <div className="pk-cap">Digitals coming soon</div>}
                </section>
              );
            })}
          </>
        )}

        <footer className="pk-foot">
          <span>Peacock Models MGMT — Bari, Italy</span>
          <a href="mailto:casting@peacockmodels.com">casting@peacockmodels.com</a>
        </footer>
      </div>
      {zoom && <div className="pk-lb" onClick={() => setZoom("")}><img src={zoom} alt="" /></div>}
    </div>
  );
}
