"use client";

import { useEffect, useState } from "react";

// Invito alla recensione Google per i modelli.
// Compare qualche secondo dopo l'apertura della home, mai durante l'intro.
// "Vado, scrivo" → non ricompare più. "Dopo, giuro" → ricompare dopo 14 giorni.
// Regole Google: nessun incentivo e nessuna richiesta di sole recensioni positive.

const REVIEW_URL = "https://g.page/r/CYH787UuK_MuEBM/review";
const SNOOZE_DAYS = 14;
const DELAY_MS = 4000;
const CASTING_GAP_DAYS = 3; // dopo una candidatura riappare al massimo ogni 3 giorni

export default function ReviewPrompt({ userId }: { userId: string }) {
  const [open, setOpen] = useState(false);
  const key = `peacock:review:v1:${userId}`;

  useEffect(() => {
    let state: string | null = null;
    try { state = localStorage.getItem(key); } catch { return; }
    // Arrivo dalla notifica "bonifico effettuato": salta l'attesa dei 14 giorni, mai il "done".
    const fromPayment = new URLSearchParams(window.location.search).has("recensione");
    if (fromPayment) window.history.replaceState(null, "", window.location.pathname);
    if (state === "done") return;
    if (fromPayment || !(state && Number(state) > Date.now())) {
      const t = window.setTimeout(show, fromPayment ? 1500 : DELAY_MS);
      return () => window.clearTimeout(t);
    }
  }, [key]);

  // Dopo una candidatura: salta l'attesa dei 14 giorni, ma non più di una volta ogni 3 giorni.
  useEffect(() => {
    const onCasting = () => {
      let state: string | null = null, last = 0;
      try { state = localStorage.getItem(key); last = Number(localStorage.getItem(key + ":shown")) || 0; } catch { return; }
      if (state === "done" || Date.now() - last < CASTING_GAP_DAYS * 864e5) return;
      window.setTimeout(show, 1200);
    };
    window.addEventListener("peacock:recensione", onCasting);
    return () => window.removeEventListener("peacock:recensione", onCasting);
  }, [key]);

  function show() {
    try { localStorage.setItem(key + ":shown", String(Date.now())); } catch { /* niente */ }
    setOpen(true);
  }
  const save = (v: string) => { try { localStorage.setItem(key, v); } catch { /* niente */ } };
  const later = () => { save(String(Date.now() + SNOOZE_DAYS * 864e5)); setOpen(false); };
  const go = () => { save("done"); setOpen(false); window.open(REVIEW_URL, "_blank", "noopener"); };

  if (!open) return null;
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="review-title"
      onClick={later}
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 200, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
      <div onClick={e => e.stopPropagation()}
        style={{ width: "100%", maxWidth: 430, background: "#FFFFFF", borderRadius: "22px 22px 0 0", padding: "28px 22px calc(22px + env(safe-area-inset-bottom))", fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif" }}>
        <div aria-hidden="true" style={{ fontSize: 26, letterSpacing: 4, color: "#000", marginBottom: 14 }}>★★★★★</div>
        <div id="review-title" style={{ fontSize: 22, fontWeight: 700, color: "#000", marginBottom: 8 }}>Ciao baby, due secondi?</div>
        <div style={{ fontSize: 16, color: "#555", lineHeight: 1.45, marginBottom: 22 }}>
          Prima di chiamarci, i brand leggono le recensioni su Google. Scrivi com'è stare in Peacock: basta una riga, al resto pensa il casting.
        </div>
        <button onClick={go}
          style={{ width: "100%", padding: "14px", borderRadius: 100, border: "none", background: "#000", color: "#FFF", fontSize: 17, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", marginBottom: 10 }}>
          Vado, scrivo
        </button>
        <button onClick={later}
          style={{ width: "100%", padding: "12px", borderRadius: 100, border: "none", background: "transparent", color: "#767676", fontSize: 16, cursor: "pointer", fontFamily: "inherit" }}>
          Dopo, giuro
        </button>
      </div>
    </div>
  );
}
