// @ts-nocheck
"use client";
import { useState, useEffect, useRef } from "react";
import PasswordRecovery from "./components/PasswordRecovery";
import { readAuthReturn } from "./lib/password-recovery.mjs";
import ModelWelcome from "./components/ModelWelcome";
import { annualIncome, romeDate } from "./lib/annual-income.mjs";
import { contractSchedule } from "./lib/contracts.mjs";
import ReceiptArchive from "./components/ReceiptArchive";
import PackSelections from "./components/PackSelections";
import Opzioni from "./components/Opzioni";
import ReviewPrompt from "./components/ReviewPrompt";
import { saveReceipt, downloadSavedReceipt } from "./lib/receipt-archive.mjs";
import { useModelNavigation } from "./lib/use-model-navigation";
import { createClient } from "@supabase/supabase-js";
import { pushSupported, isIOS, isStandalone, pushStatus, enablePush, sendPushToModels, sendPushToJobModel } from "./lib/push";
import { compressImage, compressVideo, makeAudioContext, isVideoFile, MAX_VIDEO_MB, makeZip, downloadBlob, POLA_SLOTS, VIDEO_SLOTS } from "./lib/media";
const SUPABASE_URL = "https://xtpafxourildjnofeulr.supabase.co";
const SUPABASE_KEY = "sb_publishable_u9bT7JY0grFwVFrRnLxkhw_fVI84jIC";
const passwordLinkAtLoad = typeof window !== "undefined" && (window.__peacockPasswordLink || /(?:^|[&#])type=(?:invite|recovery)(?:&|$)/.test(window.location.hash));
const authReturn = typeof window !== "undefined" ? readAuthReturn(window.location.href) : null;
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { detectSessionInUrl: !authReturn } });
const LOGO = "https://peacockmodels.com/wp-content/uploads/2025/04/logo-peacock.svg";
const LOGO_SPLASH = "/logo-peacock.png";
// ── DATI ────────────────────────────────────────────────────────────────────
const initialModelle = [
  { id: "m1", nome: "Abir Aouidet", tipo: "Advance", scadenza: "", polas: "" },
  { id: "m2", nome: "Alessandro Mincuzzi", tipo: "Start", scadenza: "", polas: "" },
  { id: "m3", nome: "Alessia Kuli", tipo: "Start", scadenza: "", polas: "" },
  { id: "m4", nome: "Alice Leccese", tipo: "Start", scadenza: "", polas: "" },
  { id: "m5", nome: "Alice Penza", tipo: "Start", scadenza: "", polas: "" },
  { id: "m6", nome: "Amedeo D\'Amicis", tipo: "Start", scadenza: "", polas: "" },
  { id: "m7", nome: "Andres Chen", tipo: "Start", scadenza: "", polas: "" },
  { id: "m8", nome: "Angela Tesoro", tipo: "Start", scadenza: "", polas: "" },
  { id: "m9", nome: "Angelica Facchini", tipo: "Start", scadenza: "", polas: "" },
  { id: "m10", nome: "Angelica", tipo: "Start", scadenza: "", polas: "" },
  { id: "m11", nome: "Anji", tipo: "Start", scadenza: "", polas: "" },
  { id: "m12", nome: "Aramee", tipo: "Start", scadenza: "", polas: "" },
  { id: "m13", nome: "Arianna Pozzi", tipo: "Start", scadenza: "", polas: "" },
  { id: "m14", nome: "Aziz", tipo: "Start", scadenza: "", polas: "" },
  { id: "m15", nome: "Bakary Manneh", tipo: "Start", scadenza: "", polas: "" },
  { id: "m16", nome: "Bernardo Coletta", tipo: "Advance", scadenza: "", polas: "" },
  { id: "m17", nome: "Brian Barbosa", tipo: "Start", scadenza: "", polas: "" },
  { id: "m18", nome: "Camilla Procopio", tipo: "Start", scadenza: "", polas: "" },
  { id: "m19", nome: "Claudia Cassano", tipo: "Start", scadenza: "", polas: "" },
  { id: "m20", nome: "Claudio Battista", tipo: "Start", scadenza: "", polas: "" },
  { id: "m21", nome: "Colette Ventura", tipo: "Start", scadenza: "", polas: "" },
  { id: "m22", nome: "Baldassarre Antonio Lucarelli", tipo: "Start", scadenza: "", polas: "" },
  { id: "m23", nome: "Linda", tipo: "Start", scadenza: "", polas: "" },
  { id: "m24", nome: "Regjane Iyeyemi", tipo: "Start", scadenza: "", polas: "" },
  { id: "m25", nome: "Gloire Di Gioia", tipo: "Start", scadenza: "", polas: "" },
  { id: "m26", nome: "Michele De Pinto", tipo: "Start", scadenza: "", polas: "" },
  { id: "m27", nome: "Dalila Varallo", tipo: "Advance", scadenza: "", polas: "" },
  { id: "m28", nome: "Dani Leone", tipo: "Start", scadenza: "", polas: "" },
  { id: "m29", nome: "Daniele Corsa", tipo: "Start", scadenza: "", polas: "" },
  { id: "m30", nome: "Danilo Mele", tipo: "Start", scadenza: "", polas: "" },
  { id: "m31", nome: "Davide Poliseno", tipo: "Start", scadenza: "", polas: "" },
  { id: "m32", nome: "Destini Osaro", tipo: "Start", scadenza: "", polas: "" },
  { id: "m33", nome: "Edoardo Sonzogni", tipo: "Start", scadenza: "", polas: "" },
  { id: "m34", nome: "Elisa Ferrenti", tipo: "Start", scadenza: "", polas: "" },
  { id: "m35", nome: "Emily", tipo: "Start", scadenza: "", polas: "" },
  { id: "m36", nome: "Emma", tipo: "Start", scadenza: "", polas: "" },
  { id: "m37", nome: "Emmanuel", tipo: "Start", scadenza: "", polas: "" },
  { id: "m38", nome: "Fabrizia Da Lima", tipo: "Start", scadenza: "", polas: "" },
  { id: "m39", nome: "Fabrizio Tagarielli", tipo: "Start", scadenza: "", polas: "" },
  { id: "m40", nome: "Federica Muggeo", tipo: "Advance", scadenza: "", polas: "" },
  { id: "m41", nome: "Federica Semeraro", tipo: "Start", scadenza: "", polas: "" },
  { id: "m42", nome: "Flavio", tipo: "Start", scadenza: "", polas: "" },
  { id: "m43", nome: "Francesca Coppa", tipo: "Start", scadenza: "", polas: "" },
  { id: "m44", nome: "Francesco D\'Onghia", tipo: "Start", scadenza: "", polas: "" },
  { id: "m45", nome: "Gabriele Lagattolla", tipo: "Start", scadenza: "", polas: "" },
  { id: "m46", nome: "Giacomo Cascella", tipo: "Start", scadenza: "", polas: "" },
  { id: "m47", nome: "Giuseppe Bavaro", tipo: "Start", scadenza: "", polas: "" },
  { id: "m48", nome: "Hessein", tipo: "Start", scadenza: "", polas: "" },
  { id: "m49", nome: "Hoara Rizzi", tipo: "Start", scadenza: "", polas: "" },
  { id: "m50", nome: "Ilaria Pedone", tipo: "Start", scadenza: "", polas: "" },
  { id: "m51", nome: "Irene Meo", tipo: "Start", scadenza: "", polas: "" },
  { id: "m52", nome: "Isabella Lapenna", tipo: "Start", scadenza: "", polas: "" },
  { id: "m53", nome: "Ivan Lo Buono", tipo: "Start", scadenza: "", polas: "" },
  { id: "m54", nome: "Jonathan Mancini", tipo: "Start", scadenza: "", polas: "" },
  { id: "m55", nome: "Laura Manginelli", tipo: "Start", scadenza: "", polas: "" },
  { id: "m56", nome: "Letizia Giannoccaro", tipo: "Advance", scadenza: "", polas: "" },
  { id: "m57", nome: "Lorenza Loizzo", tipo: "Start", scadenza: "", polas: "" },
  { id: "m58", nome: "Luca Labianca", tipo: "Start", scadenza: "", polas: "" },
  { id: "m59", nome: "Lucia Falcicchio", tipo: "Start", scadenza: "", polas: "" },
  { id: "m60", nome: "Luciana Cornacchia", tipo: "Start", scadenza: "", polas: "" },
  { id: "m61", nome: "Ludovica Attanasi", tipo: "Start", scadenza: "", polas: "" },
  { id: "m62", nome: "Marco Attanasio", tipo: "Start", scadenza: "", polas: "" },
  { id: "m63", nome: "Marco Vinci", tipo: "Start", scadenza: "", polas: "" },
  { id: "m64", nome: "Maria Luce La Torre", tipo: "Start", scadenza: "", polas: "" },
  { id: "m65", nome: "Mariangela Frascati", tipo: "Start", scadenza: "", polas: "" },
  { id: "m66", nome: "Marianna Felicetti", tipo: "Advance", scadenza: "", polas: "" },
  { id: "m67", nome: "Matteo Marasciulo", tipo: "Top", scadenza: "", polas: "" },
  { id: "m68", nome: "Mauro Racanati", tipo: "Start", scadenza: "", polas: "" },
  { id: "m69", nome: "Mia Montanaro", tipo: "Start", scadenza: "", polas: "" },
  { id: "m70", nome: "Michele Garofalo", tipo: "Start", scadenza: "", polas: "" },
  { id: "m71", nome: "Miriam Colamonaco", tipo: "Start", scadenza: "", polas: "" },
  { id: "m72", nome: "Miriana", tipo: "Start", scadenza: "", polas: "" },
  { id: "m73", nome: "Mirko Cardinale", tipo: "Start", scadenza: "", polas: "" },
  { id: "m74", nome: "Morgana Balzarotti", tipo: "Start", scadenza: "", polas: "" },
  { id: "m75", nome: "Nicole Le Grottaglie", tipo: "Start", scadenza: "", polas: "" },
  { id: "m76", nome: "Nicoletta Pentrelli", tipo: "Start", scadenza: "", polas: "" },
  { id: "m77", nome: "Nicolo Provino", tipo: "Start", scadenza: "", polas: "" },
  { id: "m78", nome: "Noemi Vallarelli", tipo: "Start", scadenza: "", polas: "" },
  { id: "m79", nome: "Nunzio Patella", tipo: "Start", scadenza: "", polas: "" },
  { id: "m80", nome: "Paola Porreca", tipo: "Start", scadenza: "", polas: "" },
  { id: "m81", nome: "Rachele Rivoli", tipo: "Start", scadenza: "", polas: "" },
  { id: "m82", nome: "Rosalinda Pestrichella", tipo: "Start", scadenza: "", polas: "" },
  { id: "m83", nome: "Rosangela", tipo: "Start", scadenza: "", polas: "" },
  { id: "m84", nome: "Sahra Nashi", tipo: "Start", scadenza: "", polas: "" },
  { id: "m85", nome: "Salliou", tipo: "Start", scadenza: "", polas: "" },
  { id: "m86", nome: "Scarlett Olivia", tipo: "Start", scadenza: "", polas: "" },
  { id: "m87", nome: "Serena Penelope", tipo: "Start", scadenza: "", polas: "" },
  { id: "m88", nome: "Simona Lapenna", tipo: "Start", scadenza: "", polas: "" },
  { id: "m89", nome: "Simona Possidente", tipo: "Start", scadenza: "", polas: "" },
  { id: "m90", nome: "Sofia Roselli", tipo: "Start", scadenza: "", polas: "" },
  { id: "m91", nome: "Tatiane Danila Contu", tipo: "Advance", scadenza: "", polas: "" },
  { id: "m92", nome: "Tetiana Shmulaieva", tipo: "Start", scadenza: "", polas: "" },
  { id: "m93", nome: "Valeria Ragone", tipo: "Start", scadenza: "", polas: "" },
  { id: "m94", nome: "Valerio Perrotta", tipo: "Start", scadenza: "", polas: "" },
  { id: "m95", nome: "Vanni Gramegna", tipo: "Start", scadenza: "", polas: "" },
  { id: "m96", nome: "Verdiana Coluccia", tipo: "Start", scadenza: "", polas: "" },
  { id: "m97", nome: "Veronica Mininni", tipo: "Start", scadenza: "", polas: "" },
  { id: "m98", nome: "Vincenzo Giordanelli", tipo: "Start", scadenza: "", polas: "" },
  { id: "m99", nome: "Viviana", tipo: "Start", scadenza: "", polas: "" },
  { id: "m100", nome: "Claudia Lo Cascio", tipo: "Start", scadenza: "", polas: "" },
  { id: "m101", nome: "Donato De Lucia", tipo: "Start", scadenza: "", polas: "" }
];
const initialJobs = [
  { id: 1, titolo: "Editorial Summer", cliente: "Modo Magazine",   modella: "Sofia Amendolara", data_shooting: "2026-04-12", luogo: "Studio Bari, Via Sparano 14", fatturato: 320, netto_model: 200, rimborso: 0,  stato_job: "confermato", stato_pagamento: "da pagare", data_pagamento_cliente: "", note: "" },
  { id: 2, titolo: "Lookbook SS26",    cliente: "Oriana Studio",   modella: "Giulia Ferrante",  data_shooting: "2026-04-20", luogo: "Lecce, masseria zona Sud",  fatturato: 450, netto_model: 280, rimborso: 40, stato_job: "in attesa",  stato_pagamento: "da pagare", data_pagamento_cliente: "", note: "Conferma entro 5 apr" },
  { id: 3, titolo: "Campagna Social",  cliente: "Masseria Priori", modella: "Sofia Amendolara", data_shooting: "2026-03-05", luogo: "Fasano (BR)",               fatturato: 280, netto_model: 180, rimborso: 0,  stato_job: "completato", stato_pagamento: "pagato",    data_pagamento_cliente: "2026-03-20", note: "" },
  { id: 4, titolo: "TVC Spot",         cliente: "Brand XYZ",       modella: "Chiara Monti",     data_shooting: "2026-04-10", luogo: "Bari",                      fatturato: 600, netto_model: 400, rimborso: 80, stato_job: "completato", stato_pagamento: "da pagare", data_pagamento_cliente: "", note: "" },
];
// Nuova logica: netto_model inserito manualmente; lordo/ritenuta derivati per ritenuta PDF.
const calcLordo           = j => (Number(j.netto_model) || 0) / 0.8;
const calcRitenuta        = j => calcLordo(j) * 0.2;
const calcNetto           = j => Number(j.netto_model) || 0;
const calcDaPagareModel   = j => (Number(j.netto_model) || 0) + (Number(j.rimborso) || 0);
const calcGuadagnoPeacock = j => (Number(j.fatturato) || 0) - (Number(j.netto_model) || 0) - (Number(j.rimborso) || 0);
const fmt     = n => n === 0 ? "—" : `€${Number(n).toLocaleString("it-IT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const fmtDate = d => { if (!d) return "—"; const [y, m, g] = d.split("-"); return `${g}/${m}/${y}`; };
// Contratto helpers
const CONTRATTO_COLORS = { Start: { color: "#7C3AED", bg: "#F5F3FF" }, Advance: { color: "#D97706", bg: "#FFFBEB" }, Top: { color: "#000000", bg: "#FEF2F2" }, "Contratto di prova": { color: "#57534E", bg: "#F5F5F4" } };
const PAG_COLOR = { pagato: "#4a8a4a", "da pagare": "#888888", "in attesa": "#C9A96E" };
const PAG_BG    = { pagato: "#F5F5F5", "da pagare": "#F5F5F5", "in attesa": "#F5F5F5" };
const JOB_COLOR = { confermato: "#000000", "in attesa": "#000000", completato: "#767676", interno: "#000000" };
const JOB_BG    = { confermato: "#F5F5F5", "in attesa": "#F5F5F5", completato: "#F5F5F5", interno: "#F5F5F5" };
const emptyJob = { id: null, titolo: "", cliente: "", modella: initialModelle[0].nome, data_shooting: "", data_fine_shooting: null, call_time: "", luogo: "", fatturato: 0, netto_model: 0, compenso_tipo: "netto", rimborso: 0, contatto_referente: "", stato_job: "confermato", stato_pagamento: "da pagare", metodo_pagamento: "bonifico", data_pagamento_cliente: "", note: "" };
const emptyModella = { id: null, nome: "", contratto_tipo: "Start", contratto_scadenza: "", polas: "", foto_profilo: "", cf: "", data_nascita: "", luogo_nascita: "", indirizzo: "", citta: "", cap: "", banca: "", intestato_a: "", iban: "" };
const emptyCasting = { id: null, genere: "donna", data: "", date_shooting: [""], brand: "", tipologia: "", caratteristiche: "" };
// Giorni di un casting: usa date_shooting, con fallback al vecchio campo data
const castingDays = (c) => {
  const arr = (Array.isArray(c?.date_shooting) ? c.date_shooting : []).filter(Boolean);
  if (arr.length) return [...arr].sort();
  return c?.data ? [c.data] : [];
};
const fmtCastingDays = (c) => castingDays(c).map(d => fmtDate(d)).join(" · ");
// ── GOOGLE CALENDAR ──────────────────────────────────────────────────────────
function apriCalendar(job, tipo) {
  const dataBase = job.data_shooting;
  if (!dataBase) { alert("Data shooting mancante"); return; }
  const toGcalDate = (iso, time) => iso.replace(/-/g, "") + "T" + time.replace(/:/g, "") + "00";
  let title, details, start, end;
  if (tipo === "shooting") {
    title   = "📷 " + job.modella + " per " + (job.cliente || "").toUpperCase();
    details = "Job: " + job.titolo + " | Cliente: " + job.cliente + " | Model: " + job.modella + " | Luogo: " + job.luogo;
    start   = toGcalDate(dataBase, "09:00");
    end     = toGcalDate(dataBase, "18:00");
  } else if (tipo === "promemoria") {
    const d = new Date(dataBase); d.setDate(d.getDate() - 1);
    const gp = d.toISOString().split("T")[0];
    title   = "💬 WA → " + job.modella.split(" ")[0] + " — " + job.titolo;
    details = "Domani shooting con " + job.cliente + " — " + job.luogo;
    start   = toGcalDate(gp, "19:00");
    end     = toGcalDate(gp, "19:15");
  } else {
    const oggi = new Date().toISOString().split("T")[0];
    title   = "💸 Paga " + job.modella.split(" ")[0];
    details = "Job: " + job.titolo;
    start   = toGcalDate(oggi, "10:00");
    end     = toGcalDate(oggi, "10:30");
  }
  const url = "https://calendar.google.com/calendar/render?action=TEMPLATE"
    + "&text=" + encodeURIComponent(title)
    + "&details=" + encodeURIComponent(details)
    + "&dates=" + start + "/" + end
    + "&ctz=Europe/Rome";
  window.open(url, "_blank");
}
// ── GENERATORE CONTRATTO ─────────────────────────────────────────────────────
function generaContratto(job, modella) {
  const oggi = new Date().toLocaleDateString("it-IT", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Europe/Rome" });
  const netto = calcNetto(job);
  const rimb = job.rimborso > 0 ? ` + spese trasporto €${job.rimborso.toFixed(2)}` : "";
  const dataJob = fmtDate(job.data_shooting);
  return `CONTRATTO DI INCARICO PER MODELLO/A
Tra:
L\'Agenzia Peacock Models Mgmt, con sede in Bari, in via Giacomo Matteotti, 16, rappresentata dal Sig. Gaetano Giordano
e
Il/La Sig./Sig.ra ${modella.nome}, nato/a il ${modella.data_nascita} a ${modella.luogo_nascita}, C.F. ${modella.cf}, residente in ${modella.indirizzo}, (di seguito "Modello/a"),
SI CONVIENE E SI STIPULA QUANTO SEGUE:
Art. 1 – Oggetto del contratto
Il/La Modello/a si impegna a prestare la propria immagine e collaborazione per il lavoro di shooting fotografico per il cliente ${job.cliente} presso ${job.luogo}, previsto per il giorno ${dataJob}, per conto dell\'Agenzia.
Art. 2 – Compenso
Il compenso pattuito per la prestazione è pari a €${netto.toFixed(2)} netti${rimb}, che verrà corrisposto tramite bonifico bancario a pagamento ricevuto dal cliente.
Art. 3 – Diritti di utilizzo delle immagini
Il/La Modello/a autorizza l\'uso delle proprie immagini e riprese realizzate durante il lavoro per finalità editoriali, pubblicitarie, promozionali e commerciali, su qualsiasi supporto e territorio, da parte dell\'Agenzia e/o del Cliente finale.
Art. 4 – Obblighi del/della Modello/a
Il/La Modello/a si impegna a:
- presentarsi puntualmente al lavoro;
- mantenere un comportamento professionale;
- rispettare le indicazioni fornite;
- non divulgare informazioni riservate.
Art. 5 – Obblighi dell\'Agenzia
L\'Agenzia si impegna a:
- fornire tutte le informazioni necessarie;
- garantire un ambiente di lavoro sicuro e rispettoso;
- tutelare i diritti d\'immagine del Modello/a.
Art. 6 – Recesso
Ciascuna parte può recedere con almeno 3 giorni di preavviso, salvo cause di forza maggiore.
Art. 7 – Trattamento dei dati personali
Ai sensi del GDPR, le parti autorizzano il trattamento dei dati per finalità contrattuali.
──────────────────────────────────────
LIBERATORIA PER L\'USO DELL\'IMMAGINE
Io sottoscritta ${modella.nome}, nato/a il ${modella.data_nascita} a ${modella.luogo_nascita}, C.F. ${modella.cf}, residente in ${modella.indirizzo},
AUTORIZZO
L\'Agenzia Peacock Models Mgmt ad utilizzare le immagini fotografiche, video o altri materiali audiovisivi che mi ritraggono, realizzati in occasione del lavoro indicato nel presente contratto.
L\'uso potrà includere: social media e siti web.
Dichiaro di non avere nulla a pretendere oltre al compenso pattuito nel contratto di incarico.
Luogo e data: Bari, ${oggi}
Firma Modello/a: _______________________________
Firma Agenzia: _______________________________`;
}
// ── GENERATORE RITENUTA ─────────────────────────────────────────────────────
function generaRitenuta(job, modella, numRitenuta, descrizione, dataInizio, dataFine) {
  const oggi = new Date().toLocaleDateString("it-IT", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Europe/Rome" });
  const lordo = calcLordo(job);
  const ritenuta = calcRitenuta(job);
  const netto = calcNetto(job);
  return `MODULO DI RITENUTA D'ACCONTO                                    Ritenuta n° ${numRitenuta}
Dati del prestatore (lavoratore):
Nome e Cognome:    ${modella.nome}
Codice Fiscale:    ${modella.cf || "_______________"}
Indirizzo:         ${modella.indirizzo || "_______________"}
Città:             ${modella.citta || "_______________"}    Cap: ${modella.cap || "_____"}
Telefono:          ${modella.telefono || "_______________"}
Email:             ${modella.email || "_______________"}
Dati del committente (azienda / privato):
Ragione Sociale / Nome e Cognome: Peacock Mgmt di Gaetano Giordano
Indirizzo: Via Giacomo Matteotti Cap: 70121 Bari (Ba)
Partita IVA: IT 07164570728
Oggetto della prestazione:
Descrizione:             ${descrizione || "Model"}
Data della prestazione:  ${dataInizio}${dataFine ? " al " + dataFine : ""}
Compenso e ritenuta:
Compenso lordo pattuito:                    ${lordo.toFixed(2)}€
Ritenuta d'acconto (20% su compenso lordo): ${ritenuta.toFixed(2)}€
Compenso netto da corrispondere:            ${netto.toFixed(2)}€
Coordinate Bancarie del prestatore:
Banca:        ${modella.banca || "_______________"}
Account holder:  ${modella.intestato_a || modella.nome}
IBAN:         ${modella.iban || "_______________"}
Dichiarazione del prestatore per redditi d'importo non superiore a 5.000€:
Ai sensi della Legge 335/1995 e dell'art. 44, comma 2, della Legge 24 Novembre 2003 N.326 di conversione del Decreto Legge 269/2003:
Il sottoscritto dichiara che ha fino ad ora percepito, nel corso del periodo d'imposta ${new Date().getFullYear()}, redditi d'importo non superiore ad € 5.000,00 per attività di lavoro autonomo occasionale, a fronte di un unico o di una pluralità di rapporti, (di cui all'art.67 – precedente art.81 – comma 1, lettera l DPR, 917/1986) e pertanto invita codesta amministrazione a tenere conto di tale informazione agli effetti della trattenuta contributiva INPS.
Si impegna a comunicare l'eventuale superamento del limite di € 5.000,00 al fine di permettere l'applicazione della ritenuta e di consentire all'Ente il versamento degli importi dovuti.
In difetto si dichiara disponibile a sostenere integralmente i relativi costi in misura intera sollevando codesta Società da oneri e responsabilità per l'omesso involontario versamento alla gestione separata INPS.
Data: ${oggi}                    Firma del prestatore: _______________________________`;
}
// ── GENERATORE RITENUTA HTML (per PDF) ──────────────────────────────────────
function generaRitenutaHTML(job, modella, numRitenuta, descrizione, dataInizio, dataFine) {
  const oggi = new Date().toLocaleDateString("it-IT", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Europe/Rome" });
  const lordo = calcLordo(job);
  const ritenuta = calcRitenuta(job);
  const netto = calcNetto(job);
  const anno = new Date().getFullYear();
  const esc = (s) => String(s || "").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(modella.nome)} - ${esc((job.cliente||"").trim().toLowerCase().replace(/\b\w/g, c => c.toUpperCase()))}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: "Helvetica Neue", Arial, sans-serif; font-size: 11px; color: #000; padding: 24px 32px; line-height: 1.35; }
    .head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
    .head h1 { font-size: 15px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.02em; }
    .head .num { font-size: 13px; font-style: italic; }
    h2 { font-size: 12px; font-weight: 700; margin: 10px 0 6px; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 4px; table-layout: fixed; }
    table td { border: 1px solid #000; padding: 5px 8px; font-size: 11px; vertical-align: middle; }
    table td.lbl { font-weight: 700; width: 32%; white-space: nowrap; }
    table td.val { width: 68%; }
    table.dati td.lbl { width: 28%; }
    .compensi td.lbl { font-weight: 700; width: 75%; }
    .compensi td.importo { text-align: right; font-weight: 400; width: 25%; white-space: nowrap; }
    .cap-row td { padding: 0; border: none; }
    .cap-row table { margin: 0; }
    .plain { margin: 4px 0 8px; font-size: 11px; }
    .dich { margin-top: 10px; }
    .dich h3 { font-size: 11px; font-weight: 700; margin-bottom: 6px; }
    .dich p { font-size: 10px; line-height: 1.4; margin-bottom: 5px; text-align: justify; }
    .firma-row { margin-top: 18px; display: flex; justify-content: space-between; font-size: 11px; }
    .firma-row .left { white-space: nowrap; }
    .firma-row .right { flex: 1; margin-left: 40px; }
    .firma-row .linea { border-bottom: 1px solid #000; display: inline-block; min-width: 220px; height: 14px; vertical-align: bottom; margin-left: 6px; }
    @media print {
      body { padding: 14px 22px; }
      @page { margin: 0.7cm; size: A4; }
    }
  </style></head><body>
    <div class="head">
      <h1>Modulo di ritenuta d'acconto</h1>
      <div class="num">Ricevuta n° ${esc(numRitenuta) || "____"}</div>
    </div>

    <h2>Dati del prestatore (lavoratore):</h2>
    <table class="dati">
      <tr><td class="lbl">Nome e Cognome:</td><td class="val">${esc(modella.nome)}</td></tr>
      <tr><td class="lbl">Codice Fiscale:</td><td class="val">${esc(modella.cf || "")}</td></tr>
      <tr><td class="lbl">Indirizzo:</td><td class="val">${esc(modella.indirizzo || "")}</td></tr>
      <tr><td class="lbl">Città:</td><td class="val" style="padding:0;"><table style="border:none;"><tr><td style="border:none;border-right:1px solid #000;width:60%;">${esc(modella.citta || "")}</td><td class="lbl" style="border:none;border-right:1px solid #000;width:12%;text-align:center;">Cap:</td><td style="border:none;">${esc(modella.cap || "")}</td></tr></table></td></tr>
      <tr><td class="lbl">Telefono:</td><td class="val">${esc(modella.telefono || "")}</td></tr>
      <tr><td class="lbl">Email:</td><td class="val">${esc(modella.email || "")}</td></tr>
    </table>

    <h2>Dati del committente (azienda / privato):</h2>
    <p class="plain"><strong>Ragione Sociale / Nome e Cognome:</strong> Peacock Mgmt di Gaetano Giordano</p>
    <p class="plain"><strong>Indirizzo:</strong> Via Giacomo Matteotti Cap: 70121 Bari (Ba)</p>
    <p class="plain"><strong>Partita IVA:</strong> IT 07164570728</p>

    <h2>Oggetto della prestazione:</h2>
    <table class="dati">
      <tr><td class="lbl">Descrizione:</td><td class="val">${esc(descrizione || "Model")}</td></tr>
      <tr><td class="lbl">Data della prestazione:</td><td class="val">${esc(dataInizio)}${dataFine ? " al " + esc(dataFine) : ""}</td></tr>
    </table>

    <h2>Compenso e ritenuta:</h2>
    <table class="compensi">
      <tr><td class="lbl">Compenso lordo pattuito:</td><td class="importo">${lordo.toFixed(2)}€</td></tr>
      <tr><td class="lbl">Ritenuta d'acconto (20% su compenso lordo):</td><td class="importo">${ritenuta.toFixed(2)}€</td></tr>
      <tr><td class="lbl">Compenso netto da corrispondere:</td><td class="importo">${netto.toFixed(2)}€</td></tr>
    </table>

    <h2>Coordinate Bancarie del prestatore:</h2>
    <table class="dati">
      <tr><td class="lbl">Banca</td><td class="val">${esc(modella.banca || "")}</td></tr>
      <tr><td class="lbl">Intestato a</td><td class="val">${esc(modella.intestato_a || modella.nome)}</td></tr>
      <tr><td class="lbl">Iban</td><td class="val">${esc(modella.iban || "")}</td></tr>
    </table>

    <div class="dich">
      <h3>Dichiarazione del prestatore per redditi d'importo non superiore a 5.000€:</h3>
      <p>Ai sensi della Legge 335/1995 e dell'art. 44, comma 2, della Legge 24 Novembre 2003 N.326 di conversione del Decreto Legge 269/2003:</p>
      <p>Il sottoscritto dichiara che ha fino ad ora percepito, nel corso del periodo d'imposta ${anno}, redditi d'importo non superiore ad € 5.000,00 per attività di lavoro autonomo occasionale, a fronte di un unico o di una pluralità di rapporti, (di cui all'art.67 – precedente art.81 – comma 1, lettera l DPR, 917/1986) e pertanto invita codesta amministrazione a tenere conto di tale informazione agli effetti della trattenuta contributiva INPS.</p>
      <p>Si impegna a comunicare l'eventuale superamento del limite di € 5.000,00 al fine di permettere l'applicazione della ritenuta e di consentire all'Ente il versamento di importi dovuti.</p>
      <p>In difetto si dichiara disponibile a sostenere integralmente i relativi costi in misura intera sollevando codesta Società da oneri e responsabilità per l'omesso involontario versamento alla gestione separata INPS.</p>
    </div>

    <div class="firma-row">
      <div class="left">Data: ${oggi}</div>
      <div class="right">Firma del prestatore: <span class="linea"></span></div>
    </div>
  </body></html>`;
}
// ── GENERATORE CALL SHEET ────────────────────────────────────────────────────
function generaCallSheet(job) {
  const dataIT = (() => {
    if (!job.data_shooting) return "";
    const [y, m, g] = job.data_shooting.split("-");
    return `${g}/${m}/${y}`;
  })();
  const nettoDb = Number(job.netto_model) || 0;
  // Se il compenso è stato inserito come lordo, in call sheet va riportato il lordo così com'è (nessuna conversione).
  const isLordo = job.compenso_tipo === "lordo";
  const netto = isLordo ? Math.round((nettoDb / 0.8) * 100) / 100 : nettoDb;
  const tipoStr = isLordo ? "lordi" : "netti";
  const rimb  = Number(job.rimborso) || 0;
  const feeStr = netto > 0
    ? (rimb > 0
      ? `${netto} euro ${tipoStr} + rimborso spese ${rimb} euro (gestito tramite agenzia)`
      : `${netto} euro ${tipoStr} (gestiti tramite agenzia)`)
    : "";
  return `📸 CALL SHEET — MODELS

PRODUZIONE: ${job.cliente || ""}
TIPO SHOOT: ${job.titolo || ""}
DATA: ${dataIT}${job.data_fine_shooting ? ` → ${(() => { const [y,m,g] = job.data_fine_shooting.split("-"); return `${g}/${m}/${y}`; })()}` : ""}
CALL TIME: ${job.call_time || ""}
FEE: ${feeStr}
⸻
📍 LOCATION ${job.luogo || ""}
⸻
👗 STYLING & PREP • Capelli puliti (no prodotti pesanti) • Unghie naturali • Mani e piedi curati • Pelle curata (evitare segni evidenti di elastici o abiti stretti) • No abbronzature recenti o segni di costume • Mantenere il look coerente con la propria scheda (foto recenti) • Portare underwear neutro (nude/nero) • No trucco (se previsto MUA in loco)
⸻
📱 COMPORTAMENTO SUL SET • Durante lo shooting manteniamo il focus sul lavoro, evitando l'uso del telefono • Il telefono può essere utilizzato durante le pause • Eventuali stories/post solo dopo approvazione del brand • Tag: @peacockmodelsmgmt • Attitudine collaborativa e reattiva alle indicazioni del team • Per questioni economiche, fare riferimento esclusivamente all'agenzia
⸻
📞 CONTATTI ${job.contatto_referente || ""}
⸻${job.note ? `
📝 NOTE PER QUESTO SHOOTING
${job.note}
⸻` : ""}
⚠️ NOTE • Si raccomanda puntualità • Indicare eventuali allergie o intolleranze • Per eventuali rimborsi (benzina/treno) è necessario conservare copia dello scontrino o del biglietto • Seguire le indicazioni del team creativo

Buon lavoro ✨`;
}
// ── UI COMPONENTS ────────────────────────────────────────────────────────────
const Badge = ({ label, color, bg }) => (
  <span style={{ display: "inline-flex", alignItems: "center", padding: "3px 10px", borderRadius: 100, fontSize: 10, fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase", color, background: bg, border: `1px solid ${color}22` }}>{label}</span>
);
const Chip = ({ children, active, onClick }) => (
  <button onClick={onClick} style={{ flexShrink: 0, padding: "9px 18px", borderRadius: 100, fontSize: 17, fontWeight: active ? 600 : 400, cursor: "pointer", border: active ? "1.5px solid #1C1714" : "1.5px solid #E5E0D8", background: active ? "#1C1714" : "transparent", color: active ? "#FFF" : "#6B6560", fontFamily: "inherit", transition: "all 0.15s" }}>{children}</button>
);
const Divider = () => <div style={{ height: 1, background: "#F5EFE8", margin: "0" }} />;
const InfoRow = ({ label, val }) => (
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "9px 0" }}>
    <span style={{ fontSize: 16, color: "#767676", flexShrink: 0, marginRight: 12 }}>{label}</span>
    <span style={{ fontSize: 16, color: "#000000", textAlign: "right", wordBreak: "break-all" }}>{val || "—"}</span>
  </div>
);
const CalcRow = ({ label, val, bold, big }) => (
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "5px 0" }}>
    <span style={{ fontSize: bold ? 13 : 12, fontWeight: bold ? 600 : 400, color: bold ? "#1C1714" : "#9C948A" }}>{label}</span>
    <span style={{ fontSize: big ? 20 : bold ? 13 : 12, fontWeight: big ? 800 : bold ? 600 : 400, color: "#000000", letterSpacing: big ? "-0.03em" : "0" }}>{val}</span>
  </div>
);
const Section = ({ title, children, action }) => (
  <div style={{ marginBottom: 20 }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
      <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", color: "#767676", textTransform: "uppercase" }}>{title}</div>
      {action}
    </div>
    <div style={{ background: "#FFFFFF", borderRadius: 16, border: "0.5px solid #EBEBEB", overflow: "hidden", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
      {children}
    </div>
  </div>
);
const PaddedSection = ({ title, children, action }) => (
  <Section title={title} action={action}>
    <div style={{ padding: "4px 16px 8px" }}>{children}</div>
  </Section>
);
const Field = ({ label, value, onChange, type = "text", placeholder }) => (
  <div style={{ marginBottom: 14 }}>
    <label style={{ display: "block", fontSize: 10, fontWeight: 700, color: "#767676", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6, fontFamily: "inherit" }}>{label}</label>
    <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder || ""}
      style={{ width: "100%", background: "#FFFFFF", border: "0.5px solid #EBEBEB", borderRadius: 12, color: "#000000", fontSize: 17, padding: "13px 15px", fontFamily: "inherit", boxSizing: "border-box", outline: "none" }} />
  </div>
);
const SelectField = ({ label, value, onChange, options }) => (
  <div style={{ marginBottom: 14 }}>
    <label style={{ display: "block", fontSize: 10, fontWeight: 700, color: "#767676", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6, fontFamily: "inherit" }}>{label}</label>
    <select value={value} onChange={e => onChange(e.target.value)}
      style={{ width: "100%", background: "#FFFFFF", border: "0.5px solid #EBEBEB", borderRadius: 12, color: "#000000", fontSize: 16, padding: "10px 14px", fontFamily: "inherit", boxSizing: "border-box", outline: "none", appearance: "none" }}>
      {options.map(o => <option key={o}>{o}</option>)}
    </select>
  </div>
);
// Compenso model: menu a tendina Netto/Lordo. Salva sempre netto_model (lordo = netto / 0.8, ritenuta 20%).
const r2 = n => Math.round((Number(n) || 0) * 100) / 100;
const CompensoField = ({ netto, onChange, tipo = "netto", onTipoChange = (_t: string) => {} }) => {
  const [modo, setModo] = useState(tipo === "lordo" ? "lordo" : "netto");
  const [lordoTxt, setLordoTxt] = useState(() => { const n = Number(netto) || 0; return n ? String(r2(n / 0.8)) : ""; });
  const n = Number(netto) || 0;
  const cambiaModo = m => { setModo(m); onTipoChange(m); if (m === "lordo") setLordoTxt(n ? String(r2(n / 0.8)) : ""); };
  const lbl = { display: "block", fontSize: 10, fontWeight: 700, color: "#767676", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6, fontFamily: "inherit" };
  const box = { background: "#FFFFFF", border: "0.5px solid #EBEBEB", borderRadius: 12, color: "#000000", fontSize: 17, padding: "13px 15px", fontFamily: "inherit", boxSizing: "border-box", outline: "none" };
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={lbl}>Compenso model €</label>
      <div style={{ display: "flex", gap: 8 }}>
        <select value={modo} onChange={e => cambiaModo(e.target.value)} style={{ ...box, width: 110, flexShrink: 0, fontSize: 16, fontWeight: 600 }}>
          <option value="netto">Netto</option>
          <option value="lordo">Lordo</option>
        </select>
        {modo === "netto" ? (
          <input type="number" value={netto} onChange={e => onChange(Number(e.target.value))} placeholder="es. 400" style={{ ...box, flex: 1, minWidth: 0 }} />
        ) : (
          <input type="number" value={lordoTxt} onChange={e => { setLordoTxt(e.target.value); onChange(r2((Number(e.target.value) || 0) * 0.8)); }} placeholder="es. 500" style={{ ...box, flex: 1, minWidth: 0 }} />
        )}
      </div>
      {n > 0 && (
        <div style={{ fontSize: 13, color: "#767676", marginTop: 6 }}>
          {modo === "netto"
            ? `Lordo €${r2(n / 0.8).toFixed(2)} · ritenuta 20% €${r2(n / 0.8 * 0.2).toFixed(2)}`
            : `Netto al model €${n.toFixed(2)} · ritenuta 20% €${r2(n / 0.8 * 0.2).toFixed(2)}`}
        </div>
      )}
    </div>
  );
};
const CalBtn = ({ icon, label, sub, onClick, loading }) => (
  <button onClick={onClick} disabled={loading}
    style={{ width: "100%", marginBottom: 8, padding: "12px 14px", background: loading ? "#F5F0EA" : "#FAFAF8", border: "0.5px solid #EBEBEB", borderRadius: 14, cursor: loading ? "not-allowed" : "pointer", display: "flex", alignItems: "center", gap: 12, fontFamily: "inherit" }}>
    <span style={{ fontSize: 20 }}>{loading ? "⏳" : icon}</span>
    <div style={{ textAlign: "left", flex: 1 }}>
      <div style={{ fontSize: 17, fontWeight: 500, color: "#000000" }}>{label}</div>
      <div style={{ fontSize: 10, color: "#767676", marginTop: 1 }}>{sub}</div>
    </div>
    <span style={{ fontSize: 16, color: "#C4A882", fontWeight: 300 }}>+</span>
  </button>
);
const PrimaryBtn = ({ children, onClick, color = "#1C1714", disabled }) => (
  <button onClick={onClick} disabled={disabled}
    style={{ width: "100%", marginTop: 8, padding: "15px", background: disabled ? "#E5E0D8" : color, border: "none", borderRadius: 16, color: "#FFF", fontSize: 16, fontWeight: 700, cursor: disabled ? "not-allowed" : "pointer", fontFamily: "inherit", letterSpacing: "0.01em" }}>
    {children}
  </button>
);
const GhostBtn = ({ children, onClick }) => (
  <button onClick={onClick}
    style={{ width: "100%", marginTop: 8, padding: "12px", background: "transparent", border: "0.5px solid #EBEBEB", borderRadius: 14, color: "#767676", fontSize: 17, cursor: "pointer", fontFamily: "inherit" }}>
    {children}
  </button>
);
const IMG_MEN   = "https://peacockmodels.com/wp-content/uploads/2026/03/gemini-image-2-non-cambiare-il-modello-metti-soltanto-sfondo-bianco-ottico-con-retroilluminazio-0-4.jpg";
const IMG_WOMEN = "https://peacockmodels.com/wp-content/uploads/2026/03/gemini-image-2-metti-sfondo-bianco-con-retroilluminazione-delicata-1-4.jpg";
// ── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;
  return authReturn ? <PasswordRecovery client={supabase} params={authReturn} /> : <MainApp />;
}
function MainApp() {
  const [user, setUser]         = useState(null);
  const [userRuolo, setUserRuolo] = useState(null);
  const [loginEmail, setLoginEmail]     = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError]     = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [needsPassword, setNeedsPassword] = useState(false);
  const [newPassword, setNewPassword]   = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [inviteEmail, setInviteEmail]   = useState("");
  const [inviteLoading, setInviteLoading] = useState(false);
  const [splash, setSplash]     = useState(true);
  const [welcomeCompletedFor, setWelcomeCompletedFor] = useState<string | null>(null);
  const [jobs, setJobs]         = useState([]);
  const [modelle, setModelle]   = useState<any[]>([]);
  const [view, setView]         = useState("lista"); // lista | dettaglio | nuovo_job | calcolatrice | modelle | scheda_modella | nuova_modella | contratto
  const [selectedJob, setSelectedJob]     = useState(null);
  const [selectedModella, setSelectedModella] = useState(null);
  const [formJob, setFormJob]   = useState(emptyJob);
  const [formMod, setFormMod]   = useState(emptyModella);
  const [filtroStato, setFiltroStato] = useState("tutti");
  const [cercaModella, setCercaModella] = useState("");
  const [toast, setToast]       = useState("");
  const [toastErr, setToastErr] = useState(false);
  const [loading, setLoading]   = useState("");
  const [contrattoCopied, setContrattoCopied] = useState(false);
  const [myModella, setMyModella] = useState(null);
  const [savingReceipt, setSavingReceipt] = useState(false);
  const receiptLock = useRef(false);
  const [receiptError, setReceiptError] = useState("");
  const [ritenutaCopied, setRitenutaCopied] = useState(false);
  const [numRitenuta, setNumRitenuta] = useState("");
  const [descRitenuta, setDescRitenuta] = useState("Model");
  const [dataInizioRitenuta, setDataInizioRitenuta] = useState("");
  const [dataFineRitenuta, setDataFineRitenuta] = useState("");
  const [castings, setCastings] = useState<any[]>([]);
  const [candidature, setCandidature] = useState<any[]>([]);
  const [castingSubmissionId, setCastingSubmissionId] = useState<string | null>(null);
  const [formCasting, setFormCasting] = useState(emptyCasting);
  const [selectedCasting, setSelectedCasting] = useState<any>(null);
  const [pushState, setPushState] = useState("unknown");
  useEffect(() => { pushStatus().then(setPushState).catch(() => setPushState("unsupported")); }, []);
  const attivaNotifiche = async () => {
    try { await enablePush(supabase); setPushState("on"); showToast("Notifiche attive ✓"); }
    catch (e) { showToast(e.message || "Errore notifiche", true); pushStatus().then(setPushState); }
  };
  const { screen: modelView, setScreen: setModelView, job: modelSelectedJob, setJob: setModelSelectedJob } = useModelNavigation(userRuolo === "model" ? user?.id : null); // "home" | "profilo" | "job_dettaglio" | "ritenuta_model"
  const [formMyProfile, setFormMyProfile] = useState<any>({});
  const [polaUploading, setPolaUploading] = useState("");
  const [adminUploading, setAdminUploading] = useState("");
  const [selectMode, setSelectMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [optLog, setOptLog] = useState<string[]>([]);
  const [optRunning, setOptRunning] = useState(false);
  const [reportMese, setReportMese] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [bulkCommon, setBulkCommon] = useState<any>({ titolo: "", cliente: "", luogo: "", contatto_referente: "", note: "", fatturato_totale: 0 });
  const [bulkRows, setBulkRows] = useState<any[]>([]);
  const [reportPeriodo, setReportPeriodo] = useState<"mese" | "trimestre" | "anno" | "custom">("mese");
  const [reportTrimestre, setReportTrimestre] = useState<string>(""); // "2026-Q1"
  const [reportAnno, setReportAnno] = useState<string>("");
  const [reportDa, setReportDa] = useState<string>("");
  const [reportA, setReportA] = useState<string>("");
  useEffect(() => {
    if (typeof window !== "undefined" && window.__hideSplash) {
      setTimeout(() => { window.__hideSplash(); setSplash(false); }, 2200);
    } else {
      setTimeout(() => setSplash(false), 2200);
    }
    // Detect invite/recovery tokens in URL hash
    if (typeof window !== "undefined") {
      const hash = window.location.hash;
      if (passwordLinkAtLoad || hash.includes("type=invite") || hash.includes("type=recovery")) {
        setNeedsPassword(true);
      }
    }
    const loadData = async () => {
      const { data: jobsData } = await supabase.from("jobs").select("*").order("data_shooting", { ascending: false });
      if (jobsData) setJobs(jobsData);
      const { data: modelleData } = await supabase.from("modelle").select("*").order("nome");
      if (modelleData && modelleData.length > 0) setModelle(modelleData);
      else setModelle(initialModelle);
      const { data: castingsData } = await supabase.from("castings").select("*").order("created_at", { ascending: false });
      if (castingsData) setCastings(castingsData);
      const { data: candidatureData } = await supabase.from("candidature").select("*");
      if (candidatureData) setCandidature(candidatureData);
    };
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user);
        supabase.from("profiles").select("ruolo").eq("id", session.user.id).single()
          .then(({ data }) => { 
            if (data) {
              setUserRuolo(data.ruolo);
              loadData();
              if (data.ruolo === "model") {
                supabase.from("modelle").select("*").eq("user_id", session.user.id).single()
                  .then(({ data: mod }) => { if (mod) setMyModella(mod); });
              }
            }
          });
      }
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (_event === "PASSWORD_RECOVERY" || _event === "INITIAL_SESSION") {
        const hash = typeof window !== "undefined" ? window.location.hash : "";
        if (hash.includes("type=invite") || hash.includes("type=recovery") || _event === "PASSWORD_RECOVERY") {
          setNeedsPassword(true);
        }
      }
      setUser(session?.user ?? null);
      if (session?.user) {
        supabase.from("profiles").select("ruolo").eq("id", session.user.id).single()
          .then(({ data }) => { 
            if (data) {
              setUserRuolo(data.ruolo);
              loadData();
              if (data.ruolo === "model") {
                supabase.from("modelle").select("*").eq("user_id", session.user.id).single()
                  .then(({ data: mod }) => { if (mod) setMyModella(mod); });
              }
            }
          });
      }
    });
    return () => subscription.unsubscribe();
  }, []);
  const [incomeToday, setIncomeToday] = useState(() => romeDate());
  useEffect(() => {
    if (!user?.id || userRuolo !== "model") return;
    let active = true;
    const refreshIncome = async () => {
      if (document.visibilityState === "hidden") return;
      setIncomeToday(romeDate());
      const { data } = await supabase.from("jobs").select("*").order("data_shooting", { ascending: false });
      if (active && data) setJobs(data);
    };
    refreshIncome();
    const timer = setInterval(refreshIncome, 60000);
    window.addEventListener("focus", refreshIncome);
    document.addEventListener("visibilitychange", refreshIncome);
    return () => {
      active = false;
      clearInterval(timer);
      window.removeEventListener("focus", refreshIncome);
      document.removeEventListener("visibilitychange", refreshIncome);
    };
  }, [user?.id, userRuolo]);
  const doLogin = async () => {
    setLoginError("");
    setLoginLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email: loginEmail.trim().toLowerCase(), password: loginPassword });
    if (error) setLoginError("Email o password errati");
    setLoginLoading(false);
  };
  const doResetPassword = async () => {
    const email = loginEmail.trim().toLowerCase();
    if (!email) { setLoginError("Scrivi prima la tua email qui sopra"); return; }
    setLoginLoading(true);
    setLoginError("");
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin });
    setLoginLoading(false);
    if (error) { setLoginError("Non riesco a inviare la mail. Riprova tra un minuto."); return; }
    setLoginError("Mail inviata ✓ Controlla la posta (anche spam) e apri il link.");
  };
  const doSetPassword = async () => {
    if (!newPassword || newPassword.length < 6) { setLoginError("La password deve avere almeno 6 caratteri"); return; }
    if (newPassword !== confirmPassword) { setLoginError("Le password non coincidono"); return; }
    setLoginLoading(true);
    setLoginError("");
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) { setLoginError(error.message); setLoginLoading(false); return; }
    setNeedsPassword(false);
    setNewPassword("");
    setConfirmPassword("");
    if (typeof window !== "undefined") window.location.hash = "";
    showToast("Password impostata ✓");
    setLoginLoading(false);
  };
  const doLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setUserRuolo(null);
    setSplash(true);
  };
  const doInvite = async (nomeModella) => {
    if (!inviteEmail) { showToast("Inserisci un'email", true); return; }
    setInviteLoading(true);
    try {
      const res = await fetch("https://xtpafxourildjnofeulr.supabase.co/functions/v1/invite-user", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${(await supabase.auth.getSession()).data.session?.access_token}`
        },
        body: JSON.stringify({ email: inviteEmail, nome: nomeModella })
      });
      const json = await res.json();
      if (json.error) throw new Error(json.error);
      showToast("Invito inviato a " + inviteEmail + " ✓");
      setInviteEmail("");
    } catch (e) {
      showToast("Errore: " + e.message, true);
    }
    setInviteLoading(false);
  };
  const showToast = (msg, err = false) => { setToast(msg); setToastErr(err); clearTimeout((window as any).__toastT); (window as any).__toastT = setTimeout(() => setToast(""), err ? 8000 : 4000); };
  // Job helpers
  const saveJob = async () => {
    if (!formJob.titolo || !formJob.cliente) { showToast("Inserisci titolo e cliente", true); return; }
    const { id, ...jobData } = formJob;
    // Converti stringhe vuote in null per i campi date
    if (!jobData.data_shooting) jobData.data_shooting = null;
    if (!jobData.data_pagamento_cliente) jobData.data_pagamento_cliente = null;
    const isExisting = id && typeof id === "number" && jobs.find(j => j.id === id);
    if (isExisting) {
      await supabase.from("jobs").update(jobData).eq("id", id);
      setJobs(prev => prev.map(j => j.id === id ? { ...jobData, id } : j));
      showToast("Job salvato ✓"); setView("lista");
    } else {
      const { data, error } = await supabase.from("jobs").insert(jobData).select().single();
      if (data) {
        setJobs(prev => [...prev, data]);
        showToast("Job salvato ✓ apro il calendario...");
        setView("lista");
        // Apri Google Calendar in automatico per nuovo job con data shooting
        if (data.data_shooting) {
          setTimeout(() => apriCalendar(data, "shooting"), 600);
        }
      } else {
        showToast(error?.message || "Errore salvataggio", true);
        return;
      }
    }
  };
  const saveBulkJobs = async () => {
    if (!bulkCommon.titolo || !bulkCommon.cliente) { showToast("Inserisci titolo e cliente", true); return; }
    if (bulkRows.length === 0) { showToast("Aggiungi almeno un model", true); return; }
    const fattTot = Number(bulkCommon.fatturato_totale) || 0;
    const sommaNetti = bulkRows.reduce((s, r) => s + (Number(r.netto_model) || 0), 0);
    const insertRows = bulkRows.map(r => {
      const netto = Number(r.netto_model) || 0;
      // Fatturato proporzionale al netto. Se sommaNetti = 0, divide in parti uguali
      const fatt = sommaNetti > 0 ? (netto / sommaNetti) * fattTot : (fattTot / bulkRows.length);
      return {
        titolo: bulkCommon.titolo,
        cliente: bulkCommon.cliente,
        modella: r.modella,
        data_shooting: r.data_shooting || null,
        data_fine_shooting: r.data_fine_shooting || null,
        call_time: r.call_time || "",
        luogo: bulkCommon.luogo || "",
        contatto_referente: bulkCommon.contatto_referente || "",
        fatturato: Math.round(fatt * 100) / 100,
        netto_model: netto,
        compenso_tipo: r.compenso_tipo === "lordo" ? "lordo" : "netto",
        rimborso: 0,
        stato_job: "confermato",
        stato_pagamento: "da pagare",
        metodo_pagamento: "bonifico",
        data_pagamento_cliente: null,
        note: bulkCommon.note || ""
      };
    });
    const { data, error } = await supabase.from("jobs").insert(insertRows).select();
    if (error) { showToast(error.message, true); return; }
    if (data) setJobs(prev => [...prev, ...data]);
    showToast(`${insertRows.length} job creati ✓`);
    setBulkCommon({ titolo: "", cliente: "", luogo: "", contatto_referente: "", note: "", fatturato_totale: 0 });
    setBulkRows([]);
    setView("lista");
  };
  const deleteJob = async id => {
    await supabase.from("jobs").delete().eq("id", id);
    setJobs(prev => prev.filter(j => j.id !== id));
    showToast("Job eliminato"); setView("lista");
  };
  const deleteMod = async id => {
    const mod = modelle.find(m => m.id === id);
    if (!mod) return;
    try {
      const res = await fetch("https://xtpafxourildjnofeulr.supabase.co/functions/v1/delete-model", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${(await supabase.auth.getSession()).data.session?.access_token}`
        },
        body: JSON.stringify({ nome: mod.nome, modella_id: id })
      });
      const json = await res.json();
      if (json.error) throw new Error(json.error);
      setModelle(prev => prev.filter(m => m.id !== id));
      setJobs(prev => prev.filter(j => j.modella !== mod.nome));
      showToast("Profile deleted \u2713"); setView("modelle");
    } catch (e) {
      showToast("Errore: " + e.message, true);
    }
  };
  // Casting helpers
  const saveCasting = async () => {
    if (!formCasting.brand || !formCasting.tipologia) { showToast("Inserisci brand e tipologia", true); return; }
    const { id, ...castingData } = formCasting;
    const giorni = Array.from(new Set((castingData.date_shooting || []).filter(Boolean))).sort();
    castingData.date_shooting = giorni;
    castingData.data = giorni[0] || null;
    if (id) {
      const { error } = await supabase.from("castings").update(castingData).eq("id", id);
      if (error) { showToast(error.message, true); return; }
      setCastings(prev => prev.map(c => c.id === id ? { ...c, ...castingData } : c));
      showToast("Casting salvato ✓"); setView("castings");
    } else {
      const { data, error } = await supabase.from("castings").insert(castingData).select().single();
      if (error) { showToast(error.message, true); return; }
      if (data) setCastings(prev => [data, ...prev]);
      showToast("Casting salvato · invio email..."); setView("castings");
      // Notifica push ai model (non blocca)
      sendPushToModels(supabase, { title: "Nuovo casting", body: `${castingData.brand} · ${castingData.tipologia}`, url: "/" }).catch(() => {});
      // Notifica email ai model (fire-and-forget)
      try {
        const res = await fetch("https://xtpafxourildjnofeulr.supabase.co/functions/v1/notify-casting", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${(await supabase.auth.getSession()).data.session?.access_token}`
          },
          body: JSON.stringify({
            titolo: castingData.tipologia,
            cliente: castingData.brand,
            data_shooting: giorni.length ? giorni.map(d => fmtDate(d)).join(" · ") : "",
            luogo: "",
            compenso: "",
            descrizione: castingData.caratteristiche || "",
            casting_id: data?.id
          })
        });
        const json = await res.json();
        if (json.error) showToast("Casting ok · errore email: " + json.error, true);
        else showToast(`Casting salvato · ${json.sent || 0} email inviate ✓`);
      } catch (e) {
        showToast("Casting ok · errore email: " + e.message, true);
      }
    }
  };
  const deleteCasting = async id => {
    await supabase.from("castings").delete().eq("id", id);
    setCastings(prev => prev.filter(c => c.id !== id));
    setCandidature(prev => prev.filter(c => c.casting_id !== id));
    showToast("Casting eliminato"); setView("castings");
  };
  const candidati = async (castingId) => {
    if (!myModella) {
      showToast("Profilo model non collegato. Esci e accedi di nuovo.", true);
      return;
    }
    if (castingSubmissionId === castingId) return;
    const rememberApplication = (application: any) => {
      if (!application) return;
      setCandidature(prev => prev.some(c => c.casting_id === castingId && c.modella_id === myModella.id)
        ? prev
        : [...prev, application]);
    };
    const alreadyVisible = candidature.some(c => c.casting_id === castingId && c.modella_id === myModella.id);
    if (alreadyVisible) {
      showToast("Candidatura già registrata ✓");
      return;
    }
    const casting = castings.find(c => c.id === castingId);
    for (const giorno of castingDays(casting)) {
      const conflitto = jobs.find(j => j.modella === myModella.nome && j.data_shooting === giorno);
      if (conflitto) {
        window.alert(
          `⚠️ Sei già impegnato/a il ${fmtDate(giorno)} per:\n"${conflitto.titolo}" (${conflitto.cliente})`
        );
        return;
      }
    }
    setCastingSubmissionId(castingId);
    try {
      const { data, error } = await supabase
        .from("candidature")
        .insert({ casting_id: castingId, modella_id: myModella.id })
        .select()
        .single();

      if (!error) {
        rememberApplication(data);
        showToast("Candidatura inviata ✓");
        window.dispatchEvent(new Event("peacock:recensione"));
        return;
      }

      // A doppio tap or a delayed response can make the second insert hit the
      // unique constraint even though the first application was successful.
      // Verify the server state before showing an error to the model.
      const { data: existing } = await supabase
        .from("candidature")
        .select("*")
        .eq("casting_id", castingId)
        .eq("modella_id", myModella.id)
        .maybeSingle();
      if (existing) {
        rememberApplication(existing);
        showToast("Candidatura già registrata ✓");
        return;
      }

      showToast("Non siamo riusciti a registrare la candidatura. Riprova tra pochi secondi.", true);
    } finally {
      setCastingSubmissionId(null);
    }
  };
  const scandidati = async (castingId) => {
    if (!myModella) return;
    const { error } = await supabase.from("candidature").delete().eq("casting_id", castingId).eq("modella_id", myModella.id);
    if (error) { showToast(error.message, true); return; }
    setCandidature(prev => prev.filter(c => !(c.casting_id === castingId && c.modella_id === myModella.id)));
    showToast("Candidatura rimossa");
  };
  // Profilo personale del model (self-service)
  const saveMyProfile = async () => {
    const { error } = await supabase.rpc("update_my_profile", {
      p_telefono:      formMyProfile.telefono      || "",
      p_email:         formMyProfile.email         || "",
      p_link_sito:     formMyProfile.link_sito     || "",
      p_cf:            (formMyProfile.cf || "").toUpperCase(),
      p_indirizzo:     formMyProfile.indirizzo     || "",
      p_citta:         formMyProfile.citta         || "",
      p_cap:           formMyProfile.cap           || "",
      p_iban:          formMyProfile.iban          || "",
      p_data_nascita:  formMyProfile.data_nascita  || null,
    });
    if (error) { showToast(error.message, true); return; }
    setMyModella((prev: any) => ({
      ...(prev || {}),
      telefono:      formMyProfile.telefono      || "",
      email:         formMyProfile.email         || "",
      link_sito:     formMyProfile.link_sito     || "",
      cf:            (formMyProfile.cf || "").toUpperCase(),
      indirizzo:     formMyProfile.indirizzo     || "",
      citta:         formMyProfile.citta         || "",
      cap:           formMyProfile.cap           || "",
      iban:          formMyProfile.iban          || "",
      data_nascita:  formMyProfile.data_nascita  || (prev || {}).data_nascita || "",
    }));
    showToast("Profilo aggiornato ✓");
    setModelView("home");
  };
  // Prepara file: foto compresse a ~2000px JPEG, video caricati così come sono (max 50MB)
  const prepareMedia = async (slot: string, file: File) => {
    const isVideoSlot = slot.startsWith("video_");
    if (isVideoSlot) {
      if (!isVideoFile(file)) { showToast("Seleziona un video", true); return null; }
      const ac = makeAudioContext(); // creato nel tocco: serve a iPhone per l'audio
      showToast("Ottimizzazione video… tieni aperta l'app");
      let last = -1;
      const conv = await compressVideo(file, p => { const v = Math.floor(p * 10) * 10; if (v !== last) { last = v; showToast(`Ottimizzazione video… ${v}%`); } }, ac);
      try { ac && ac.close(); } catch {}
      if (conv) { showToast("Caricamento…"); return conv; }
      if (file.size > MAX_VIDEO_MB * 1024 * 1024) { showToast(`Video troppo pesante (${Math.round(file.size / 1048576)} MB, max ${MAX_VIDEO_MB}). Giralo più corto o in 1080p`, true); return null; }
      showToast("Caricamento…");
      const ext = (file.name.split(".").pop() || "mp4").toLowerCase();
      return { blob: file, ext, type: file.type || "video/mp4" };
    }
    try {
      const blob = await compressImage(file);
      const isJpeg = blob !== file || /jpe?g/i.test(file.type);
      return { blob, ext: isJpeg ? "jpg" : (file.name.split(".").pop() || "jpg").toLowerCase(), type: isJpeg ? "image/jpeg" : file.type };
    } catch (e: any) {
      showToast(e.message || "Formato non supportato", true); return null;
    }
  };
  // Upload admin su qualsiasi model (foto o video)
  const adminUploadMedia = async (mod: any, slot: string, file: File) => {
    setAdminUploading(mod.id + slot);
    try {
      const prepared = await prepareMedia(slot, file);
      if (!prepared) { setAdminUploading(""); return; }
      const folder = mod.user_id || `admin/${mod.id}`;
      const path = `${folder}/${slot}_${Date.now()}.${prepared.ext}`;
      const { error: upErr } = await supabase.storage.from("polas").upload(path, prepared.blob, { cacheControl: "3600", upsert: false, contentType: prepared.type });
      if (upErr) { showToast(upErr.message, true); setAdminUploading(""); return; }
      const publicUrl = supabase.storage.from("polas").getPublicUrl(path).data.publicUrl;
      const old = mod[slot];
      const patch: any = { [slot]: publicUrl };
      if (slot.startsWith("pola_")) patch.data_polas = new Date().toLocaleDateString("it-IT");
      const { error } = await supabase.from("modelle").update(patch).eq("id", mod.id);
      if (error) { showToast(error.message, true); setAdminUploading(""); return; }
      setModelle((prev: any[]) => prev.map((m: any) => m.id === mod.id ? { ...m, ...patch } : m));
      const oldPath = old && old.includes("/object/public/polas/") ? decodeURIComponent(old.split("/object/public/polas/")[1]) : "";
      if (oldPath) await supabase.storage.from("polas").remove([oldPath]);
      showToast("Caricato ✓");
    } catch (e: any) { showToast(e.message || "Errore upload", true); }
    setAdminUploading("");
  };
  const adminRemoveMedia = async (mod: any, slot: string) => {
    const old = mod[slot];
    const { error } = await supabase.from("modelle").update({ [slot]: null }).eq("id", mod.id);
    if (error) { showToast(error.message, true); return; }
    setModelle((prev: any[]) => prev.map((m: any) => m.id === mod.id ? { ...m, [slot]: null } : m));
    const oldPath = old && old.includes("/object/public/polas/") ? decodeURIComponent(old.split("/object/public/polas/")[1]) : "";
    if (oldPath) await supabase.storage.from("polas").remove([oldPath]);
    showToast("Rimosso ✓");
  };
  // Link digitals per il cliente
  const digitalsLink = (tokens: string[]) => `https://digitals.peacockmodels.com/d/${tokens.filter(Boolean).join(",")}`;
  const copiaDigitals = async (mods: any[]) => {
    const tokens = mods.map((m: any) => m.share_token).filter(Boolean);
    if (!tokens.length) { showToast("Link non disponibile: ricarica la pagina", true); return; }
    const link = digitalsLink(tokens);
    try { await navigator.clipboard.writeText(link); showToast(mods.length > 1 ? `Link di ${mods.length} model copiato ✓` : "Link copiato ✓"); }
    catch { window.prompt("Copia il link:", link); }
  };
  // Ottimizza archivio: backup zip di tutto il bucket + compressione delle foto usate
  const listBucket = async () => {
    const out: any[] = [];
    const { data: top, error } = await supabase.storage.from("polas").list("", { limit: 1000 });
    if (error) throw error;
    const walk = async (prefix: string, items: any[]) => {
      for (const it of items) {
        const full = prefix ? `${prefix}/${it.name}` : it.name;
        if (it.id === null) {
          const { data: sub } = await supabase.storage.from("polas").list(full, { limit: 1000 });
          await walk(full, sub || []);
        } else out.push({ path: full, size: it.metadata?.size || 0 });
      }
    };
    await walk("", top || []);
    return out;
  };
  const ottimizzaArchivio = async () => {
    if (optRunning) return;
    setOptRunning(true);
    const log = (t: string) => setOptLog(prev => [...prev, t]);
    setOptLog([]);
    try {
      log("Leggo l'archivio…");
      const files = await listBucket();
      const totMb = files.reduce((s, f) => s + f.size, 0) / 1e6;
      log(`${files.length} file · ${totMb.toFixed(0)} MB`);
      // 1. BACKUP in zip da ~250 MB
      let batch: any[] = [], batchSize = 0, part = 1;
      const stamp = new Date().toISOString().slice(0, 10);
      const flush = async () => {
        if (!batch.length) return;
        downloadBlob(makeZip(batch), `peacock-polas-backup-${stamp}-parte${part}.zip`);
        log(`Backup parte ${part} scaricato (${batch.length} file)`);
        part++; batch = []; batchSize = 0;
        await new Promise(r => setTimeout(r, 1500));
      };
      for (const f of files) {
        const { data, error } = await supabase.storage.from("polas").download(f.path);
        if (error || !data) { log(`⚠️ backup saltato: ${f.path}`); continue; }
        const buf = new Uint8Array(await data.arrayBuffer());
        batch.push({ name: f.path, data: buf }); batchSize += buf.length;
        if (batchSize > 250e6) await flush();
      }
      await flush();
      log("Backup completato. Comprimo le foto in uso…");
      // 2. COMPRESSIONE foto referenziate
      let saved = 0, done = 0, skipped = 0;
      for (const mod of modelle) {
        for (const { slot } of POLA_SLOTS) {
          const url = mod[slot];
          if (!url || !url.includes("/object/public/polas/")) continue;
          const path = decodeURIComponent(url.split("/object/public/polas/")[1]);
          const info = files.find(f => f.path === path);
          if (!info || info.size < 700e3) continue;
          try {
            const { data } = await supabase.storage.from("polas").download(path);
            const blob = await compressImage(data);
            if (blob.size >= info.size) continue;
            const newPath = `${path.split("/").slice(0, -1).join("/")}/${slot}_${Date.now()}_opt.jpg`;
            const { error: upErr } = await supabase.storage.from("polas").upload(newPath, blob, { contentType: "image/jpeg", cacheControl: "3600" });
            if (upErr) throw upErr;
            const newUrl = supabase.storage.from("polas").getPublicUrl(newPath).data.publicUrl;
            const { error: dbErr } = await supabase.from("modelle").update({ [slot]: newUrl }).eq("id", mod.id);
            if (dbErr) throw dbErr;
            await supabase.storage.from("polas").remove([path]);
            mod[slot] = newUrl;
            saved += info.size - blob.size; done++;
            if (done % 10 === 0) log(`${done} foto compresse…`);
          } catch (e: any) { skipped++; log(`⚠️ ${mod.nome} · ${slot}: ${e.message || "non compressa"}`); }
        }
      }
      setModelle([...modelle]);
      log(`Fatto: ${done} foto compresse, ${(saved / 1e6).toFixed(0)} MB liberati${skipped ? `, ${skipped} da ricaricare` : ""}.`);
    } catch (e: any) { log("Errore: " + (e.message || e)); }
    setOptRunning(false);
  };
  // Elimina dal bucket i file che nessuna scheda usa più (dopo il backup)
  const pulisciArchivio = async () => {
    if (optRunning) return;
    if (!modelle.length) { showToast("Lista modelli non caricata", true); return; }
    setOptRunning(true);
    const log = (t: string) => setOptLog(prev => [...prev, t]);
    setOptLog([]);
    try {
      const { data: fresh, error: mErr } = await supabase.from("modelle").select("*");
      if (mErr || !fresh?.length) throw mErr || new Error("Lista modelli vuota");
      const used = new Set<string>();
      for (const m of fresh) for (const k of [...POLA_SLOTS.map(x => x.slot), ...VIDEO_SLOTS.map(x => x.slot), "foto_profilo"]) {
        const u = m[k];
        if (u && u.includes("/object/public/polas/")) used.add(decodeURIComponent(u.split("/object/public/polas/")[1]));
      }
      const files = await listBucket();
      const orphans = files.filter(f => !used.has(f.path));
      const mb = orphans.reduce((s, f) => s + f.size, 0) / 1e6;
      log(`${orphans.length} file non usati · ${mb.toFixed(0)} MB`);
      for (let i = 0; i < orphans.length; i += 100) {
        const { error } = await supabase.storage.from("polas").remove(orphans.slice(i, i + 100).map(f => f.path));
        if (error) throw error;
      }
      log(`Fatto: ${orphans.length} file eliminati, ${mb.toFixed(0)} MB liberati.`);
    } catch (e: any) { log("Errore: " + (e.message || e)); }
    setOptRunning(false);
  };
  // Import in blocco: file chiamati <idModello>__<slot>.<ext> (es. m14__pola_primo_piano.jpg)
  const importaFiles = async (fileList: FileList | null) => {
    if (!fileList || optRunning) return;
    setOptRunning(true);
    const log = (t: string) => setOptLog(prev => [...prev, t]);
    setOptLog([]);
    const validSlots = [...POLA_SLOTS.map(x => x.slot), ...VIDEO_SLOTS.map(x => x.slot)];
    const files = Array.from(fileList).filter(f => f.name.includes("__"));
    log(`${files.length} file da importare`);
    let ok = 0, skip = 0, err = 0;
    const current: any = {};
    for (const m of modelle) current[m.id] = { ...m };
    for (const f of files) {
      const base = f.name.replace(/\.[^.]+$/, "");
      const [modId, slot] = base.split("__");
      const mod = current[modId];
      if (!mod || !validSlots.includes(slot)) { log(`⚠️ ${f.name}: nome non valido`); err++; continue; }
      if (mod[slot]) { skip++; continue; }
      try {
        const prepared = await prepareMedia(slot, f);
        if (!prepared) { err++; continue; }
        const folder = mod.user_id || `admin/${mod.id}`;
        const path = `${folder}/${slot}_${Date.now()}.${prepared.ext}`;
        const { error: upErr } = await supabase.storage.from("polas").upload(path, prepared.blob, { cacheControl: "3600", contentType: prepared.type });
        if (upErr) throw upErr;
        const url = supabase.storage.from("polas").getPublicUrl(path).data.publicUrl;
        const { error: dbErr } = await supabase.from("modelle").update({ [slot]: url }).eq("id", mod.id);
        if (dbErr) throw dbErr;
        mod[slot] = url; ok++;
        if (ok % 10 === 0) log(`${ok} caricati…`);
      } catch (e: any) { err++; log(`⚠️ ${f.name}: ${e.message || "errore"}`); }
    }
    setModelle(Object.values(current).sort((a: any, b: any) => a.nome.localeCompare(b.nome)));
    log(`Fatto: ${ok} caricati, ${skip} già presenti (non toccati)${err ? `, ${err} errori` : ""}.`);
    setOptRunning(false);
  };
  // Upload singola pola
  const uploadPola = async (slot: string, file: File) => {
    if (!myModella || !user) return;
    setPolaUploading(slot);
    try {
      const prepared = await prepareMedia(slot, file);
      if (!prepared) { setPolaUploading(""); return; }
      const path = `${user.id}/${slot}_${Date.now()}.${prepared.ext}`;
      const { error: upErr } = await supabase.storage.from("polas").upload(path, prepared.blob, { cacheControl: "3600", upsert: false, contentType: prepared.type });
      if (upErr) { showToast(upErr.message, true); setPolaUploading(""); return; }
      const { data: urlData } = supabase.storage.from("polas").getPublicUrl(path);
      const publicUrl = urlData.publicUrl;
      const { error: rpcErr } = await supabase.rpc("update_my_pola", { p_slot: slot, p_url: publicUrl });
      if (rpcErr) { showToast(rpcErr.message, true); setPolaUploading(""); return; }
      setMyModella((prev: any) => ({ ...(prev || {}), [slot]: publicUrl }));
      showToast("Foto caricata ✓");
    } catch (e: any) {
      showToast(e.message || "Errore upload", true);
    }
    setPolaUploading("");
  };
  const marcaPagato = async id => {
    const oggi = romeDate();
    const { error } = await supabase.from("jobs").update({ stato_pagamento: "pagato", data_pagamento_cliente: oggi }).eq("id", id);
    if (error) { showToast("Errore: " + error.message, true); return; }
    setJobs(prev => prev.map(j => j.id === id ? { ...j, stato_pagamento: "pagato", data_pagamento_cliente: oggi } : j));
    setSelectedJob(prev => prev?.id === id ? { ...prev, stato_pagamento: "pagato", data_pagamento_cliente: oggi } : prev);
    showToast("Pagamento registrato ✓ " + oggi);
    // Avvisa il model del job: la notifica non riporta importi
    const job = jobs.find(j => j.id === id);
    const cash = job?.metodo_pagamento === "cash";
    try {
      const r = await sendPushToJobModel(supabase, id, {
        title: cash ? "Pagamento effettuato" : "Bonifico effettuato",
        body: `Il compenso per ${job?.titolo || "il tuo job"} è stato pagato.`,
        url: "/?recensione=1",
      });
      if (r?.error) showToast("Pagato, ma notifica non inviata: " + r.error, true);
      else showToast(r?.sent > 0 ? "Pagamento registrato ✓ · model avvisato" : "Pagamento registrato ✓ · model senza notifiche attive");
    } catch {
      showToast("Pagato, ma notifica non inviata", true);
    }
  };
  const aggiungiCal = (job, tipo) => {
    apriCalendar(job, tipo);
  };
  // Modella helpers
  const saveModella = async () => {
    if (!formMod.nome) { showToast("Enter name", true); return; }
    const modData = { ...formMod };
    if (formMod.id && modelle.find(m => m.id === formMod.id)) {
      await supabase.from("modelle").update(modData).eq("id", formMod.id);
      setModelle((prev: any[]) => prev.map((m: any) => m.id === formMod.id ? modData : m));
    } else {
      const newId = `m${Date.now()}`;
      const newMod = { ...modData, id: newId };
      const { data: inserted } = await supabase.from("modelle").insert(newMod).select().single();
      setModelle((prev: any[]) => [...prev, inserted || newMod]);
    }
    showToast("Profile saved ✓"); setView("modelle");
  };
  // Contratto
  const copiaContratto = (job) => {
    const mod = modelle.find(m => m.nome === job.modella);
    if (!mod || !mod.cf) { showToast("Completa prima la scheda anagrafica del model", true); return; }
    const testo = generaContratto(job, mod);
    navigator.clipboard.writeText(testo).then(() => { setContrattoCopied(true); setTimeout(() => setContrattoCopied(false), 3000); showToast("Contratto copiato ✓"); });
  };
  const jobFiltrati = jobs
    .filter(j => filtroStato === "tutti" || j.stato_pagamento === filtroStato)
    .sort((a, b) => new Date(b.data_shooting) - new Date(a.data_shooting));
  const totDaIncassare = jobs.filter(j => j.stato_pagamento === "da pagare").reduce((s, j) => s + j.fatturato, 0);
  const totDaPagare    = jobs.filter(j => j.stato_pagamento === "da pagare").reduce((s, j) => s + calcNetto(j), 0);
  const totPagato      = jobs.filter(j => j.stato_pagamento === "pagato").reduce((s, j) => s + calcNetto(j), 0);
  const totGuadagnoPeacock = jobs.reduce((s, j) => s + calcGuadagnoPeacock(j), 0);
  const nomiModelle = modelle.map(m => m.nome);
  const archiveAndDownloadReceipt = async (job, model) => {
    if (receiptLock.current) return;
    receiptLock.current = true; setSavingReceipt(true); setReceiptError("");
    let saved = false;
    try {
      const html = generaRitenutaHTML(job, model, numRitenuta, descRitenuta, dataInizioRitenuta, dataFineRitenuta);
      const receipt = await saveReceipt(supabase, { html, job, model, number: numRitenuta, date: romeDate(new Date()) });
      saved = true;
      downloadSavedReceipt(receipt);
      showToast("Ritenuta salvata e PDF pronto");
    } catch (e) {
      setReceiptError(saved ? "Ritenuta salvata. Puoi scaricarla dall’Archivio ritenute." : (e.message || "Ritenuta non salvata. Riprova."));
    } finally { receiptLock.current = false; setSavingReceipt(false); }
  };
  // ── NAV ──────────────────────────────────────────────────────────────────
  const backView = () => {
    if (view === "dettaglio") return setView("lista");
    if (view === "nuovo_job") return setView("lista");
    if (view === "scheda_modella") return setView("modelle");
    if (view === "nuova_modella") return setView("modelle");
    if (view === "contratto") return setView("dettaglio");
    if (view === "ritenuta") return setView("dettaglio");
    if (view === "nuovo_casting") return setView("castings");
    if (view === "ottimizza") return setView("lista");
    if (view === "dettaglio_casting") return setView("castings");
    setView("lista");
  };
  const pageTitle = () => {
    if (view === "lista") return "";
    if (view === "dettaglio") return selectedJob?.titolo || "";
    if (view === "nuovo_job") return formJob.id && jobs.find(j => j.id === formJob.id) ? "Modifica Job" : "Nuovo Job";
    if (view === "calcolatrice") return "Calcolatrice";
    if (view === "modelle") return "Models";
    if (view === "scheda_modella") return selectedModella?.nome?.split(" ")[0] || "";
    if (view === "nuova_modella") return formMod.id && modelle.find(m => m.id === formMod.id) ? "Edit Profile" : "New Model";
    if (view === "contratto") return "Contratto";
    if (view === "ritenuta") return "Ritenuta d'acconto";
    if (view === "castings") return "Castings";
    if (view === "nuovo_casting") return formCasting.id ? "Modifica Casting" : "Nuovo Casting";
    if (view === "dettaglio_casting") return selectedCasting?.brand || "Casting";
    if (view === "report") return "Report";
    if (view === "agenda") return "Prossimi shooting";
    if (view === "password") return "Cambia password";
    if (view === "ottimizza") return "Ottimizza archivio";
    if (view === "nuovo_job_bulk") return "Nuovo job — più model";
    return "";
  };
  // ── IMPOSTA PASSWORD (dopo invito o reset) ─────────────────────────────
  if (needsPassword) return (
    <div style={{ fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif", fontSize: "17px", background: "#F5F5F5", minHeight: "100vh", maxWidth: 430, margin: "0 auto", display: "flex", flexDirection: "column", justifyContent: "center", padding: "40px 24px" }}>
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <img src={LOGO} alt="Peacock" style={{ height: 56, objectFit: "contain" }} />
      </div>
      <div style={{ background: "#FFFFFF", borderRadius: 20, padding: "28px 24px", border: "0.5px solid #EBEBEB" }}>
        <div style={{ fontSize: 17, fontWeight: 700, color: "#767676", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Benvenuto in Peacock</div>
        <div style={{ fontSize: 15, color: "#9C948A", marginBottom: 20, lineHeight: 1.5 }}>Imposta la tua password per accedere all'app.</div>
        {loginError && <div style={{ background: "#FEF2F2", border: "1px solid #FCA5A5", borderRadius: 10, padding: "10px 14px", marginBottom: 14, fontSize: 16, color: "#000000" }}>{loginError}</div>}
        <Field label="Nuova password" value={newPassword} onChange={setNewPassword} type="password" />
        <Field label="Conferma password" value={confirmPassword} onChange={setConfirmPassword} type="password" />
        <PrimaryBtn onClick={doSetPassword} disabled={loginLoading}>{loginLoading ? "Salvataggio..." : "Imposta password"}</PrimaryBtn>
      </div>
    </div>
  );
  // ── LOGIN ────────────────────────────────────────────────────────────────
  if (!user) return (
    <div style={{ fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif", fontSize: "17px", background: "#F5F5F5", minHeight: "100vh", maxWidth: 430, margin: "0 auto", display: "flex", flexDirection: "column", justifyContent: "center", padding: "40px 24px" }}>
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <img src={LOGO} alt="Peacock" style={{ height: 56, objectFit: "contain" }} />
      </div>
      <div style={{ background: "#FFFFFF", borderRadius: 20, padding: "28px 24px", border: "0.5px solid #EBEBEB" }}>
        <div style={{ fontSize: 17, fontWeight: 700, color: "#767676", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 20 }}>Accedi</div>
        {loginError && <div style={{ background: "#FEF2F2", border: "1px solid #FCA5A5", borderRadius: 10, padding: "10px 14px", marginBottom: 14, fontSize: 16, color: "#000000" }}>{loginError}</div>}
        <Field label="Email" value={loginEmail} onChange={v => setLoginEmail(v.trim().toLowerCase())} type="text" />
        <Field label="Password" value={loginPassword} onChange={setLoginPassword} type="password" />
        <PrimaryBtn onClick={doLogin} disabled={loginLoading}>{loginLoading ? "Accesso..." : "Entra"}</PrimaryBtn>
        <button onClick={doResetPassword} disabled={loginLoading} style={{ width: "100%", marginTop: 12, padding: "14px 0", borderRadius: 12, border: "1px solid #1C1714", background: "#FFFFFF", color: "#1C1714", fontSize: 16, fontWeight: 600, fontFamily: "inherit", cursor: "pointer" }}>Password dimenticata?</button>
      </div>
    </div>
  );
  // ── VISTA MODELLA ────────────────────────────────────────────────────────
  if (user && userRuolo === "model" && welcomeCompletedFor !== user.id) {
    if (splash) return <div style={{ minHeight: "100vh", background: "#090909" }} />;
    return <ModelWelcome userId={user.id} onComplete={() => setWelcomeCompletedFor(user.id)} />;
  }
  if ((userRuolo === "admin" && view === "archivio_ritenute") || (userRuolo === "model" && modelView === "archivio_ritenute")) {
    return <ReceiptArchive key={user.id} client={supabase} onBack={() => userRuolo === "model" ? setModelView("home") : setView("lista")} />;
  }
  if (user && userRuolo === "admin" && view === "opzioni") {
    return <Opzioni key={user.id} client={supabase} onBack={() => setView("lista")} />;
  }
  if (user && userRuolo === "admin" && view === "selezioni_pack") {
    return <PackSelections key={user.id} client={supabase} onBack={() => setView("lista")} />;
  }
  if (user && userRuolo === "model") {
    // Sub-view: profilo personale
    if (modelView === "profilo") {
      return (
        <div style={{ fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif", background: "#F5F5F5", minHeight: "100vh", maxWidth: 430, margin: "0 auto", display: "flex", flexDirection: "column" }}>
          {toast && (
            <div style={{ position: "fixed", top: 20, left: "50%", transform: "translateX(-50%)", background: toastErr ? "#DC2626" : "#1C1714", color: "#FFF", padding: "10px 20px", borderRadius: 100, fontSize: 16, fontWeight: 500, zIndex: 100, boxShadow: "0 4px 24px rgba(0,0,0,0.15)", whiteSpace: "nowrap" }}>
              {toast}
            </div>
          )}
          <div style={{ background: "#FFFFFF", borderBottom: "0.5px solid #EBEBEB", padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <img src="/p-logo.png" alt="P" style={{ height: 48, objectFit: "contain" }} />
            <button onClick={() => setModelView("home")} style={{ padding: "8px 16px", borderRadius: 100, border: "0.5px solid #EBEBEB", background: "transparent", color: "#767676", fontSize: 16, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>← Indietro</button>
          </div>
          <div style={{ padding: "20px 16px 40px", flex: 1, overflowY: "auto" }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#000", marginBottom: 4 }}>Il mio profilo</div>
            <div style={{ fontSize: 17, color: "#767676", marginBottom: 20 }}>Aggiorna i tuoi dati personali</div>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#767676", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12 }}>Contatti</div>
            <Field label="Telefono" value={formMyProfile.telefono || ""} onChange={v => setFormMyProfile((f: any) => ({ ...f, telefono: v }))} placeholder="+39..." />
            <Field label="Email" value={formMyProfile.email || ""} onChange={v => setFormMyProfile((f: any) => ({ ...f, email: v }))} />
            <Field label="Link sito / portfolio" value={formMyProfile.link_sito || ""} onChange={v => setFormMyProfile((f: any) => ({ ...f, link_sito: v }))} placeholder="https://..." />
            <div style={{ height: 8 }} />
            <div style={{ fontSize: 10, fontWeight: 700, color: "#767676", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12 }}>Dati personali</div>
            <Field label="Data di nascita" value={formMyProfile.data_nascita || ""} onChange={v => setFormMyProfile((f: any) => ({ ...f, data_nascita: v }))} placeholder="gg/mm/aaaa" />
            <Field label="Codice Fiscale" value={formMyProfile.cf || ""} onChange={v => setFormMyProfile((f: any) => ({ ...f, cf: v.toUpperCase() }))} />
            <Field label="Indirizzo" value={formMyProfile.indirizzo || ""} onChange={v => setFormMyProfile((f: any) => ({ ...f, indirizzo: v }))} placeholder="Via..." />
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 10 }}>
              <Field label="Città" value={formMyProfile.citta || ""} onChange={v => setFormMyProfile((f: any) => ({ ...f, citta: v }))} placeholder="Bari" />
              <Field label="CAP" value={formMyProfile.cap || ""} onChange={v => setFormMyProfile((f: any) => ({ ...f, cap: v }))} placeholder="70121" />
            </div>
            <div style={{ height: 8 }} />
            <div style={{ fontSize: 10, fontWeight: 700, color: "#767676", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12 }}>Coordinate bancarie</div>
            <Field label="IBAN" value={formMyProfile.iban || ""} onChange={v => setFormMyProfile((f: any) => ({ ...f, iban: v.toUpperCase() }))} placeholder="IT..." />
            <div style={{ height: 8 }} />
            <div style={{ fontSize: 10, fontWeight: 700, color: "#767676", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12 }}>Polas</div>
            <div style={{ fontSize: 14, color: "#9C948A", marginBottom: 14, lineHeight: 1.4 }}>Carica 6 foto su muro chiaro e luce naturale: senza trucco, capelli raccolti, top aderente e jeans, niente filtri. Se hai tatuaggi, usa i box "Tatuaggio" (fino a 3): una foto per ciascuno (polso, spalla, gamba...). Se non ne hai, lasciali vuoti.</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
              {POLA_SLOTS.map(({ slot, label }) => {
                const url = myModella?.[slot];
                const isLoading = polaUploading === slot;
                return (
                  <div key={slot} style={{ position: "relative" }}>
                    <label style={{ display: "block", cursor: isLoading ? "wait" : "pointer" }}>
                      <input type="file" accept="image/*" style={{ display: "none" }} disabled={isLoading}
                        onChange={e => { const f = e.target.files?.[0]; if (f) uploadPola(slot, f); e.target.value = ""; }} />
                      <div style={{ width: "100%", aspectRatio: "3/4", borderRadius: 14, overflow: "hidden", background: "#EBEBEB", border: "0.5px solid #EBEBEB", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                        {url ? (
                          <img src={url} alt={label} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                        ) : (
                          <div style={{ textAlign: "center", color: "#9C948A" }}>
                            <div style={{ fontSize: 28, marginBottom: 4 }}>{isLoading ? "⏳" : "📷"}</div>
                            <div style={{ fontSize: 11 }}>{isLoading ? "Caricamento..." : "Tappa per caricare"}</div>
                          </div>
                        )}
                        {isLoading && url && (
                          <div style={{ position: "absolute", inset: 0, background: "rgba(255,255,255,0.7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>⏳</div>
                        )}
                      </div>
                    </label>
                    <div style={{ fontSize: 11, fontWeight: 600, color: "#767676", textAlign: "center", marginTop: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</div>
                  </div>
                );
              })}
            </div>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#767676", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12 }}>Video di presentazione</div>
            <div style={{ fontSize: 14, color: "#9C948A", marginBottom: 14, lineHeight: 1.4 }}>Verticale, luce naturale, muro neutro, max {MAX_VIDEO_MB} MB. Presentazione: 15–20 sec, guarda in camera e di' nome, età, altezza e città. Camminata: avanti e indietro verso la camera. Libero: quello che ti rappresenta.</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 20 }}>
              {VIDEO_SLOTS.map(({ slot, label }) => {
                const url = myModella?.[slot];
                const isLoading = polaUploading === slot;
                return (
                  <div key={slot}>
                    <label style={{ display: "block", cursor: isLoading ? "wait" : "pointer" }}>
                      <input type="file" accept="video/*" style={{ display: "none" }} disabled={isLoading}
                        onChange={e => { const f = e.target.files?.[0]; if (f) uploadPola(slot, f); e.target.value = ""; }} />
                      <div style={{ width: "100%", aspectRatio: "9/16", borderRadius: 14, overflow: "hidden", background: url ? "#000" : "#EBEBEB", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        {url ? (
                          <video src={url + "#t=0.1"} muted playsInline preload="metadata" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                        ) : (
                          <div style={{ textAlign: "center", color: "#9C948A" }}>
                            <div style={{ fontSize: 24, marginBottom: 4 }}>{isLoading ? "⏳" : "🎬"}</div>
                            <div style={{ fontSize: 11 }}>{isLoading ? "Ottimizzazione…" : "Tappa"}</div>
                          </div>
                        )}
                      </div>
                    </label>
                    <div style={{ fontSize: 11, fontWeight: 600, color: "#767676", textAlign: "center", marginTop: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}{url ? " ✓" : ""}</div>
                  </div>
                );
              })}
            </div>
            <PrimaryBtn onClick={saveMyProfile}>Salva</PrimaryBtn>
            <div style={{ marginTop: 14, fontSize: 14, color: "#9C948A", textAlign: "center", lineHeight: 1.5 }}>
              Per modificare nome, contratto o altri dati<br />contatta l'agenzia.
            </div>
            <div style={{ height: 28 }} />
            <ChangePasswordSection showToast={showToast} />
          </div>
        </div>
      );
    }
    const myJobs = jobs.filter(j => j.modella === myModella?.nome).sort((a, b) => new Date(b.data_shooting).getTime() - new Date(a.data_shooting).getTime());
    const income = annualIncome(myJobs, myModella?.nome, incomeToday);
    const totNetto = myJobs.reduce((s, j) => s + calcNetto(j), 0);
    const totPagato = myJobs.filter(j => j.stato_pagamento === "pagato").reduce((s, j) => s + calcNetto(j), 0);
    // Sub-view: dettaglio job del model
    if (modelView === "job_dettaglio" && modelSelectedJob) {
      const job = jobs.find(j => j.id === modelSelectedJob.id) || modelSelectedJob;
      return (
        <div style={{ fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif", background: "#F5F5F5", minHeight: "100vh", maxWidth: 430, margin: "0 auto", display: "flex", flexDirection: "column" }}>
          {toast && (
            <div style={{ position: "fixed", top: 20, left: "50%", transform: "translateX(-50%)", background: toastErr ? "#DC2626" : "#1C1714", color: "#FFF", padding: "10px 20px", borderRadius: 100, fontSize: 16, fontWeight: 500, zIndex: 100, boxShadow: "0 4px 24px rgba(0,0,0,0.15)", whiteSpace: "nowrap" }}>
              {toast}
            </div>
          )}
          <div style={{ background: "#FFFFFF", borderBottom: "0.5px solid #EBEBEB", padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <img src="/p-logo.png" alt="P" style={{ height: 48, objectFit: "contain" }} />
            <button onClick={() => setModelView("home")} style={{ padding: "8px 16px", borderRadius: 100, border: "0.5px solid #EBEBEB", background: "transparent", color: "#767676", fontSize: 16, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>← Indietro</button>
          </div>
          <div style={{ padding: "20px 16px 40px", flex: 1, overflowY: "auto" }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#000", marginBottom: 16 }}>{job.titolo}</div>
            <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
              <Badge label={job.stato_job} color={JOB_COLOR[job.stato_job]} bg={JOB_BG[job.stato_job]} />
              <Badge label={job.stato_pagamento} color={PAG_COLOR[job.stato_pagamento]} bg={PAG_BG[job.stato_pagamento]} />
            </div>
            <PaddedSection title="Dettagli">
              <InfoRow label="Cliente" val={job.cliente} />
              <Divider />
              <InfoRow label="Data shooting" val={fmtDate(job.data_shooting)} />
              <Divider />
              <InfoRow label="Luogo" val={job.luogo} />
            </PaddedSection>
            <PaddedSection title="Compenso">
              {job.rimborso > 0 && (
                <>
                  <CalcRow label="Rimborso spese" val={fmt(job.rimborso)} />
                  <div style={{ height: 8 }} />
                </>
              )}
              <div style={{ background: "#F5F5F5", borderRadius: 12, padding: "12px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 17, fontWeight: 600, color: "#000000" }}>Netto</span>
                <span style={{ fontSize: 22, fontWeight: 800, color: "#000000", letterSpacing: "-0.03em" }}>{fmt(calcDaPagareModel(job))}</span>
              </div>
              {job.stato_pagamento === "pagato" && (
                <div style={{ marginTop: 10, padding: "13px", background: "#F0FDF4", border: "1.5px solid #16A34A33", borderRadius: 14, color: "#767676", fontSize: 17, fontWeight: 600, textAlign: "center" }}>
                  ✓ Pagamento completato · {fmtDate(job.data_pagamento_cliente)}
                </div>
              )}
            </PaddedSection>
            {myModella && (
              <Section title="Ritenuta d'acconto">
                <div style={{ padding: "14px 16px" }}>
                  <div style={{ fontSize: 16, color: "#767676", lineHeight: 1.5, marginBottom: 14 }}>
                    Genera la ritenuta d'acconto per questo job con i tuoi dati precompilati.
                  </div>
                  <button onClick={() => { setNumRitenuta(""); setDescRitenuta("Model"); setDataInizioRitenuta(fmtDate(job.data_shooting)); setDataFineRitenuta(job.data_fine_shooting ? fmtDate(job.data_fine_shooting) : ""); setModelView("ritenuta_model"); }}
                    style={{ width: "100%", padding: "13px", background: "#000000", border: "none", borderRadius: 14, color: "#FFF", fontSize: 17, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                    🧾 Genera ritenuta
                  </button>
                </div>
              </Section>
            )}
          </div>
        </div>
      );
    }
    // Sub-view: ritenuta model
    if (modelView === "ritenuta_model" && modelSelectedJob && myModella) {
      const job = jobs.find(j => j.id === modelSelectedJob.id) || modelSelectedJob;
      const testo = generaRitenuta(job, myModella, numRitenuta, descRitenuta, dataInizioRitenuta, dataFineRitenuta);
      const stampaPDFModel = () => archiveAndDownloadReceipt(job, myModella);
      return (
        <div style={{ fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif", background: "#F5F5F5", minHeight: "100vh", maxWidth: 430, margin: "0 auto", display: "flex", flexDirection: "column" }}>
          {toast && (
            <div style={{ position: "fixed", top: 20, left: "50%", transform: "translateX(-50%)", background: toastErr ? "#DC2626" : "#1C1714", color: "#FFF", padding: "10px 20px", borderRadius: 100, fontSize: 16, fontWeight: 500, zIndex: 100, boxShadow: "0 4px 24px rgba(0,0,0,0.15)", whiteSpace: "nowrap" }}>
              {toast}
            </div>
          )}
          <div style={{ background: "#FFFFFF", borderBottom: "0.5px solid #EBEBEB", padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <img src="/p-logo.png" alt="P" style={{ height: 48, objectFit: "contain" }} />
            <button onClick={() => setModelView("job_dettaglio")} style={{ padding: "8px 16px", borderRadius: 100, border: "0.5px solid #EBEBEB", background: "transparent", color: "#767676", fontSize: 16, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>← Indietro</button>
          </div>
          <div style={{ padding: "16px", flex: 1, overflowY: "auto" }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#000", marginBottom: 16 }}>Ritenuta d'acconto</div>
            <div style={{ background: "#FFFFFF", borderRadius: 14, padding: "16px", marginBottom: 16, border: "1px solid #EAE4DC" }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: "#767676", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14 }}>Compila</div>
              <Field label="N° ritenuta" value={numRitenuta} onChange={setNumRitenuta} type="text" />
              <Field label="Descrizione prestazione" value={descRitenuta} onChange={setDescRitenuta} placeholder="Model" />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <Field label="Data inizio" value={dataInizioRitenuta} onChange={setDataInizioRitenuta} placeholder="gg/mm/aaaa" />
                <Field label="Data fine" value={dataFineRitenuta} onChange={setDataFineRitenuta} placeholder="gg/mm/aaaa" />
              </div>
            </div>
            <div style={{ background: "#FFFFFF", borderRadius: 16, border: "0.5px solid #EBEBEB", padding: "20px 18px", fontSize: 15, color: "#000000", lineHeight: 1.8, whiteSpace: "pre-wrap", fontFamily: "Georgia, serif", boxShadow: "0 1px 4px rgba(0,0,0,0.04)", marginBottom: 16 }}>
              {testo}
            </div>
            {receiptError && <p role="alert" style={{ color: "#b91c1c" }}>{receiptError}</p>}
<GhostBtn onClick={() => setModelView("archivio_ritenute")}>Archivio ritenute</GhostBtn>
<button disabled={savingReceipt} onClick={stampaPDFModel}
              style={{ width: "100%", padding: "15px", background: "#1C1714", border: "none", borderRadius: 16, color: "#FFF", fontSize: 16, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", marginBottom: 8 }}>
              {savingReceipt ? "Salvataggio…" : "📄 Scarica PDF"}
            </button>
            <button onClick={() => {
              navigator.clipboard.writeText(testo).then(() => { showToast("Ritenuta copiata ✓"); });
            }}
              style={{ width: "100%", padding: "13px", background: "transparent", border: "0.5px solid #EBEBEB", borderRadius: 16, color: "#767676", fontSize: 16, cursor: "pointer", fontFamily: "inherit" }}>
              📋 Copia testo
            </button>
          </div>
        </div>
      );
    }
    return (
      <div style={{ fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif", background: "#F5F5F5", minHeight: "100vh", maxWidth: 430, margin: "0 auto", display: "flex", flexDirection: "column" }}>
        <ReviewPrompt userId={user.id} />
        <div style={{ background: "#FFFFFF", borderBottom: "0.5px solid #EBEBEB", padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <img src="/p-logo.png" alt="P" style={{ height: 48, objectFit: "contain" }} />
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <button onClick={() => { setFormMyProfile(myModella || {}); setModelView("profilo"); }}
              style={{ padding: "8px 14px", borderRadius: 100, border: "0.5px solid #EBEBEB", background: "transparent", color: "#767676", fontSize: 17, cursor: "pointer", fontFamily: "inherit" }}>
              Profilo
            </button>
            <button onClick={doLogout} style={{ padding: "8px 14px", borderRadius: 100, border: "0.5px solid #EBEBEB", background: "transparent", color: "#767676", fontSize: 17, cursor: "pointer", fontFamily: "inherit" }}>Esci</button>
          </div>
        </div>
        <div style={{ padding: "20px 16px 0" }}>
          {pushState === "off" && (
            <div style={{ background: "#FFFFFF", borderRadius: 14, padding: "14px 16px", border: "0.5px solid #EBEBEB", marginBottom: 16, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
              <div style={{ fontSize: 15, color: "#000", lineHeight: 1.3 }}>Ricevi una notifica quando esce un nuovo casting</div>
              <button onClick={attivaNotifiche} style={{ padding: "8px 14px", borderRadius: 100, border: "none", background: "#000", color: "#FFF", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap" }}>Attiva</button>
            </div>
          )}
          {pushState === "unsupported" && isIOS() && !isStandalone() && (
            <div style={{ background: "#FFFFFF", borderRadius: 14, padding: "14px 16px", border: "0.5px solid #EBEBEB", marginBottom: 16, fontSize: 14, color: "#767676", lineHeight: 1.4 }}>
              Per ricevere le notifiche dei casting: tocca <b>Condividi</b> → <b>Aggiungi alla schermata Home</b>, poi apri Peacock da lì.
            </div>
          )}
          <div style={{ fontSize: 22, fontWeight: 700, color: "#000", marginBottom: 4 }}>{myModella?.nome || "Ciao"}</div>
          <div style={{ fontSize: 17, color: "#767676", marginBottom: 20 }}>Your jobs</div>
          <GhostBtn onClick={() => setModelView("archivio_ritenute")}>Archivio ritenute</GhostBtn>
          <div role={income.reached ? "alert" : "status"} style={{ background: income.reached ? "#FFFBEB" : "#FFFFFF", border: `1px solid ${income.reached ? "#F59E0B" : "#EBEBEB"}`, borderRadius: 14, padding: "16px", marginBottom: 20 }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#000" }}>{income.reached ? "Hai raggiunto 4.000 € lordi nell’anno" : `Compensi lordi incassati · ${income.year}`}</div>
            <div style={{ fontSize: 24, fontWeight: 800, marginTop: 8, color: "#000" }}>{fmt(income.grossCents / 100)}</div>
            <div style={{ fontSize: 14, lineHeight: 1.5, color: "#595959", marginTop: 8 }}>
              Compensi con ritenuta d’acconto registrati in Peacock, incassati dal 1° gennaio al 31 dicembre {income.year}. Rimborsi spese esclusi.
              {income.reached && <p style={{ margin: "8px 0 0", fontWeight: 600 }}>Hai raggiunto la soglia di avviso: contatta Peacock per verificare la tua situazione prima dei prossimi pagamenti.</p>}
              {income.missingPaymentDates > 0 && <p style={{ margin: "8px 0 0" }}>Alcuni pagamenti non hanno una data valida e non sono inclusi nel totale. Contatta Peacock per completarli.</p>}
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
            <div style={{ background: "#FFFFFF", borderRadius: 12, padding: "14px", border: "0.5px solid #EBEBEB" }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: "#000" }}>{fmt(totNetto)}</div>
              <div style={{ fontSize: 10, color: "#767676", marginTop: 2, letterSpacing: "0.06em" }}>TOTALE NETTO</div>
            </div>
            <div style={{ background: "#FFFFFF", borderRadius: 12, padding: "14px", border: "0.5px solid #EBEBEB" }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: "#000" }}>{fmt(totPagato)}</div>
              <div style={{ fontSize: 10, color: "#767676", marginTop: 2, letterSpacing: "0.06em" }}>PAGATO</div>
            </div>
          </div>
        </div>
        <div style={{ flex: 1, padding: "0 16px 30px", display: "flex", flexDirection: "column", gap: 10 }}>
          {myJobs.length === 0 ? (
            <div style={{ background: "#FFFFFF", borderRadius: 16, padding: "24px", textAlign: "center", border: "0.5px solid #EBEBEB" }}>
              <div style={{ fontSize: 17, color: "#767676" }}>No jobs yet</div>
            </div>
          ) : myJobs.map(j => (
            <div key={j.id} onClick={() => { setModelSelectedJob(j); setModelView("job_dettaglio"); }}
              style={{ background: "#FFFFFF", borderRadius: 16, padding: "16px", border: "0.5px solid #EBEBEB", cursor: "pointer" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                <div style={{ fontSize: 17, fontWeight: 600, color: "#000" }}>{j.titolo}</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: "#000" }}>{fmt(calcNetto(j))}</div>
              </div>
              <div style={{ fontSize: 16, color: "#767676", marginBottom: 8 }}>{j.cliente} · {fmtDate(j.data_shooting)}</div>
              <span style={{ fontSize: 10, fontWeight: 600, padding: "3px 10px", borderRadius: 100, border: "0.5px solid #EBEBEB", color: j.stato_pagamento === "pagato" ? "#16A34A" : "#767676", background: j.stato_pagamento === "pagato" ? "#F0FDF4" : "#F5F5F5", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                {j.stato_pagamento}
              </span>
            </div>
          ))}
          {castings.length > 0 && (
            <div style={{ marginTop: 10 }}>
              <div style={{ fontSize: 17, fontWeight: 700, color: "#767676", letterSpacing: "0.1em", textTransform: "uppercase", margin: "6px 4px 10px" }}>Casting aperti</div>
              {castings.map(c => {
                const giaCandidata = candidature.some(cand => cand.casting_id === c.id && cand.modella_id === myModella?.id);
                return (
                  <div key={c.id} style={{ background: "#FFFFFF", borderRadius: 16, padding: "16px", border: "0.5px solid #EBEBEB", marginBottom: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                      <div style={{ fontSize: 17, fontWeight: 600, color: "#000" }}>{c.brand}</div>
                      <span style={{ fontSize: 10, fontWeight: 600, padding: "3px 10px", borderRadius: 100, border: "0.5px solid #EBEBEB", color: "#767676", background: "#F5F5F5", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                        {c.genere}
                      </span>
                    </div>
                    <div style={{ fontSize: 16, color: "#767676", marginBottom: 4 }}>{c.tipologia}{castingDays(c).length ? " · " + fmtCastingDays(c) : ""}</div>
                    {c.caratteristiche && <div style={{ fontSize: 15, color: "#767676", marginBottom: 10, lineHeight: 1.4, whiteSpace: "pre-wrap" }}>{c.caratteristiche}</div>}
                    {giaCandidata ? (
                      <button onClick={() => scandidati(c.id)} style={{ width: "100%", padding: "10px", borderRadius: 100, border: "0.5px solid #16A34A", background: "#F0FDF4", color: "#16A34A", fontSize: 16, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                        ✓ Candidato — annulla
                      </button>
                    ) : (
                      <button onClick={() => candidati(c.id)} disabled={castingSubmissionId === c.id} style={{ width: "100%", padding: "10px", borderRadius: 100, border: "none", background: castingSubmissionId === c.id ? "#767676" : "#000000", color: "#FFFFFF", fontSize: 16, fontWeight: 600, cursor: castingSubmissionId === c.id ? "wait" : "pointer", fontFamily: "inherit" }}>
                        {castingSubmissionId === c.id ? "Invio…" : "Candidati"}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }
  if (splash) return (
    <div style={{ background: "#FFFFFF", minHeight: "100vh", maxWidth: 430, margin: "0 auto" }} />
  );
  return (
    <div style={{ fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif", fontSize: "17px", background: "#F5F5F5", minHeight: "100vh", maxWidth: 1100, margin: "0 auto", display: "flex", flexDirection: "column" }}>
      {/* TOAST */}
      {toast && (
        <div style={{ position: "fixed", top: 20, left: "50%", transform: "translateX(-50%)", background: toastErr ? "#DC2626" : "#1C1714", color: "#FFF", padding: "10px 20px", borderRadius: 100, fontSize: 16, fontWeight: 500, zIndex: 100, boxShadow: "0 4px 24px rgba(0,0,0,0.15)", whiteSpace: "nowrap" }}>
          {toast}
        </div>
      )}
      {/* HEADER */}
      <div style={{ background: "#FFFFFF", borderBottom: "0.5px solid #EBEBEB", position: "sticky", top: 0, zIndex: 20, boxShadow: "0 1px 8px rgba(0,0,0,0.04)" }}>
        <div style={{ padding: "20px 20px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <img src="/p-logo.png" alt="P" style={{ height: 110, objectFit: "contain" }} />
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            {view !== "lista" && view !== "modelle" && view !== "calcolatrice" && view !== "castings" && view !== "report" && view !== "agenda" && view !== "nuovo_job_bulk" && (
              <button onClick={backView} style={{ padding: "8px 16px", borderRadius: 100, border: "0.5px solid #EBEBEB", background: "transparent", color: "#767676", fontSize: 16, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>← Indietro</button>
            )}
            {view === "nuovo_job_bulk" && (
              <button onClick={() => setView("lista")} style={{ padding: "8px 16px", borderRadius: 100, border: "0.5px solid #EBEBEB", background: "transparent", color: "#767676", fontSize: 16, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>← Jobs</button>
            )}
            {view === "report" && (
              <button onClick={() => setView("lista")} style={{ padding: "8px 16px", borderRadius: 100, border: "0.5px solid #EBEBEB", background: "transparent", color: "#767676", fontSize: 16, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>← Jobs</button>
            )}
            {view === "agenda" && (
              <button onClick={() => setView("lista")} style={{ padding: "8px 16px", borderRadius: 100, border: "0.5px solid #EBEBEB", background: "transparent", color: "#767676", fontSize: 16, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>← Jobs</button>
            )}
            {view === "castings" && (
              <>
                <button onClick={() => setView("lista")} style={{ padding: "8px 16px", borderRadius: 100, border: "0.5px solid #EBEBEB", background: "transparent", color: "#767676", fontSize: 16, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>← Jobs</button>
                <button onClick={() => { setFormCasting({ ...emptyCasting, id: null }); setView("nuovo_casting"); }}
                  style={{ padding: "8px 18px", borderRadius: 100, border: "none", background: "#000000", color: "#FFFFFF", fontSize: 16, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                  + Casting
                </button>
              </>
            )}
            {view === "lista" && (
              <>
                {userRuolo === "admin" && (
                  <button onClick={() => { setFormJob({ ...emptyJob, id: Date.now() }); setView("nuovo_job"); }}
                    style={{ padding: "8px 18px", borderRadius: 100, border: "none", background: "#000000", color: "#FFFFFF", fontSize: 16, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                    + Job
                  </button>
                )}
                <button onClick={doLogout}
                  style={{ padding: "8px 14px", borderRadius: 100, border: "0.5px solid #EBEBEB", background: "transparent", color: "#767676", fontSize: 17, cursor: "pointer", fontFamily: "inherit" }}>
                  Esci
                </button>
                <button onClick={() => setView("modelle")}
                  style={{ width: 36, height: 36, borderRadius: 100, border: "0.5px solid #EBEBEB", background: "transparent", color: "#767676", fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  👤
                </button>
                {userRuolo === "admin" && (
                  <div style={{ position: "relative", flexShrink: 0 }}>
                    <button onClick={() => setMenuOpen(o => !o)}
                      style={{ width: 36, height: 36, borderRadius: 100, border: "0.5px solid #EBEBEB", background: menuOpen ? "#1C1714" : "transparent", color: menuOpen ? "#FFF" : "#767676", fontSize: 20, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", lineHeight: 1, fontFamily: "inherit" }}>
                      ⋯
                    </button>
                    {menuOpen && (
                      <>
                        <div onClick={() => setMenuOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 50 }} />
                        <div style={{ position: "absolute", top: 44, right: 0, background: "#FFF", border: "0.5px solid #EBEBEB", borderRadius: 14, boxShadow: "0 8px 30px rgba(0,0,0,0.12)", minWidth: 220, zIndex: 51, overflow: "hidden" }}>
                          {[
                            { icon: "+", label: "Crea job multipli", click: () => { setBulkCommon({ titolo: "", cliente: "", luogo: "", contatto_referente: "", note: "", fatturato_totale: 0 }); setBulkRows([]); setView("nuovo_job_bulk"); } },
                            { icon: "📋", label: "Casting", click: () => setView("castings") },
                            { icon: "✅", label: "Selezioni pack", click: () => setView("selezioni_pack") },
                            { icon: "📌", label: "Opzioni", click: () => setView("opzioni") },
                            { icon: "🧾", label: "Archivio ritenute", click: () => setView("archivio_ritenute") },
                            { icon: "📊", label: "Report", click: () => setView("report") },
                            { icon: "📅", label: "Prossimi shooting", click: () => setView("agenda") },
                            { icon: "🗜️", label: "Ottimizza archivio", click: () => setView("ottimizza") },
                            { icon: "🔒", label: "Cambia password", click: () => setView("password") },
                          ].map((m, i) => (
                            <button key={i} onClick={() => { m.click(); setMenuOpen(false); }}
                              style={{ width: "100%", padding: "12px 16px", border: "none", borderTop: i > 0 ? "0.5px solid #F0EAE0" : "none", background: "transparent", display: "flex", alignItems: "center", gap: 12, cursor: "pointer", fontSize: 15, color: "#000", fontFamily: "inherit", textAlign: "left" }}>
                              <span style={{ fontSize: 17, width: 20, textAlign: "center" }}>{m.icon}</span>
                              {m.label}
                            </button>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                )}
              </>
            )}
            {view === "modelle" && (
              <>
                <button onClick={() => setView("lista")} style={{ padding: "8px 16px", borderRadius: 100, border: "0.5px solid #EBEBEB", background: "transparent", color: "#767676", fontSize: 16, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>← Jobs</button>
                {userRuolo === "admin" && (
                  <button onClick={() => { setSelectMode(m => !m); setSelectedIds([]); }}
                    style={{ padding: "8px 16px", borderRadius: 100, border: "0.5px solid #EBEBEB", background: selectMode ? "#1C1714" : "transparent", color: selectMode ? "#FFF" : "#767676", fontSize: 16, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>
                    {selectMode ? "Annulla" : "Seleziona"}
                  </button>
                )}
                <button onClick={() => { setFormMod({ ...emptyModella, id: null }); setView("nuova_modella"); }}
                  style={{ padding: "8px 18px", borderRadius: 100, border: "none", background: "#000000", color: "#FFFFFF", fontSize: 16, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                  + Model
                </button>
              </>
            )}
            {view === "calcolatrice" && null}
          </div>
        </div>
        {pageTitle() && (
          <div style={{ padding: "0 20px 14px" }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#000000", letterSpacing: "-0.02em" }}>{pageTitle()}</div>
          </div>
        )}
      </div>
      {/* CONTENT */}
      <div style={{ flex: 1, overflowY: "auto", paddingBottom: 30 }}>
        {view === "ottimizza" && userRuolo === "admin" && (
          <div style={{ maxWidth: 520, margin: "20px auto", padding: "0 16px" }}>
            <div style={{ background: "#FFF", border: "0.5px solid #EBEBEB", borderRadius: 20, padding: "20px" }}>
              <div style={{ fontSize: 16, color: "#000", lineHeight: 1.5, marginBottom: 6 }}>1. Scarica sul computer uno zip di backup con <b>tutti</b> i file originali (più parti da ~250 MB).</div>
              <div style={{ fontSize: 16, color: "#000", lineHeight: 1.5, marginBottom: 6 }}>2. Ricomprime le polas in uso sopra i 700 KB (lato lungo 2000 px, JPEG): stessa resa, peso ~10 volte inferiore.</div>
              <div style={{ fontSize: 14, color: "#9C948A", lineHeight: 1.5, marginBottom: 14 }}>Tieni la pagina aperta fino al messaggio “Fatto”. Se Chrome chiede di consentire più download, accetta.</div>
              <PrimaryBtn onClick={ottimizzaArchivio} disabled={optRunning}>{optRunning ? "In corso…" : "Avvia backup + compressione"}</PrimaryBtn>
              <label style={{ display: "block", width: "100%", marginTop: 8, padding: "12px", border: "0.5px solid #EBEBEB", borderRadius: 14, color: "#767676", fontSize: 17, cursor: optRunning ? "wait" : "pointer", textAlign: "center", boxSizing: "border-box" }}>
                <input id="import-files" type="file" multiple accept="image/*,video/*" style={{ display: "none" }} disabled={optRunning}
                  onChange={e => { importaFiles(e.target.files); e.target.value = ""; }} />
                Importa polas/video (file preparati)
              </label>
              <GhostBtn onClick={() => { if (window.confirm("Eliminare definitivamente i file che nessuna scheda usa più? Fallo solo dopo aver scaricato il backup.")) pulisciArchivio(); }}>Elimina file non usati</GhostBtn>
              {optLog.length > 0 && (
                <div style={{ marginTop: 14, background: "#F5F5F5", borderRadius: 12, padding: "12px 14px", fontSize: 14, color: "#1C1714", lineHeight: 1.6, maxHeight: 320, overflowY: "auto", fontFamily: "ui-monospace, Menlo, monospace" }}>
                  {optLog.map((l, i) => <div key={i}>{l}</div>)}
                </div>
              )}
            </div>
          </div>
        )}
        {view === "password" && userRuolo === "admin" && (
          <div style={{ maxWidth: 430, margin: "24px auto", padding: "0 16px" }}>
            <ChangePasswordSection showToast={showToast} />
          </div>
        )}
        {/* ── LISTA ── */}
        {view === "lista" && (
          <div>
            {/* Stats */}
            <div style={{ background: "#FFFFFF", borderBottom: "0.5px solid #EBEBEB", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))" }}>
              {[
                { label: "Da incassare",  val: fmt(totDaIncassare),     color: "#000000" },
                { label: "Da pagare",     val: fmt(totDaPagare),        color: "#C4A882" },
                { label: "Mio guadagno",  val: fmt(totGuadagnoPeacock), color: "#16A34A" },
                { label: "Pagato YTD",    val: fmt(totPagato),          color: "#767676" },
              ].map((s, i) => (
                <div key={i} style={{ padding: "18px 12px", textAlign: "center", borderRight: "1px solid #F0EAE0", borderBottom: "1px solid #F0EAE0" }}>
                  <div style={{ fontSize: 19, fontWeight: 800, color: s.color, letterSpacing: "-0.02em" }}>{s.val}</div>
                  <div style={{ fontSize: 10, color: "#767676", marginTop: 4, textTransform: "uppercase", letterSpacing: "0.08em" }}>{s.label}</div>
                </div>
              ))}
            </div>
            {/* Filtri */}
            <div style={{ padding: "12px 16px", display: "flex", gap: 6, overflowX: "auto", background: "#FFFFFF", borderBottom: "0.5px solid #EBEBEB" }}>
              {["tutti", "da pagare", "pagato", "in attesa"].map(f => (
                <Chip key={f} active={filtroStato === f} onClick={() => setFiltroStato(f)}>{f}</Chip>
              ))}
            </div>
            {/* Lista job */}
            <div style={{ padding: "16px", display: "flex", flexDirection: "column", gap: 10, maxWidth: 700, margin: "0 auto", width: "100%", boxSizing: "border-box" }}>
              {jobFiltrati.length === 0 && (
                <div style={{ textAlign: "center", color: "#767676", padding: "40px 0", fontSize: 16 }}>Nessun job trovato</div>
              )}
              {jobFiltrati.map(job => (
                <div key={job.id} onClick={() => { setSelectedJob(job); setView("dettaglio"); }}
                  style={{ background: "#FFFFFF", border: "0.5px solid #EBEBEB", borderRadius: 20, padding: "22px 24px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "flex-start", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 19, fontWeight: 700, color: "#000000", marginBottom: 6 }}>{job.titolo}</div>
                    <div style={{ fontSize: 17, color: "#767676", marginBottom: 12 }}>{job.cliente} · {job.modella.split(" ")[0]} · {fmtDate(job.data_shooting)}{job.data_fine_shooting ? ` → ${fmtDate(job.data_fine_shooting)}` : ""}</div>
                    <Badge label={job.stato_pagamento} color={PAG_COLOR[job.stato_pagamento]} bg={PAG_BG[job.stato_pagamento]} />
                  </div>
                  <div style={{ textAlign: "right", marginLeft: 14, flexShrink: 0 }}>
                    <div style={{ fontSize: 22, fontWeight: 800, color: "#000000", letterSpacing: "-0.02em" }}>{fmt(calcNetto(job))}</div>
                    <div style={{ fontSize: 11, color: "#767676", marginTop: 3, letterSpacing: "0.04em" }}>netto</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {/* ── DETTAGLIO JOB ── */}
        {view === "dettaglio" && selectedJob && (() => {
          const job = jobs.find(j => j.id === selectedJob.id) || selectedJob;
          const mod = modelle.find(m => m.nome === job.modella);
          const contrattoPronto = mod && mod.nome;
          return (
            <div style={{ padding: "20px 16px", maxWidth: 600, margin: "0 auto", width: "100%", boxSizing: "border-box" }}>
              <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
                <Badge label={job.stato_job} color={JOB_COLOR[job.stato_job]} bg={JOB_BG[job.stato_job]} />
                <Badge label={job.stato_pagamento} color={PAG_COLOR[job.stato_pagamento]} bg={PAG_BG[job.stato_pagamento]} />
              </div>
              <PaddedSection title="Dettagli">
                <InfoRow label="Cliente"       val={job.cliente} />
                <Divider />
                <InfoRow label="Model"       val={job.modella} />
                <Divider />
                <InfoRow label="Data shooting" val={job.data_fine_shooting ? `${fmtDate(job.data_shooting)} → ${fmtDate(job.data_fine_shooting)}` : fmtDate(job.data_shooting)} />                <Divider />
                <InfoRow label="Luogo"         val={job.luogo} />
                {job.note && <><Divider /><InfoRow label="Note" val={job.note} /></>}
              </PaddedSection>
              <PaddedSection title="Pagamento">
<CalcRow label="Fatturato" val={fmt(job.fatturato)} />
                <Divider />
                <CalcRow label="Netto model" val={`– ${fmt(calcNetto(job))}`} />
                {job.rimborso > 0 && <><Divider /><CalcRow label="Rimborso spese" val={`– ${fmt(job.rimborso)}`} /></>}
                <Divider />
                <CalcRow label="Guadagno Peacock" val={fmt(calcGuadagnoPeacock(job))} />
                <div style={{ height: 8 }} />
                <div style={{ background: "#F5F5F5", borderRadius: 12, padding: "12px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 17, fontWeight: 600, color: "#000000" }}>Netto da pagare al model</span>
                  <span style={{ fontSize: 22, fontWeight: 800, color: "#000000", letterSpacing: "-0.03em" }}>{fmt(calcDaPagareModel(job))}</span>
                </div>
                {job.stato_pagamento !== "pagato" ? (
                  <button onClick={() => marcaPagato(job.id)}
                    style={{ width: "100%", marginTop: 10, padding: "13px", background: "#16A34A", border: "none", borderRadius: 14, color: "#FFF", fontSize: 17, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                    ✓ Marca come pagato
                  </button>
                ) : (
                  <div style={{ marginTop: 10, padding: "13px", background: "#F0FDF4", border: "1.5px solid #16A34A33", borderRadius: 14, color: "#767676", fontSize: 17, fontWeight: 600, textAlign: "center" }}>
                    ✓ Pagato {job.metodo_pagamento === "cash" ? "in cash" : "con bonifico"} · {fmtDate(job.data_pagamento_cliente)}
                  </div>
                )}
              </PaddedSection>
              {/* CALL SHEET */}
              <Section title="📸 Call Sheet">
                <div style={{ padding: "14px 16px" }}>
                  <div style={{ fontSize: 16, color: "#767676", lineHeight: 1.5, marginBottom: 14 }}>
                    Genera il call sheet precompilato per <strong>{job.modella.split(" ")[0]}</strong> e copialo per incollarlo su WhatsApp.
                  </div>
                  <button onClick={() => {
                    const testo = generaCallSheet(job);
                    navigator.clipboard.writeText(testo).then(() => { showToast("Call sheet copiato ✓"); });
                  }}
                    style={{ width: "100%", padding: "13px", background: "#000000", border: "none", borderRadius: 14, color: "#FFF", fontSize: 17, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                    📋 Copia call sheet
                  </button>
                  <button onClick={() => { setDataInizioRitenuta(fmtDate(job.data_shooting)); setDataFineRitenuta(job.data_fine_shooting ? fmtDate(job.data_fine_shooting) : ""); setView("ritenuta"); }}
                    style={{ width: "100%", marginTop: 8, padding: "13px", background: "#16A34A", border: "none", borderRadius: 14, color: "#FFF", fontSize: 17, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                    🧾 Genera ritenuta d'acconto
                  </button>
                </div>
              </Section>
              <Section title="📅 Calendario">
                <div style={{ padding: "8px 8px 4px" }}>
                  <CalBtn icon="📷" label="Giorno shooting" sub={`${fmtDate(job.data_shooting)} · tutto il giorno`} onClick={() => aggiungiCal(job, "shooting")} loading={loading === "shooting"} />
                </div>
              </Section>
              <GhostBtn onClick={() => { setFormJob(job); setView("nuovo_job"); }}>Modifica job</GhostBtn>
              <button onClick={() => { if (window.confirm("Eliminare questo job?")) deleteJob(job.id); }}
                style={{ width: "100%", marginTop: 8, padding: "12px", background: "transparent", border: "1.5px solid #FCA5A5", borderRadius: 14, color: "#000000", fontSize: 17, cursor: "pointer", fontFamily: "inherit" }}>
                Elimina job
              </button>
            </div>
          );
        })()}
        {/* ── CONTRATTO ── */}
        {view === "contratto" && selectedJob && (() => {
          const job = jobs.find(j => j.id === selectedJob.id) || selectedJob;
          const mod = modelle.find(m => m.nome === job.modella);
          if (!mod) return null;
          const testo = generaContratto(job, mod);
          return (
            <div style={{ padding: "16px" }}>
              <div style={{ background: "#FFFFFF", borderRadius: 16, border: "0.5px solid #EBEBEB", padding: "20px 18px", fontSize: 16, color: "#000000", lineHeight: 1.8, whiteSpace: "pre-wrap", fontFamily: "Georgia, serif", boxShadow: "0 1px 4px rgba(0,0,0,0.04)", marginBottom: 16 }}>
                {testo}
              </div>
              <button onClick={() => copiaContratto(job)}
                style={{ width: "100%", padding: "15px", background: contrattoCopied ? "#16A34A" : "#1C1714", border: "none", borderRadius: 16, color: "#FFF", fontSize: 16, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
                {contrattoCopied ? "✓ Copiato!" : "📋 Copia testo contratto"}
              </button>
            </div>
          );
        })()}
        {/* ── RITENUTA D'ACCONTO ── */}
        {view === "ritenuta" && selectedJob && (() => {
          const job = jobs.find(j => j.id === selectedJob.id) || selectedJob;
          const mod = modelle.find(m => m.nome === job.modella);
          if (!mod) return <div style={{ padding: 16, color: "#000000" }}>Completa prima la scheda anagrafica del model.</div>;
          const testo = generaRitenuta(job, mod, numRitenuta, descRitenuta, dataInizioRitenuta, dataFineRitenuta);
          const stampaPDF = () => archiveAndDownloadReceipt(job, mod);
          return (
            <div style={{ padding: "16px" }}>
              <div style={{ background: "#FFFFFF", borderRadius: 14, padding: "16px", marginBottom: 16, border: "1px solid #EAE4DC" }}>
                <div style={{ fontSize: 17, fontWeight: 700, color: "#767676", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14 }}>Compila</div>
                <Field label="N° ritenuta" value={numRitenuta} onChange={setNumRitenuta} type="text" />
                <Field label="Descrizione prestazione" value={descRitenuta} onChange={setDescRitenuta} placeholder="Model" />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <Field label="Data inizio" value={dataInizioRitenuta} onChange={setDataInizioRitenuta} placeholder="gg/mm/aaaa" />
                  <Field label="Data fine" value={dataFineRitenuta} onChange={setDataFineRitenuta} placeholder="gg/mm/aaaa" />
                </div>
              </div>
              <div style={{ background: "#FFFFFF", borderRadius: 16, border: "0.5px solid #EBEBEB", padding: "20px 18px", fontSize: 15, color: "#000000", lineHeight: 1.8, whiteSpace: "pre-wrap", fontFamily: "Georgia, serif", boxShadow: "0 1px 4px rgba(0,0,0,0.04)", marginBottom: 16 }}>
                {testo}
              </div>
              {receiptError && <p role="alert" style={{ color: "#b91c1c" }}>{receiptError}</p>}
<GhostBtn onClick={() => setView("archivio_ritenute")}>Archivio ritenute</GhostBtn>
<button disabled={savingReceipt} onClick={stampaPDF}
                style={{ width: "100%", padding: "15px", background: "#1C1714", border: "none", borderRadius: 16, color: "#FFF", fontSize: 16, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", marginBottom: 8 }}>
                {savingReceipt ? "Salvataggio…" : "📄 Scarica PDF"}
              </button>
              <button onClick={() => {
                navigator.clipboard.writeText(testo).then(() => {
                  setRitenutaCopied(true);
                  setTimeout(() => setRitenutaCopied(false), 3000);
                  showToast("Ritenuta copiata ✓");
                });
              }}
                style={{ width: "100%", padding: "13px", background: "transparent", border: "0.5px solid #EBEBEB", borderRadius: 16, color: "#767676", fontSize: 16, cursor: "pointer", fontFamily: "inherit" }}>
                {ritenutaCopied ? "✓ Copiato!" : "📋 Copia testo"}
              </button>
            </div>
          );
        })()}
        {/* ── MODELLE ── */}
        {view === "modelle" && (
          <div style={{ padding: "16px" }}>
            <div style={{ position: "relative", marginBottom: 14 }}>
              <input
                type="text"
                placeholder="Search model..."
                value={cercaModella}
                onChange={e => setCercaModella(e.target.value)}
                style={{ width: "100%", background: "#FFFFFF", border: "0.5px solid #EBEBEB", borderRadius: 12, color: "#000000", fontSize: 16, padding: "10px 36px 10px 14px", fontFamily: "inherit", boxSizing: "border-box", outline: "none" }}
              />
              {cercaModella && (
                <button onClick={() => setCercaModella("")} style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", fontSize: 16, color: "#767676" }}>×</button>
              )}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 700, margin: "0 auto", width: "100%", boxSizing: "border-box" }}>
              {modelle.filter(m => m.nome.toLowerCase().includes(cercaModella.toLowerCase())).map(mod => {
                const mj = jobs.filter(j => j.modella === mod.nome);
                const netto = mj.reduce((s, j) => s + calcNetto(j), 0);
                const contract = contractSchedule(mod);
                return (
                  <div key={mod.id} onClick={() => {
                      if (selectMode) { setSelectedIds(ids => ids.includes(mod.id) ? ids.filter(x => x !== mod.id) : [...ids, mod.id]); return; }
                      setSelectedModella(mod); setView("scheda_modella");
                    }}
                    style={{ background: "#FFFFFF", border: selectMode && selectedIds.includes(mod.id) ? "2px solid #000" : "0.5px solid #EBEBEB", borderRadius: 20, padding: "22px 24px", cursor: "pointer", display: "flex", alignItems: "center", gap: 18, boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                    <div style={{ width: 56, height: 56, borderRadius: 16, background: "#EBEBEB", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, overflow: "hidden" }}>
                      {selectMode
                        ? <span style={{ fontSize: 24, color: "#000" }}>{selectedIds.includes(mod.id) ? "✓" : ""}</span>
                        : mod.pola_primo_piano
                          ? <img src={mod.pola_primo_piano} alt="" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                          : <span style={{ fontSize: 22, color: "#767676", fontWeight: 600 }}>{mod.nome.charAt(0)}</span>}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 20, fontWeight: 700, color: "#000000", marginBottom: 4 }}>{mod.nome}</div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginTop: 2 }}>
                      <span style={{ fontSize: 17, color: "#767676" }}>{mj.length} job · {fmt(netto)}</span>
                      {(() => { const np = POLA_SLOTS.filter(x => !x.slot.startsWith("pola_tatuaggio") && mod[x.slot]).length; const nv = VIDEO_SLOTS.filter(x => mod[x.slot]).length; return <span style={{ fontSize: 10, fontWeight: 700, color: np === 6 ? "#16A34A" : "#9C948A", background: "#F5F5F5", padding: "3px 9px", borderRadius: 100, letterSpacing: "0.06em" }}>POLAS {np}/6 · VIDEO {nv}</span>; })()}
                      {mod.contratto_tipo && (() => { const cc = CONTRATTO_COLORS[mod.contratto_tipo] || CONTRATTO_COLORS.Start; return <span style={{ fontSize: 10, fontWeight: 700, color: cc.color, background: cc.bg, padding: "3px 9px", borderRadius: 100, textTransform: "uppercase", letterSpacing: "0.06em" }}>{mod.contratto_tipo}</span>; })()}
                      {contract.alert && <span style={{ fontSize: 10, fontWeight: 600, color: contract.alert === "scaduto" ? "#DC2626" : "#D97706" }}>{contract.alert === "scaduto" ? "⚠️ scaduto" : contract.automatic ? "↻ rinnovo vicino" : "⏰ in scadenza"}</span>}
                    </div>
                    </div>
                    <span style={{ color: "#C4C0BA", fontSize: 20 }}>›</span>
                  </div>
                );
              })}
            </div>
            {selectMode && selectedIds.length > 0 && (
              <div style={{ position: "fixed", left: 0, right: 0, bottom: 0, padding: "12px 16px calc(12px + env(safe-area-inset-bottom))", background: "rgba(255,255,255,0.96)", borderTop: "0.5px solid #EBEBEB", zIndex: 60, display: "flex", gap: 8, justifyContent: "center" }}>
                <button onClick={() => copiaDigitals(selectedIds.map(id => modelle.find(m => m.id === id)).filter(Boolean))}
                  style={{ flex: 1, maxWidth: 520, padding: "15px", borderRadius: 16, border: "none", background: "#000", color: "#FFF", fontSize: 16, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
                  🔗 Copia link digitals ({selectedIds.length})
                </button>
                <button onClick={() => window.open(digitalsLink(selectedIds.map(id => modelle.find(m => m.id === id)?.share_token)), "_blank")}
                  style={{ padding: "15px 18px", borderRadius: 16, border: "0.5px solid #EBEBEB", background: "#FFF", color: "#000", fontSize: 16, cursor: "pointer", fontFamily: "inherit" }}>
                  Apri
                </button>
              </div>
            )}
          </div>
        )}
        {/* ── SCHEDA MODELLA ── */}
        {view === "scheda_modella" && selectedModella && (() => {
          const mod = modelle.find(m => m.id === selectedModella.id) || selectedModella;
          const mj = jobs.filter(j => j.modella === mod.nome).sort((a, b) => new Date(b.data_shooting) - new Date(a.data_shooting));
          const totNetto = mj.reduce((s, j) => s + calcNetto(j), 0);
          return (
            <div style={{ padding: "20px 16px", maxWidth: 600, margin: "0 auto", width: "100%", boxSizing: "border-box" }}>
              {userRuolo === "admin" && !mod.user_id && (
                <div style={{ background: "#F0FDF4", border: "1px solid #86EFAC", borderRadius: 16, padding: "14px 16px", marginBottom: 16 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: "#767676", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10 }}>Invita all'app</div>
                  <Field label="Email model" value={inviteEmail} onChange={setInviteEmail} type="text" placeholder="email@esempio.com" />
                  <PrimaryBtn onClick={() => doInvite(mod.nome)} disabled={inviteLoading} color="#16A34A">
                    {inviteLoading ? "Invio..." : "Manda invito ✉️"}
                  </PrimaryBtn>
                </div>
              )}
              <PaddedSection title="Contatti"
                action={<button onClick={() => { setFormMod(mod); setView("nuova_modella"); }} style={{ fontSize: 17, color: "#C4A882", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", fontWeight: 600 }}>Modifica</button>}>
                <InfoRow label="Telefono"   val={mod.telefono} />
                <Divider />
                <InfoRow label="Email"      val={mod.email} />
                <Divider />
                <InfoRow label="Sito"       val={mod.link_sito} />
                {mod.note && <><Divider /><InfoRow label="Note" val={mod.note} /></>}
                {mod.allergie && <><Divider /><InfoRow label="⚠️ Allergie" val={mod.allergie} /></>}
              </PaddedSection>
              {/* DIGITALS: link cliente */}
              {userRuolo === "admin" && (
                <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
                  <button onClick={() => copiaDigitals([mod])}
                    style={{ flex: 1, padding: "14px", borderRadius: 16, border: "none", background: "#000", color: "#FFF", fontSize: 16, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
                    🔗 Copia link digitals
                  </button>
                  <button onClick={() => window.open(digitalsLink([mod.share_token]), "_blank")}
                    style={{ padding: "14px 18px", borderRadius: 16, border: "0.5px solid #EBEBEB", background: "#FFF", color: "#000", fontSize: 16, cursor: "pointer", fontFamily: "inherit" }}>
                    Apri
                  </button>
                </div>
              )}
              {/* POLAS */}
              <Section title={`Polas${mod.data_polas ? " · " + mod.data_polas : ""}`}>
                <div style={{ padding: "14px 16px" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    {POLA_SLOTS.map(({ slot, label }) => {
                      const busy = adminUploading === mod.id + slot;
                      return (
                        <div key={slot}>
                          <label style={{ display: "block", cursor: userRuolo === "admin" ? (busy ? "wait" : "pointer") : "default" }}>
                            {userRuolo === "admin" && <input type="file" accept="image/*" style={{ display: "none" }} disabled={busy}
                              onChange={e => { const f = e.target.files?.[0]; if (f) adminUploadMedia(mod, slot, f); e.target.value = ""; }} />}
                            <div style={{ width: "100%", aspectRatio: "3/4", borderRadius: 14, overflow: "hidden", background: "#F5F5F5", border: "0.5px solid #EBEBEB", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                              {mod[slot] ? (
                                <img src={mod[slot]} alt={label} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                              ) : (
                                <div style={{ fontSize: 12, color: "#C4C0BA", textAlign: "center" }}>{busy ? "⏳" : "+ carica"}</div>
                              )}
                              {busy && mod[slot] && <div style={{ position: "absolute", inset: 0, background: "rgba(255,255,255,0.7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>⏳</div>}
                            </div>
                          </label>
                          <div style={{ fontSize: 10, fontWeight: 600, color: "#767676", textAlign: "center", marginTop: 5, textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Section>
              {/* VIDEO */}
              <Section title="Video">
                <div style={{ padding: "14px 16px" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
                    {VIDEO_SLOTS.map(({ slot, label }) => {
                      const busy = adminUploading === mod.id + slot;
                      return (
                        <div key={slot}>
                          <div style={{ width: "100%", aspectRatio: "9/16", borderRadius: 14, overflow: "hidden", background: mod[slot] ? "#000" : "#F5F5F5", border: "0.5px solid #EBEBEB", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            {mod[slot] ? (
                              <video src={mod[slot] + "#t=0.1"} controls playsInline preload="metadata" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                            ) : (
                              <div style={{ fontSize: 12, color: "#C4C0BA" }}>{busy ? "⏳" : "—"}</div>
                            )}
                          </div>
                          {userRuolo === "admin" && (
                            <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 5 }}>
                              <label style={{ fontSize: 11, fontWeight: 600, color: "#C4A882", cursor: busy ? "wait" : "pointer", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                                <input type="file" accept="video/*" style={{ display: "none" }} disabled={busy}
                                  onChange={e => { const f = e.target.files?.[0]; if (f) adminUploadMedia(mod, slot, f); e.target.value = ""; }} />
                                {busy ? "..." : mod[slot] ? "Cambia" : "+ " + label}
                              </label>
                              {mod[slot] && !busy && (
                                <button onClick={() => adminRemoveMedia(mod, slot)} style={{ fontSize: 11, fontWeight: 600, color: "#767676", background: "none", border: "none", cursor: "pointer", padding: 0, textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: "inherit" }}>Togli</button>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Section>
              {/* CONTRATTO AGENZIA */}
              {(() => {
                const contract = contractSchedule(mod);
                const alert = contract.alert;
                const tipo = mod.contratto_tipo || "Start";
                const cc = CONTRATTO_COLORS[tipo] || CONTRATTO_COLORS.Start;
                return (
                  <Section title="Agency contract"
                    action={<button onClick={() => { setFormMod(mod); setView("nuova_modella"); }} style={{ fontSize: 17, color: "#C4A882", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", fontWeight: 600 }}>Modifica</button>}>
                    <div style={{ padding: "14px 16px" }}>
                      {mod.contratto_firma || mod.contratto_inizio || mod.contratto_url ? (
                        <>
                          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                            <span style={{ display: "inline-flex", alignItems: "center", padding: "4px 12px", borderRadius: 100, fontSize: 17, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: cc.color, background: cc.bg, border: `1px solid ${cc.color}33` }}>
                              {tipo}
                            </span>
                            {alert && (
                              <span style={{ fontSize: 17, fontWeight: 600, color: alert === "scaduto" ? "#DC2626" : "#D97706", background: alert === "scaduto" ? "#FEF2F2" : "#FFFBEB", padding: "3px 10px", borderRadius: 100 }}>
                                {alert === "scaduto" ? "⚠️ Scaduto" : contract.automatic ? "↻ Rinnovo vicino" : "⏰ In scadenza"}
                              </span>
                            )}
                          </div>
                          {mod.contratto_inizio && <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "0.5px solid #EBEBEB" }}>
                            <span style={{ fontSize: 16, color: "#767676" }}>Data di inizio</span>
                            <span style={{ fontSize: 16, color: "#000000" }}>{mod.contratto_inizio}</span>
                          </div>}
                          {mod.contratto_firma && <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "0.5px solid #EBEBEB" }}>
                            <span style={{ fontSize: 16, color: "#767676" }}>Firmato il</span>
                            <span style={{ fontSize: 16, color: "#000000" }}>{mod.contratto_firma}</span>
                          </div>}
                          {contract.date && <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 0" }}>
                            <span style={{ fontSize: 16, color: "#767676" }}>{contract.automatic ? "Prossimo rinnovo" : "Scade il"}</span>
                            <span style={{ fontSize: 16, fontWeight: alert ? 600 : 400, color: alert === "scaduto" ? "#DC2626" : alert ? "#D97706" : "#1C1714" }}>{contract.date}</span>
                          </div>}
                          {contract.automatic && <div style={{ fontSize: 14, color: "#767676", marginTop: 8 }}>Rinnovo automatico{mod.contratto_durata_mesi ? ` ogni ${mod.contratto_durata_mesi} mesi` : ""}, salvo disdetta.</div>}
                          {/^https:\/\/drive\.google\.com\/file\/d\/[A-Za-z0-9_-]+(?:\/|$)/.test(mod.contratto_url || "") && <a href={mod.contratto_url} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", marginTop: 12, color: "#8B6F47", fontSize: 16, fontWeight: 600 }}>Apri contratto PDF ↗</a>}
                        </>
                      ) : (
                        <div style={{ fontSize: 16, color: "#767676" }}>Nessun contratto registrato.</div>
                      )}
                    </div>
                  </Section>
                );
              })()}
              <Section title={`Job (${mj.length}) · ${fmt(totNetto)} netto`}>
                <div>
                  {mj.map((job, i) => (
                    <div key={job.id}>
                      <div onClick={() => { setSelectedJob(job); setView("dettaglio"); }}
                        style={{ padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}>
                        <div>
                          <div style={{ fontSize: 17, fontWeight: 500, color: "#000000", marginBottom: 2 }}>{job.titolo}</div>
                          <div style={{ fontSize: 17, color: "#767676" }}>{job.cliente} · {fmtDate(job.data_shooting)}</div>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <div style={{ fontSize: 17, fontWeight: 600, color: "#000000" }}>{fmt(calcNetto(job))}</div>
                          <Badge label={job.stato_pagamento} color={PAG_COLOR[job.stato_pagamento]} bg={PAG_BG[job.stato_pagamento]} />
                        </div>
                      </div>
                      {i < mj.length - 1 && <Divider />}
                    </div>
                  ))}
                  {mj.length === 0 && <div style={{ padding: "16px", fontSize: 16, color: "#767676" }}>No jobs yet</div>}
                </div>
              </Section>
            </div>
          );
        })()}
        {/* ── NUOVA / MODIFICA MODELLA ── */}
        {view === "nuova_modella" && (
          <div style={{ padding: "16px" }}>
            <div style={{ fontSize: 17, fontWeight: 700, color: "#767676", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14 }}>Contatti</div>
            <Field label="Full name *" value={formMod.nome} onChange={v => setFormMod(f => ({ ...f, nome: v }))} />
            <Field label="Telefono"   value={formMod.telefono}   onChange={v => setFormMod(f => ({ ...f, telefono: v }))} />
            <Field label="Email"      value={formMod.email}      onChange={v => setFormMod(f => ({ ...f, email: v }))} />
            <Field label="Link sito"  value={formMod.link_sito}  onChange={v => setFormMod(f => ({ ...f, link_sito: v }))} />
            <Field label="Internal notes" value={formMod.note} onChange={v => setFormMod(f => ({ ...f, note: v }))} />
            <Field label="Allergie / intolleranze" value={formMod.allergie || ""} onChange={v => setFormMod(f => ({ ...f, allergie: v }))} placeholder="es. nichel, lattice, polline..." />
            <div style={{ height: 8 }} />
            <div style={{ fontSize: 17, fontWeight: 700, color: "#767676", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14 }}>Personal data (for tax)</div>
            <Field label="Codice Fiscale" value={formMod.cf} onChange={v => setFormMod(f => ({ ...f, cf: v.toUpperCase() }))} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <Field label="Data di nascita" value={formMod.data_nascita} onChange={v => setFormMod(f => ({ ...f, data_nascita: v }))} placeholder="gg/mm/aaaa" />
              <Field label="Luogo nascita" value={formMod.luogo_nascita} onChange={v => setFormMod(f => ({ ...f, luogo_nascita: v }))} placeholder="Bari (BA)" />
            </div>
            <Field label="Indirizzo" value={formMod.indirizzo} onChange={v => setFormMod(f => ({ ...f, indirizzo: v }))} placeholder="Via..." />
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 10 }}>
              <Field label="Città" value={formMod.citta} onChange={v => setFormMod(f => ({ ...f, citta: v }))} placeholder="Bari" />
              <Field label="CAP" value={formMod.cap} onChange={v => setFormMod(f => ({ ...f, cap: v }))} placeholder="70121" />
            </div>
            <div style={{ height: 8 }} />
            <div style={{ fontSize: 17, fontWeight: 700, color: "#767676", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14 }}>Bank details</div>
            <Field label="Banca" value={formMod.banca} onChange={v => setFormMod(f => ({ ...f, banca: v }))} placeholder="UniCredit" />
            <Field label="Account holder" value={formMod.intestato_a} onChange={v => setFormMod(f => ({ ...f, intestato_a: v }))} />
            <Field label="IBAN" value={formMod.iban} onChange={v => setFormMod(f => ({ ...f, iban: v }))} placeholder="IT..." />
            <div style={{ height: 8 }} />
            <div style={{ fontSize: 17, fontWeight: 700, color: "#767676", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14 }}>Polas</div>
            <Field label="Drive folder link" value={formMod.link_polas} onChange={v => setFormMod(f => ({ ...f, link_polas: v }))} placeholder="https://drive.google.com/..." />
            <Field label="Last update" value={formMod.data_polas} onChange={v => setFormMod(f => ({ ...f, data_polas: v }))} placeholder="gg/mm/aaaa" />
            <div style={{ height: 8 }} />
            <div style={{ fontSize: 17, fontWeight: 700, color: "#767676", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14 }}>Agency contract</div>
            <SelectField label="Type" value={formMod.contratto_tipo} onChange={v => setFormMod(f => ({ ...f, contratto_tipo: v }))} options={["Start", "Advance", "Top", "Contratto di prova"]} />
            <SelectField label="Rinnovo" value={formMod.contratto_rinnovo_automatico === true ? "Automatico" : formMod.contratto_rinnovo_automatico === false ? "Senza rinnovo" : "Non indicato"} onChange={v => setFormMod(f => ({ ...f, contratto_rinnovo_automatico: v === "Non indicato" ? null : v === "Automatico" }))} options={["Non indicato", "Automatico", "Senza rinnovo"]} />
            <SelectField label="Durata del periodo" value={formMod.contratto_durata_mesi ? `${formMod.contratto_durata_mesi} mesi` : "Non indicata"} onChange={v => setFormMod(f => ({ ...f, contratto_durata_mesi: v === "Non indicata" ? null : parseInt(v, 10) }))} options={["Non indicata", "12 mesi", "24 mesi"]} />
            <Field label="Data di inizio" value={formMod.contratto_inizio} onChange={v => setFormMod(f => ({ ...f, contratto_inizio: v }))} placeholder="gg/mm/aaaa" />
            <Field label="Link contratto PDF (Drive)" value={formMod.contratto_url} onChange={v => setFormMod(f => ({ ...f, contratto_url: v }))} placeholder="https://drive.google.com/file/d/.../view" />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <Field label="Sign date" value={formMod.contratto_firma} onChange={v => setFormMod(f => ({ ...f, contratto_firma: v }))} placeholder="gg/mm/aaaa" />
              <Field label="Expiry date" value={formMod.contratto_scadenza} onChange={v => setFormMod(f => ({ ...f, contratto_scadenza: v }))} placeholder="gg/mm/aaaa" />
            </div>
            <PrimaryBtn onClick={saveModella}>Save profile</PrimaryBtn>
            {formMod.id && modelle.find(m => m.id === formMod.id) && (
              <button onClick={() => { if (window.confirm("Eliminare la scheda di " + formMod.nome + "?")) { deleteMod(formMod.id); } }}
                style={{ width: "100%", marginTop: 8, padding: "13px", background: "transparent", border: "1.5px solid #FCA5A5", borderRadius: 16, color: "#000000", fontSize: 17, cursor: "pointer", fontFamily: "inherit" }}>
                Delete profile
              </button>
            )}
          </div>
        )}
        {/* ── NUOVO / MODIFICA JOB ── */}
        {view === "nuovo_job" && (
          <div style={{ padding: "16px", maxWidth: 600, margin: "0 auto", width: "100%", boxSizing: "border-box" }}>
            <Field label="Titolo job *" value={formJob.titolo} onChange={v => setFormJob(f => ({ ...f, titolo: v }))} />
            <Field label="Cliente *"   value={formJob.cliente} onChange={v => setFormJob(f => ({ ...f, cliente: v }))} />
            <SelectField label="Model" value={formJob.modella} onChange={v => setFormJob(f => ({ ...f, modella: v }))} options={nomiModelle} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
              <Field label="Data inizio" value={formJob.data_shooting} onChange={v => setFormJob(f => ({ ...f, data_shooting: v }))} type="date" />
              <Field label="Data fine (opz.)" value={formJob.data_fine_shooting || ""} onChange={v => setFormJob(f => ({ ...f, data_fine_shooting: v || null }))} type="date" />
              <Field label="Call time"   value={formJob.call_time}     onChange={v => setFormJob(f => ({ ...f, call_time: v }))} type="time" />
            </div>
            <Field label="Luogo"              value={formJob.luogo}              onChange={v => setFormJob(f => ({ ...f, luogo: v }))} placeholder="Indirizzo o link Google Maps" />
            <Field label="Contatto referente" value={formJob.contatto_referente} onChange={v => setFormJob(f => ({ ...f, contatto_referente: v }))} placeholder="Nome + telefono (es. Stefania 3394240321)" />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <Field label="Fatturato €"   value={formJob.fatturato}   onChange={v => setFormJob(f => ({ ...f, fatturato: Number(v) }))}   type="number" />
              <Field label="Rimborso €" value={formJob.rimborso} onChange={v => setFormJob(f => ({ ...f, rimborso: Number(v) }))} type="number" />
            </div>
            <CompensoField key={formJob.id || "nuovo"} netto={formJob.netto_model} tipo={formJob.compenso_tipo || "netto"} onTipoChange={t => setFormJob(f => ({ ...f, compenso_tipo: t }))} onChange={v => setFormJob(f => ({ ...f, netto_model: v }))} />
            {(formJob.fatturato > 0 || formJob.netto_model > 0) && (
              <div style={{ background: "#F5F5F5", borderRadius: 16, padding: "14px 16px", marginBottom: 14, border: "0.5px solid #EBEBEB" }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: "#767676", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Anteprima</div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 16, color: "#767676" }}>Guadagno Peacock</span>
                  <span style={{ fontSize: 16, color: "#000000" }}>{fmt(calcGuadagnoPeacock(formJob))}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 17, fontWeight: 600, color: "#000000" }}>Netto al model</span>
                  <span style={{ fontSize: 18, fontWeight: 800, color: "#000000" }}>{fmt(calcDaPagareModel(formJob))}</span>
                </div>
              </div>
            )}
            <SelectField label="Stato job"       value={formJob.stato_job}       onChange={v => setFormJob(f => ({ ...f, stato_job: v }))}       options={["confermato", "in attesa", "completato", "interno"]} />
            <SelectField label="Stato pagamento" value={formJob.stato_pagamento} onChange={v => setFormJob(f => ({ ...f, stato_pagamento: v }))} options={["da pagare", "in attesa", "pagato"]} />
            <SelectField label="Metodo pagamento" value={formJob.metodo_pagamento || "bonifico"} onChange={v => setFormJob(f => ({ ...f, metodo_pagamento: v }))} options={["bonifico", "cash"]} />
            <Field label="Note" value={formJob.note} onChange={v => setFormJob(f => ({ ...f, note: v }))} />
            <PrimaryBtn onClick={saveJob}>Salva Job</PrimaryBtn>
          </div>
        )}
        {/* ── LISTA CASTINGS (admin) ── */}
        {view === "castings" && (
          <div style={{ padding: "16px" }}>
            {castings.length === 0 ? (
              <div style={{ background: "#FFFFFF", borderRadius: 18, padding: "32px 20px", textAlign: "center", border: "0.5px solid #EBEBEB" }}>
                <div style={{ fontSize: 17, color: "#767676", marginBottom: 12 }}>Nessun casting ancora creato</div>
                <div style={{ fontSize: 15, color: "#9C948A", lineHeight: 1.5 }}>Crea un casting per raccogliere candidature dai model.</div>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 700, margin: "0 auto", width: "100%", boxSizing: "border-box" }}>
                {castings.map(c => {
                  const nCand = candidature.filter(k => k.casting_id === c.id).length;
                  return (
                    <div key={c.id} onClick={() => { setSelectedCasting(c); setView("dettaglio_casting"); }}
                      style={{ background: "#FFFFFF", border: "0.5px solid #EBEBEB", borderRadius: 18, padding: "16px", cursor: "pointer", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                        <div style={{ fontSize: 16, fontWeight: 600, color: "#000000" }}>{c.brand}</div>
                        <span style={{ fontSize: 10, fontWeight: 600, padding: "3px 10px", borderRadius: 100, border: "0.5px solid #EBEBEB", color: "#767676", background: "#F5F5F5", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                          {c.genere}
                        </span>
                      </div>
                      <div style={{ fontSize: 16, color: "#767676", marginBottom: 8 }}>
                        {c.tipologia}{castingDays(c).length ? " · " + fmtCastingDays(c) : ""}
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <span style={{ fontSize: 15, fontWeight: 700, color: "#000000" }}>{nCand}</span>
                        <span style={{ fontSize: 14, color: "#767676" }}>{nCand === 1 ? "candidatura" : "candidature"}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
        {/* ── NUOVO / MODIFICA CASTING ── */}
        {view === "nuovo_casting" && (
          <div style={{ padding: "16px", maxWidth: 600, margin: "0 auto", width: "100%", boxSizing: "border-box" }}>
            <SelectField label="Genere" value={formCasting.genere} onChange={v => setFormCasting(f => ({ ...f, genere: v }))} options={["donna", "uomo", "uomo + donna"]} />
            <Field label="Brand / Cliente *" value={formCasting.brand} onChange={v => setFormCasting(f => ({ ...f, brand: v }))} placeholder="es. Zara" />
            <Field label="Tipologia *" value={formCasting.tipologia} onChange={v => setFormCasting(f => ({ ...f, tipologia: v }))} placeholder="es. Lookbook SS26" />
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: "block", fontSize: 10, fontWeight: 700, color: "#767676", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6, fontFamily: "inherit" }}>Giorni shooting</label>
              {(formCasting.date_shooting && formCasting.date_shooting.length ? formCasting.date_shooting : [""]).map((d, i, arr) => (
                <div key={i} style={{ display: "flex", gap: 8, marginBottom: 8, alignItems: "center" }}>
                  <input type="date" value={d || ""} onChange={e => setFormCasting(f => { const a = [...(f.date_shooting && f.date_shooting.length ? f.date_shooting : [""])]; a[i] = e.target.value; return { ...f, date_shooting: a }; })}
                    style={{ flex: 1, minWidth: 0, background: "#FFFFFF", border: "0.5px solid #EBEBEB", borderRadius: 12, color: "#000000", fontSize: 17, padding: "13px 15px", fontFamily: "inherit", boxSizing: "border-box", outline: "none" }} />
                  {arr.length > 1 && (
                    <button type="button" onClick={() => setFormCasting(f => ({ ...f, date_shooting: arr.filter((_, k) => k !== i) }))}
                      style={{ width: 44, height: 44, flexShrink: 0, background: "transparent", border: "0.5px solid #EBEBEB", borderRadius: 12, color: "#767676", fontSize: 20, cursor: "pointer", fontFamily: "inherit" }}>×</button>
                  )}
                </div>
              ))}
              <button type="button" onClick={() => setFormCasting(f => ({ ...f, date_shooting: [...(f.date_shooting && f.date_shooting.length ? f.date_shooting : [""]), ""] }))}
                style={{ padding: "10px 16px", background: "transparent", border: "0.5px dashed #767676", borderRadius: 100, color: "#000000", fontSize: 15, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>+ Aggiungi giorno</button>
            </div>
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: "block", fontSize: 10, fontWeight: 700, color: "#767676", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6, fontFamily: "inherit" }}>Caratteristiche richieste</label>
              <textarea value={formCasting.caratteristiche} onChange={e => setFormCasting(f => ({ ...f, caratteristiche: e.target.value }))} placeholder="Altezza, età, tipologia, note aggiuntive..."
                style={{ width: "100%", minHeight: 110, background: "#FFFFFF", border: "0.5px solid #EBEBEB", borderRadius: 12, color: "#000000", fontSize: 17, padding: "13px 15px", fontFamily: "inherit", boxSizing: "border-box", outline: "none", resize: "vertical", lineHeight: 1.5 }} />
            </div>
            <PrimaryBtn onClick={saveCasting}>Salva casting</PrimaryBtn>
            {formCasting.id && (
              <button onClick={() => { if (window.confirm("Eliminare questo casting? Verranno rimosse anche tutte le candidature.")) deleteCasting(formCasting.id); }}
                style={{ width: "100%", marginTop: 8, padding: "13px", background: "transparent", border: "1.5px solid #FCA5A5", borderRadius: 16, color: "#000000", fontSize: 17, cursor: "pointer", fontFamily: "inherit" }}>
                Elimina casting
              </button>
            )}
          </div>
        )}
        {/* ── DETTAGLIO CASTING ── */}
        {view === "dettaglio_casting" && selectedCasting && (() => {
          const cast = castings.find(c => c.id === selectedCasting.id) || selectedCasting;
          const candidati = candidature
            .filter(k => k.casting_id === cast.id)
            .map(k => ({ cand: k, mod: modelle.find(m => m.id === k.modella_id) }))
            .filter(x => x.mod);
          return (
            <div style={{ padding: "20px 16px", maxWidth: 600, margin: "0 auto", width: "100%", boxSizing: "border-box" }}>
              <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
                <Badge label={cast.genere} color="#000000" bg="#F5F5F5" />
                {castingDays(cast).map(d => <Badge key={d} label={fmtDate(d)} color="#767676" bg="#F5F5F5" />)}
              </div>
              <PaddedSection title="Dettagli casting">
                <InfoRow label="Brand" val={cast.brand} />
                <Divider />
                <InfoRow label="Tipologia" val={cast.tipologia} />
                <Divider />
                <InfoRow label={castingDays(cast).length > 1 ? "Giorni shooting" : "Data shooting"} val={fmtCastingDays(cast) || "—"} />
                {cast.caratteristiche && (
                  <>
                    <Divider />
                    <div style={{ padding: "12px 0" }}>
                      <div style={{ fontSize: 16, color: "#767676", marginBottom: 6 }}>Caratteristiche</div>
                      <div style={{ fontSize: 16, color: "#000000", lineHeight: 1.5, whiteSpace: "pre-wrap" }}>{cast.caratteristiche}</div>
                    </div>
                  </>
                )}
              </PaddedSection>
              <Section title={`Candidature · ${candidati.length}`}>
                {candidati.length === 0 ? (
                  <div style={{ padding: "20px 16px", fontSize: 16, color: "#767676", textAlign: "center" }}>Nessuna candidatura ancora</div>
                ) : (
                  candidati.map(({ cand, mod }, i) => (
                    <div key={cand.id}>
                      <div onClick={() => { setSelectedModella(mod); setView("scheda_modella"); }}
                        style={{ padding: "14px 16px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
                        <div style={{ width: 40, height: 40, borderRadius: 12, background: "#EBEBEB", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, overflow: "hidden" }}>
                          {mod.foto_profilo ? (
                            <img src={mod.foto_profilo} alt={mod.nome} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                          ) : (
                            <span style={{ fontSize: 14, fontWeight: 700, color: "#767676" }}>{mod.nome.split(" ").map(n => n[0]).slice(0, 2).join("")}</span>
                          )}
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: 16, fontWeight: 600, color: "#000000" }}>{mod.nome}</div>
                          <div style={{ fontSize: 14, color: "#767676" }}>{mod.contratto_tipo || mod.tipo || "—"}</div>
                        </div>
                        <span style={{ fontSize: 16, color: "#C4A882" }}>›</span>
                      </div>
                      {i < candidati.length - 1 && <Divider />}
                    </div>
                  ))
                )}
              </Section>
              <GhostBtn onClick={() => { setFormCasting({ ...cast, date_shooting: castingDays(cast).length ? castingDays(cast) : [""] }); setView("nuovo_casting"); }}>Modifica casting</GhostBtn>
              <button onClick={() => { if (window.confirm("Eliminare questo casting? Verranno rimosse anche tutte le candidature.")) deleteCasting(cast.id); }}
                style={{ width: "100%", marginTop: 8, padding: "12px", background: "transparent", border: "1.5px solid #FCA5A5", borderRadius: 14, color: "#000000", fontSize: 17, cursor: "pointer", fontFamily: "inherit" }}>
                Elimina casting
              </button>
            </div>
          );
        })()}
        {/* ── CALCOLATRICE ── */}
        {view === "nuovo_job_bulk" && (() => {
          const sommaNetti = bulkRows.reduce((s, r) => s + (Number(r.netto_model) || 0), 0);
          const fattTot = Number(bulkCommon.fatturato_totale) || 0;
          const guadagno = fattTot - sommaNetti;
          const addRow = () => {
            setBulkRows(rs => [...rs, { id: Date.now() + Math.random(), modella: nomiModelle[0] || "", data_shooting: "", data_fine_shooting: "", call_time: "", netto_model: 0, compenso_tipo: "netto" }]);
          };
          const removeRow = (id) => setBulkRows(rs => rs.filter(r => r.id !== id));
          const duplicateRow = (id) => setBulkRows(rs => {
            const idx = rs.findIndex(r => r.id === id);
            if (idx === -1) return rs;
            const orig = rs[idx];
            const copy = { ...orig, id: Date.now() + Math.random(), data_shooting: "", data_fine_shooting: "" };
            const next = [...rs];
            next.splice(idx + 1, 0, copy);
            return next;
          });
          const updateRow = (id, field, val) => setBulkRows(rs => rs.map(r => r.id === id ? { ...r, [field]: val } : r));
          return (
            <div style={{ padding: "20px 16px", maxWidth: 700, margin: "0 auto", width: "100%", boxSizing: "border-box" }}>
              <p style={{ fontSize: 13, color: "#767676", marginBottom: 18, lineHeight: 1.5 }}>
                Crea più job in un colpo per uno stesso lavoro multi-model (es. campagna con più persone).
                Il fatturato totale viene suddiviso proporzionalmente al netto di ogni model.
              </p>
              <Section title="Dati comuni">
                <div style={{ padding: "14px 16px", display: "flex", flexDirection: "column", gap: 10 }}>
                  <Field label="Titolo job *" value={bulkCommon.titolo} onChange={v => setBulkCommon(c => ({ ...c, titolo: v }))} />
                  <Field label="Cliente *" value={bulkCommon.cliente} onChange={v => setBulkCommon(c => ({ ...c, cliente: v }))} />
                  <Field label="Luogo" value={bulkCommon.luogo} onChange={v => setBulkCommon(c => ({ ...c, luogo: v }))} placeholder="Indirizzo o link Google Maps" />
                  <Field label="Contatto referente" value={bulkCommon.contatto_referente} onChange={v => setBulkCommon(c => ({ ...c, contatto_referente: v }))} placeholder="Nome + telefono" />
                </div>
              </Section>
              <Section title={`Model coinvolti (${bulkRows.length})`}>
                <div>
                  {bulkRows.length === 0 && (
                    <div style={{ padding: "20px 16px", fontSize: 14, color: "#767676", textAlign: "center" }}>
                      Nessun model aggiunto. Tappa "+ Aggiungi model" qui sotto.
                    </div>
                  )}
                  {bulkRows.map((r, idx) => (
                    <div key={r.id} style={{ padding: "14px 16px", borderBottom: idx < bulkRows.length - 1 ? "0.5px solid #EBEBEB" : "none" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                        <div style={{ fontSize: 11, fontWeight: 700, color: "#767676", letterSpacing: "0.08em", textTransform: "uppercase" }}>Model {idx + 1}</div>
                        <div style={{ display: "flex", gap: 6 }}>
                          <button onClick={() => duplicateRow(r.id)} style={{ padding: "4px 10px", borderRadius: 100, border: "0.5px solid #C4A882", background: "transparent", color: "#000", fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                            Duplica
                          </button>
                          <button onClick={() => removeRow(r.id)} style={{ padding: "4px 10px", borderRadius: 100, border: "0.5px solid #DC2626", background: "transparent", color: "#DC2626", fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                            Rimuovi
                          </button>
                        </div>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                        <SelectField label="Model" value={r.modella} onChange={v => updateRow(r.id, "modella", v)} options={nomiModelle} />
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
                          <Field label="Data inizio" value={r.data_shooting} onChange={v => updateRow(r.id, "data_shooting", v)} type="date" />
                          <Field label="Data fine (opz.)" value={r.data_fine_shooting || ""} onChange={v => updateRow(r.id, "data_fine_shooting", v)} type="date" />
                          <Field label="Call time" value={r.call_time} onChange={v => updateRow(r.id, "call_time", v)} type="time" />
                        </div>
                        <div style={{ fontSize: 12, color: "#767676", marginTop: -2 }}>Il compenso va inserito come totale di tutte le giornate.</div>
                        <CompensoField key={r.id} netto={r.netto_model} tipo={r.compenso_tipo || "netto"} onTipoChange={t => updateRow(r.id, "compenso_tipo", t)} onChange={v => updateRow(r.id, "netto_model", v)} />
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ padding: "14px 16px" }}>
                  <button onClick={addRow} style={{ width: "100%", padding: "12px", borderRadius: 12, border: "1.5px dashed #C4A882", background: "transparent", color: "#000", fontSize: 15, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                    + Aggiungi model
                  </button>
                </div>
              </Section>
              <Section title="Fatturato">
                <div style={{ padding: "14px 16px", display: "flex", flexDirection: "column", gap: 10 }}>
                  <Field label="Fatturato totale €" value={bulkCommon.fatturato_totale} onChange={v => setBulkCommon(c => ({ ...c, fatturato_totale: v }))} type="number" placeholder="es. 10000" />
                  <div style={{ marginTop: 6, padding: "12px", background: "#F0EAE0", borderRadius: 12, fontSize: 13, color: "#000" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                      <span>Fatturato totale</span>
                      <strong>{fmt(fattTot)}</strong>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                      <span>Netti totali ai model</span>
                      <strong>– {fmt(sommaNetti)}</strong>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 6, borderTop: "1px solid #C4A882", fontWeight: 700, color: guadagno >= 0 ? "#16A34A" : "#DC2626" }}>
                      <span>Guadagno Peacock</span>
                      <span>{fmt(guadagno)}</span>
                    </div>
                  </div>
                </div>
              </Section>
              <button onClick={saveBulkJobs}
                style={{ width: "100%", padding: "14px", borderRadius: 100, border: "none", background: "#000", color: "#FFF", fontSize: 16, fontWeight: 700, cursor: "pointer", marginTop: 10, fontFamily: "inherit" }}>
                Crea {bulkRows.length} {bulkRows.length === 1 ? "job" : "job"}
              </button>
            </div>
          );
        })()}
        {view === "agenda" && (() => {
          const oggi = new Date();
          oggi.setHours(0, 0, 0, 0);
          const limite = new Date(oggi);
          limite.setDate(limite.getDate() + 3);
          limite.setHours(23, 59, 59, 999);
          const prossimi = jobs
            .filter(j => {
              if (!j.data_shooting) return false;
              const d = new Date(j.data_shooting);
              return d >= oggi && d <= limite;
            })
            .sort((a, b) => new Date(a.data_shooting).getTime() - new Date(b.data_shooting).getTime());
          // Raggruppa per giorno
          const byDay: Record<string, any[]> = {};
          prossimi.forEach(j => {
            if (!byDay[j.data_shooting]) byDay[j.data_shooting] = [];
            byDay[j.data_shooting].push(j);
          });
          const giorni = Object.keys(byDay).sort();
          const labelGiorno = (iso: string) => {
            const d = new Date(iso);
            d.setHours(0, 0, 0, 0);
            const diffDays = Math.round((d.getTime() - oggi.getTime()) / 86400000);
            if (diffDays === 0) return "Oggi";
            if (diffDays === 1) return "Domani";
            return d.toLocaleDateString("it-IT", { weekday: "long", day: "2-digit", month: "long" });
          };
          return (
            <div style={{ padding: "20px 16px", maxWidth: 800, margin: "0 auto", width: "100%", boxSizing: "border-box" }}>
              <p style={{ fontSize: 14, color: "#767676", marginBottom: 16, lineHeight: 1.4 }}>Shooting nei prossimi 3 giorni</p>
              {prossimi.length === 0 ? (
                <div style={{ background: "#FFFFFF", borderRadius: 18, padding: "32px 20px", textAlign: "center", border: "0.5px solid #EBEBEB" }}>
                  <div style={{ fontSize: 17, color: "#767676" }}>Nessuno shooting nei prossimi 3 giorni</div>
                </div>
              ) : giorni.map(iso => (
                <div key={iso} style={{ marginBottom: 18 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#767676", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8, padding: "0 4px" }}>
                    {labelGiorno(iso)} · {fmtDate(iso)}
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {byDay[iso].map(j => (
                      <div key={j.id} onClick={() => { setSelectedJob(j); setView("dettaglio"); }}
                        style={{ background: "#FFFFFF", border: "0.5px solid #EBEBEB", borderRadius: 16, padding: "14px 16px", cursor: "pointer", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10 }}>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontSize: 15, fontWeight: 600, color: "#000", marginBottom: 3 }}>{j.modella || "—"} <span style={{ color: "#767676", fontWeight: 400 }}>per</span> {j.cliente}</div>
                            <div style={{ fontSize: 13, color: "#767676", marginBottom: 6 }}>
                              {j.call_time ? `Call ${j.call_time} · ` : ""}{j.luogo || "Luogo da definire"}
                            </div>
                            <Badge label={j.stato_job} color={JOB_COLOR[j.stato_job]} bg={JOB_BG[j.stato_job]} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          );
        })()}
        {view === "calcolatrice" && (
          <div style={{ padding: "20px 16px" }}>
            <p style={{ fontSize: 16, color: "#767676", marginBottom: 20, lineHeight: 1.5 }}>Calcolo rapido ritenuta e netto model.</p>
            <CalcolatoreSemplice />
          </div>
        )}
        {view === "report" && (() => {
          // Helper: estrae job del periodo da/a (incluso) con eventuale filtro pagato
          const jobsInRange = (da: Date, a: Date, soloPagati: boolean) => {
            return jobs.filter(j => {
              if (!j.data_shooting) return false;
              if (soloPagati && j.stato_pagamento !== "pagato") return false;
              const d = new Date(j.data_shooting);
              return d >= da && d <= a;
            });
          };
          const startOfDay = (d: Date) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
          const endOfDay = (d: Date) => { const x = new Date(d); x.setHours(23, 59, 59, 999); return x; };
          const oggi = new Date();
          const annoOggi = oggi.getFullYear();
          // Determina periodo corrente e precedente in base al filtro
          let daCorr: Date, aCorr: Date, daPrev: Date, aPrev: Date, etichettaPeriodo = "";
          if (reportPeriodo === "mese") {
            const meseKey = reportMese || `${annoOggi}-${String(oggi.getMonth() + 1).padStart(2, "0")}`;
            const [yy, mm] = meseKey.split("-").map(Number);
            daCorr = startOfDay(new Date(yy, mm - 1, 1));
            aCorr = endOfDay(new Date(yy, mm, 0));
            daPrev = startOfDay(new Date(yy, mm - 2, 1));
            aPrev = endOfDay(new Date(yy, mm - 1, 0));
            etichettaPeriodo = daCorr.toLocaleDateString("it-IT", { month: "long", year: "numeric" });
          } else if (reportPeriodo === "trimestre") {
            const tk = reportTrimestre || `${annoOggi}-Q${Math.floor(oggi.getMonth() / 3) + 1}`;
            const [ys, qs] = tk.split("-");
            const y = Number(ys);
            const q = Number(qs.replace("Q", ""));
            const startMonth = (q - 1) * 3;
            daCorr = startOfDay(new Date(y, startMonth, 1));
            aCorr = endOfDay(new Date(y, startMonth + 3, 0));
            // trimestre precedente
            const qp = q === 1 ? 4 : q - 1;
            const yp = q === 1 ? y - 1 : y;
            const startMonthP = (qp - 1) * 3;
            daPrev = startOfDay(new Date(yp, startMonthP, 1));
            aPrev = endOfDay(new Date(yp, startMonthP + 3, 0));
            etichettaPeriodo = `Q${q} ${y}`;
          } else if (reportPeriodo === "anno") {
            const y = Number(reportAnno) || annoOggi;
            daCorr = startOfDay(new Date(y, 0, 1));
            aCorr = endOfDay(new Date(y, 11, 31));
            daPrev = startOfDay(new Date(y - 1, 0, 1));
            aPrev = endOfDay(new Date(y - 1, 11, 31));
            etichettaPeriodo = String(y);
          } else {
            // custom
            const da = reportDa ? new Date(reportDa) : new Date(annoOggi, oggi.getMonth(), 1);
            const a = reportA ? new Date(reportA) : oggi;
            daCorr = startOfDay(da);
            aCorr = endOfDay(a);
            const giorni = Math.max(1, Math.round((aCorr.getTime() - daCorr.getTime()) / 86400000));
            daPrev = startOfDay(new Date(daCorr.getTime() - giorni * 86400000));
            aPrev = endOfDay(new Date(daCorr.getTime() - 86400000));
            etichettaPeriodo = `${daCorr.toLocaleDateString("it-IT")} → ${aCorr.toLocaleDateString("it-IT")}`;
          }
          const jobsCorr = jobsInRange(daCorr, aCorr, true);
          const jobsCorrAll = jobsInRange(daCorr, aCorr, false);
          const jobsPrev = jobsInRange(daPrev, aPrev, true);
          const fatturato = jobsCorr.reduce((s, j) => s + (Number(j.fatturato) || 0), 0);
          const utile = jobsCorr.reduce((s, j) => s + calcGuadagnoPeacock(j), 0);
          const fattCash = jobsCorr.filter(j => j.metodo_pagamento === "cash").reduce((s, j) => s + (Number(j.fatturato) || 0), 0);
          const fattBonifico = jobsCorr.filter(j => j.metodo_pagamento !== "cash").reduce((s, j) => s + (Number(j.fatturato) || 0), 0);
          const nLavori = jobsCorrAll.length;
          const nModelli = new Set(jobsCorrAll.map(j => j.modella).filter(Boolean)).size;
          // Periodo precedente per delta
          const fatturatoP = jobsPrev.reduce((s, j) => s + (Number(j.fatturato) || 0), 0);
          const utileP = jobsPrev.reduce((s, j) => s + calcGuadagnoPeacock(j), 0);
          // YTD (anno corrente, stesso anno di oggi, pagati)
          const ytdDa = startOfDay(new Date(annoOggi, 0, 1));
          const ytdA = endOfDay(oggi);
          const jobsYTD = jobsInRange(ytdDa, ytdA, true);
          const jobsYTDAll = jobsInRange(ytdDa, ytdA, false);
          const fatturatoYTD = jobsYTD.reduce((s, j) => s + (Number(j.fatturato) || 0), 0);
          const utileYTD = jobsYTD.reduce((s, j) => s + calcGuadagnoPeacock(j), 0);
          const nLavoriYTD = jobsYTDAll.length;
          const nModelliYTD = new Set(jobsYTDAll.map(j => j.modella).filter(Boolean)).size;
          // Delta helper
          const deltaPct = (cur: number, prev: number) => {
            if (prev === 0 && cur === 0) return null;
            if (prev === 0) return null; // niente confronto se non c'erano dati prima
            return Math.round(((cur - prev) / Math.abs(prev)) * 100);
          };
          const Delta = ({ cur, prev }: { cur: number; prev: number }) => {
            const d = deltaPct(cur, prev);
            if (d === null) return null;
            const color = d > 0 ? "#16A34A" : d < 0 ? "#DC2626" : "#767676";
            const bg = d > 0 ? "#F0FDF4" : d < 0 ? "#FEF2F2" : "#F5F5F5";
            const sign = d > 0 ? "+" : "";
            return <span style={{ display: "inline-block", marginLeft: 8, fontSize: 11, fontWeight: 700, color, background: bg, padding: "2px 7px", borderRadius: 100 }}>{sign}{d}%</span>;
          };
          // Ultimi 6 mesi per il grafico (sempre, indipendente dal filtro)
          const byMonth: Record<string, any[]> = {};
          jobs.forEach(j => {
            if (!j.data_shooting) return;
            if (j.stato_pagamento !== "pagato") return;
            const k = j.data_shooting.substring(0, 7);
            if (!byMonth[k]) byMonth[k] = [];
            byMonth[k].push(j);
          });
          const ultimi6: { key: string; label: string; fatt: number; utile: number }[] = [];
          for (let i = 5; i >= 0; i--) {
            const d = new Date(oggi.getFullYear(), oggi.getMonth() - i, 1);
            const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
            const label = d.toLocaleDateString("it-IT", { month: "short" });
            const js = byMonth[key] || [];
            ultimi6.push({
              key, label,
              fatt: js.reduce((s, j) => s + (Number(j.fatturato) || 0), 0),
              utile: js.reduce((s, j) => s + calcGuadagnoPeacock(j), 0)
            });
          }
          const maxVal = Math.max(1, ...ultimi6.map(m => Math.max(m.fatt, m.utile)));
          // Liste mesi/trimestri/anni disponibili (da tutti i job con data_shooting)
          const allMesi = Array.from(new Set(jobs.filter(j => j.data_shooting).map(j => j.data_shooting.substring(0, 7)))).sort().reverse();
          const allAnni = Array.from(new Set(jobs.filter(j => j.data_shooting).map(j => j.data_shooting.substring(0, 4)))).sort().reverse();
          const allTrimestri: string[] = [];
          jobs.forEach(j => {
            if (!j.data_shooting) return;
            const [y, m] = j.data_shooting.split("-").map(Number);
            const q = Math.floor((m - 1) / 3) + 1;
            const k = `${y}-Q${q}`;
            if (!allTrimestri.includes(k)) allTrimestri.push(k);
          });
          allTrimestri.sort().reverse();
          const meseLabel = (k: string) => {
            const [y, m] = k.split("-");
            return new Date(Number(y), Number(m) - 1, 1).toLocaleDateString("it-IT", { month: "long", year: "numeric" });
          };
          return (
            <div style={{ padding: "20px 16px", maxWidth: 900, margin: "0 auto", width: "100%", boxSizing: "border-box" }}>
              {/* GRAFICO */}
              <Section title="Ultimi 6 mesi">
                <div style={{ padding: "16px" }}>
                  <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", height: 140, gap: 8, marginBottom: 10 }}>
                    {ultimi6.map(m => {
                      const hFatt = (m.fatt / maxVal) * 110;
                      const hUtile = (m.utile / maxVal) * 110;
                      return (
                        <div key={m.key} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                          <div style={{ display: "flex", gap: 2, alignItems: "flex-end", height: 110 }}>
                            <div title={`Fatturato: ${fmt(m.fatt)}`} style={{ width: 10, height: Math.max(2, hFatt), background: "#000", borderRadius: 2 }} />
                            <div title={`Utile: ${fmt(m.utile)}`} style={{ width: 10, height: Math.max(2, hUtile), background: "#16A34A", borderRadius: 2 }} />
                          </div>
                          <div style={{ fontSize: 10, color: "#767676", textTransform: "uppercase", letterSpacing: "0.04em" }}>{m.label}</div>
                        </div>
                      );
                    })}
                  </div>
                  <div style={{ display: "flex", gap: 14, justifyContent: "center", fontSize: 11, color: "#767676", marginTop: 4 }}>
                    <span><span style={{ display: "inline-block", width: 8, height: 8, background: "#000", borderRadius: 2, marginRight: 6 }} />Fatturato</span>
                    <span><span style={{ display: "inline-block", width: 8, height: 8, background: "#16A34A", borderRadius: 2, marginRight: 6 }} />Utile Peacock</span>
                  </div>
                </div>
              </Section>

              {/* SELETTORE PERIODO */}
              <div style={{ marginBottom: 14 }}>
                <label style={{ display: "block", fontSize: 10, fontWeight: 700, color: "#767676", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>Periodo</label>
                <div style={{ display: "flex", background: "#F0EAE0", borderRadius: 12, padding: 3, marginBottom: 10 }}>
                  {[["mese", "Mese"], ["trimestre", "Trim."], ["anno", "Anno"], ["custom", "Custom"]].map(([k, l]) => (
                    <button key={k} onClick={() => setReportPeriodo(k as any)}
                      style={{ flex: 1, padding: "7px", borderRadius: 10, border: "none", background: reportPeriodo === k ? "#1C1714" : "transparent", color: reportPeriodo === k ? "#FFF" : "#9C948A", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                      {l}
                    </button>
                  ))}
                </div>
                {reportPeriodo === "mese" && (
                  <select value={reportMese || allMesi[0] || ""} onChange={e => setReportMese(e.target.value)}
                    style={{ width: "100%", background: "#FFFFFF", border: "0.5px solid #EBEBEB", borderRadius: 12, color: "#000000", fontSize: 16, padding: "10px 14px", fontFamily: "inherit", boxSizing: "border-box", outline: "none", textTransform: "capitalize" }}>
                    {allMesi.map(m => <option key={m} value={m}>{meseLabel(m)}</option>)}
                  </select>
                )}
                {reportPeriodo === "trimestre" && (
                  <select value={reportTrimestre || allTrimestri[0] || ""} onChange={e => setReportTrimestre(e.target.value)}
                    style={{ width: "100%", background: "#FFFFFF", border: "0.5px solid #EBEBEB", borderRadius: 12, color: "#000000", fontSize: 16, padding: "10px 14px", fontFamily: "inherit", boxSizing: "border-box", outline: "none" }}>
                    {allTrimestri.map(t => <option key={t} value={t}>{t.replace("-", " ")}</option>)}
                  </select>
                )}
                {reportPeriodo === "anno" && (
                  <select value={reportAnno || allAnni[0] || ""} onChange={e => setReportAnno(e.target.value)}
                    style={{ width: "100%", background: "#FFFFFF", border: "0.5px solid #EBEBEB", borderRadius: 12, color: "#000000", fontSize: 16, padding: "10px 14px", fontFamily: "inherit", boxSizing: "border-box", outline: "none" }}>
                    {allAnni.map(a => <option key={a} value={a}>{a}</option>)}
                  </select>
                )}
                {reportPeriodo === "custom" && (
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    <input type="date" value={reportDa} onChange={e => setReportDa(e.target.value)}
                      style={{ background: "#FFFFFF", border: "0.5px solid #EBEBEB", borderRadius: 12, color: "#000", fontSize: 16, padding: "10px 14px", fontFamily: "inherit", boxSizing: "border-box", outline: "none" }} />
                    <input type="date" value={reportA} onChange={e => setReportA(e.target.value)}
                      style={{ background: "#FFFFFF", border: "0.5px solid #EBEBEB", borderRadius: 12, color: "#000", fontSize: 16, padding: "10px 14px", fontFamily: "inherit", boxSizing: "border-box", outline: "none" }} />
                  </div>
                )}
                <div style={{ marginTop: 8, fontSize: 12, color: "#767676", textTransform: "capitalize" }}>{etichettaPeriodo}</div>
              </div>

              {/* CARDS PRINCIPALI */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
                <div style={{ background: "#FFFFFF", borderRadius: 16, padding: "16px", border: "0.5px solid #EBEBEB" }}>
                  <div style={{ fontSize: 20, fontWeight: 800, color: "#000", letterSpacing: "-0.02em" }}>{fmt(fatturato)}<Delta cur={fatturato} prev={fatturatoP} /></div>
                  <div style={{ fontSize: 10, color: "#767676", marginTop: 4, letterSpacing: "0.08em", textTransform: "uppercase" }}>Fatturato</div>
                </div>
                <div style={{ background: "#F0FDF4", borderRadius: 16, padding: "16px", border: "0.5px solid #86EFAC" }}>
                  <div style={{ fontSize: 20, fontWeight: 800, color: "#16A34A", letterSpacing: "-0.02em" }}>{fmt(utile)}<Delta cur={utile} prev={utileP} /></div>
                  <div style={{ fontSize: 10, color: "#16A34A", marginTop: 4, letterSpacing: "0.08em", textTransform: "uppercase" }}>Utile Peacock</div>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
                <div style={{ background: "#FFFFFF", borderRadius: 16, padding: "16px", border: "0.5px solid #EBEBEB" }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color: "#000", letterSpacing: "-0.02em" }}>{fmt(fattBonifico)}</div>
                  <div style={{ fontSize: 10, color: "#767676", marginTop: 4, letterSpacing: "0.08em", textTransform: "uppercase" }}>Bonifico</div>
                </div>
                <div style={{ background: "#FFFFFF", borderRadius: 16, padding: "16px", border: "0.5px solid #EBEBEB" }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color: "#000", letterSpacing: "-0.02em" }}>{fmt(fattCash)}</div>
                  <div style={{ fontSize: 10, color: "#767676", marginTop: 4, letterSpacing: "0.08em", textTransform: "uppercase" }}>Cash</div>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
                <div style={{ background: "#FFFFFF", borderRadius: 16, padding: "16px", border: "0.5px solid #EBEBEB" }}>
                  <div style={{ fontSize: 20, fontWeight: 800, color: "#000", letterSpacing: "-0.02em" }}>{nLavori}</div>
                  <div style={{ fontSize: 10, color: "#767676", marginTop: 4, letterSpacing: "0.08em", textTransform: "uppercase" }}>{nLavori === 1 ? "Lavoro" : "Lavori"}</div>
                </div>
                <div style={{ background: "#FFFFFF", borderRadius: 16, padding: "16px", border: "0.5px solid #EBEBEB" }}>
                  <div style={{ fontSize: 20, fontWeight: 800, color: "#000", letterSpacing: "-0.02em" }}>{nModelli}</div>
                  <div style={{ fontSize: 10, color: "#767676", marginTop: 4, letterSpacing: "0.08em", textTransform: "uppercase" }}>{nModelli === 1 ? "Model coinvolto" : "Model coinvolti"}</div>
                </div>
              </div>

              {/* LISTA JOB */}
              <Section title={`${jobsCorr.length} ${jobsCorr.length === 1 ? "job pagato" : "job pagati"}`}>
                <div>
                  {jobsCorr.length === 0 && (
                    <div style={{ padding: "20px 16px", fontSize: 15, color: "#767676", textAlign: "center" }}>Nessun job pagato in questo periodo</div>
                  )}
                  {jobsCorr.map((j, i) => (
                    <div key={j.id}>
                      <div onClick={() => { setSelectedJob(j); setView("dettaglio"); }}
                        style={{ padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: 15, fontWeight: 600, color: "#000", marginBottom: 2 }}>{j.titolo}</div>
                          <div style={{ fontSize: 13, color: "#767676" }}>{j.cliente} · {j.modella?.split(" ")[0]}</div>
                        </div>
                        <div style={{ textAlign: "right", marginLeft: 12 }}>
                          <div style={{ fontSize: 15, fontWeight: 700, color: "#16A34A" }}>{fmt(calcGuadagnoPeacock(j))}</div>
                          <div style={{ fontSize: 10, color: "#767676", marginTop: 2 }}>fatt. {fmt(j.fatturato)}</div>
                        </div>
                      </div>
                      {i < jobsCorr.length - 1 && <Divider />}
                    </div>
                  ))}
                </div>
              </Section>

              {/* TOP MODEL */}
              {(() => {
                const byModel: Record<string, { fatturato: number; n: number }> = {};
                jobsCorr.forEach(j => {
                  const k = j.modella || "—";
                  if (!byModel[k]) byModel[k] = { fatturato: 0, n: 0 };
                  byModel[k].fatturato += Number(j.fatturato) || 0;
                  byModel[k].n += 1;
                });
                const top = Object.entries(byModel)
                  .map(([nome, v]) => ({ nome, ...v }))
                  .sort((a, b) => b.fatturato - a.fatturato)
                  .slice(0, 5);
                if (top.length === 0) return null;
                return (
                  <Section title="Top 5 model">
                    <div>
                      {top.map((m, i) => (
                        <div key={m.nome}>
                          <div style={{ padding: "12px 16px", display: "flex", alignItems: "center", gap: 12 }}>
                            <div style={{ width: 24, height: 24, borderRadius: 100, background: i === 0 ? "#FFD700" : i === 1 ? "#C0C0C0" : i === 2 ? "#CD7F32" : "#EBEBEB", color: i < 3 ? "#000" : "#767676", fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{i + 1}</div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div style={{ fontSize: 15, fontWeight: 600, color: "#000" }}>{m.nome}</div>
                              <div style={{ fontSize: 12, color: "#767676" }}>{m.n} {m.n === 1 ? "job" : "job"}</div>
                            </div>
                            <div style={{ fontSize: 15, fontWeight: 700, color: "#16A34A" }}>{fmt(m.fatturato)}</div>
                          </div>
                          {i < top.length - 1 && <Divider />}
                        </div>
                      ))}
                    </div>
                  </Section>
                );
              })()}

              {/* TOP CLIENTI */}
              {(() => {
                const byCli: Record<string, { fatturato: number; n: number }> = {};
                jobsCorr.forEach(j => {
                  const k = j.cliente || "—";
                  if (!byCli[k]) byCli[k] = { fatturato: 0, n: 0 };
                  byCli[k].fatturato += Number(j.fatturato) || 0;
                  byCli[k].n += 1;
                });
                const top = Object.entries(byCli)
                  .map(([nome, v]) => ({ nome, ...v }))
                  .sort((a, b) => b.fatturato - a.fatturato)
                  .slice(0, 5);
                if (top.length === 0) return null;
                return (
                  <Section title="Top 5 clienti">
                    <div>
                      {top.map((c, i) => (
                        <div key={c.nome}>
                          <div style={{ padding: "12px 16px", display: "flex", alignItems: "center", gap: 12 }}>
                            <div style={{ width: 24, height: 24, borderRadius: 100, background: i === 0 ? "#FFD700" : i === 1 ? "#C0C0C0" : i === 2 ? "#CD7F32" : "#EBEBEB", color: i < 3 ? "#000" : "#767676", fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{i + 1}</div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div style={{ fontSize: 15, fontWeight: 600, color: "#000" }}>{c.nome}</div>
                              <div style={{ fontSize: 12, color: "#767676" }}>{c.n} {c.n === 1 ? "job" : "job"}</div>
                            </div>
                            <div style={{ fontSize: 15, fontWeight: 700, color: "#16A34A" }}>{fmt(c.fatturato)}</div>
                          </div>
                          {i < top.length - 1 && <Divider />}
                        </div>
                      ))}
                    </div>
                  </Section>
                );
              })()}

              {/* YTD */}
              <Section title={`Anno ${annoOggi} (YTD)`}>
                <div style={{ padding: "12px 16px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <div>
                    <div style={{ fontSize: 17, fontWeight: 800, color: "#000" }}>{fmt(fatturatoYTD)}</div>
                    <div style={{ fontSize: 10, color: "#767676", marginTop: 2, letterSpacing: "0.08em", textTransform: "uppercase" }}>Fatturato</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 17, fontWeight: 800, color: "#16A34A" }}>{fmt(utileYTD)}</div>
                    <div style={{ fontSize: 10, color: "#16A34A", marginTop: 2, letterSpacing: "0.08em", textTransform: "uppercase" }}>Utile</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 17, fontWeight: 800, color: "#000" }}>{nLavoriYTD}</div>
                    <div style={{ fontSize: 10, color: "#767676", marginTop: 2, letterSpacing: "0.08em", textTransform: "uppercase" }}>Lavori</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 17, fontWeight: 800, color: "#000" }}>{nModelliYTD}</div>
                    <div style={{ fontSize: 10, color: "#767676", marginTop: 2, letterSpacing: "0.08em", textTransform: "uppercase" }}>Model</div>
                  </div>
                </div>
              </Section>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
function CalcolatoreSemplice() {
  const [tab, setTab] = useState("inversa"); // "inversa" | "diretta"
  // Calcolatrice inversa (dal netto)
  const [nettoDes, setNettoDes] = useState(0);
  const [rimborsoInv, setRimborsoInv] = useState(0);
  const lordoInv    = nettoDes > 0 ? nettoDes / 0.8 : 0;
  const ritenuta    = lordoInv * 0.2;
  const totaleInv   = lordoInv + rimborsoInv;
  // Calcolatrice diretta (dal fatturato): planning pre-job
  const [fatturato, setFatturato]     = useState(0);
  const [nettoModelD, setNettoModelD] = useState(0);
  const [rimborso, setRimborso]       = useState(0);
  const guadagnoPeacock = fatturato - nettoModelD - rimborso;
  const nettoDaPagare   = nettoModelD + rimborso;
  const Field2 = ({ label, value, onChange, placeholder = "" }) => (
    <div style={{ marginBottom: 14 }}>
      <label style={{ display: "block", fontSize: 17, fontWeight: 700, color: "#767676", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>{label}</label>
      <input type="number" value={value || ""} placeholder={placeholder} onChange={e => onChange(Number(e.target.value))}
        style={{ width: "100%", background: "#FFFFFF", border: "0.5px solid #EBEBEB", borderRadius: 12, color: "#000000", fontSize: 17, padding: "13px 15px", fontFamily: "inherit", boxSizing: "border-box", outline: "none" }} />
    </div>
  );
  const Row = ({ l, v, bold, big }) => (
    <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "0.5px solid #EBEBEB" }}>
      <span style={{ fontSize: bold ? 13 : 12, fontWeight: bold ? 600 : 400, color: bold ? "#1C1714" : "#9C948A" }}>{l}</span>
      <span style={{ fontSize: big ? 20 : bold ? 13 : 12, fontWeight: big ? 800 : bold ? 600 : 400, color: "#000000" }}>{v}</span>
    </div>
  );
  return (
    <>
      {/* Tab switcher */}
      <div style={{ display: "flex", background: "#F0EAE0", borderRadius: 12, padding: 3, marginBottom: 20 }}>
        {[["inversa", "Dal netto"], ["diretta", "Dal fatturato"]].map(([k, l]) => (
          <button key={k} onClick={() => setTab(k)}
            style={{ flex: 1, padding: "8px", borderRadius: 10, border: "none", background: tab === k ? "#1C1714" : "transparent", color: tab === k ? "#FFF" : "#9C948A", fontSize: 17, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", transition: "all 0.15s" }}>
            {l}
          </button>
        ))}
      </div>
      {tab === "inversa" && (
        <>
          <Field2 label="Netto desiderato €" value={nettoDes} onChange={setNettoDes} placeholder="es. 400" />
          <Field2 label="Rimborso viaggio €" value={rimborsoInv} onChange={setRimborsoInv} placeholder="es. 50" />
          {nettoDes > 0 && (
            <div style={{ background: "#FFFFFF", borderRadius: 20, padding: "20px", border: "0.5px solid #EBEBEB", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: "#767676", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14 }}>Risultato</div>
              <Row l="Lordo da dichiarare" v={`€${lordoInv.toFixed(2)}`} />
              <Row l="Ritenuta 20%" v={`– €${ritenuta.toFixed(2)}`} />
              {rimborsoInv > 0 && <Row l="Rimborso viaggio" v={`+ €${rimborsoInv.toFixed(2)}`} />}
              <div style={{ marginTop: 14, background: "#F5F5F5", borderRadius: 14, padding: "14px 16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: rimborsoInv > 0 ? 8 : 0 }}>
                  <span style={{ fontSize: 17, fontWeight: 600, color: "#000000" }}>Netto in tasca</span>
                  <span style={{ fontSize: 22, fontWeight: 800, color: "#000000", letterSpacing: "-0.03em" }}>€{nettoDes.toFixed(2)}</span>
                </div>
                {rimborsoInv > 0 && (
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 16, color: "#767676" }}>+ rimborso viaggio</span>
                    <span style={{ fontSize: 16, fontWeight: 700, color: "#767676" }}>€{rimborsoInv.toFixed(2)}</span>
                  </div>
                )}
              </div>
              <div style={{ marginTop: 12, background: "#EFF6FF", borderRadius: 12, padding: "10px 14px", fontSize: 17, color: "#1D4ED8", lineHeight: 1.5 }}>
                💡 Comunica all'agenzia che vuoi <strong>€{lordoInv.toFixed(2)} lordi</strong> per ricevere €{nettoDes.toFixed(2)} netti
              </div>
            </div>
          )}
        </>
      )}
      {tab === "diretta" && (
        <>
          <Field2 label="Fatturato cliente €" value={fatturato}   onChange={setFatturato}   placeholder="es. 500" />
          <Field2 label="Netto model €"       value={nettoModelD} onChange={setNettoModelD} placeholder="es. 300" />
          <Field2 label="Rimborso spese €"    value={rimborso}    onChange={setRimborso}    placeholder="es. 50" />
          {fatturato > 0 && nettoModelD > 0 && (
            <div style={{ background: "#FFFFFF", borderRadius: 20, padding: "20px", border: "0.5px solid #EBEBEB", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: "#767676", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14 }}>Risultato</div>
              {[
                { l: "Fatturato", v: `€${fatturato.toFixed(2)}` },
                { l: "Netto model", v: `– €${nettoModelD.toFixed(2)}` },
                ...(rimborso > 0 ? [{ l: "Rimborso", v: `– €${rimborso.toFixed(2)}` }] : []),
                { l: "Guadagno Peacock", v: `€${guadagnoPeacock.toFixed(2)}` },
              ].map((r, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", borderBottom: "0.5px solid #EBEBEB" }}>
                  <span style={{ fontSize: 16, color: "#767676" }}>{r.l}</span>
                  <span style={{ fontSize: 16, color: "#767676" }}>{r.v}</span>
                </div>
              ))}
              <div style={{ marginTop: 14, background: "#F5F5F5", borderRadius: 14, padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 16, fontWeight: 600, color: "#000000" }}>Netto da pagare al model</span>
                <span style={{ fontSize: 26, fontWeight: 800, color: "#000000", letterSpacing: "-0.04em" }}>€{nettoDaPagare.toFixed(2)}</span>
              </div>
            </div>
          )}
        </>
      )}
    </>
  );
}
function ChangePasswordSection({ showToast }) {
  const [pw1, setPw1] = useState("");
  const [pw2, setPw2] = useState("");
  const [loading, setLoading] = useState(false);
  const submit = async () => {
    if (!pw1 || pw1.length < 6) { showToast("La password deve avere almeno 6 caratteri", true); return; }
    if (pw1 !== pw2) { showToast("Le password non coincidono", true); return; }
    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password: pw1 });
    setLoading(false);
    if (error) { showToast(error.message, true); return; }
    setPw1(""); setPw2("");
    showToast("Password aggiornata ✓");
  };
  return (
    <div style={{ background: "#FFFFFF", borderRadius: 16, padding: "16px", border: "0.5px solid #EBEBEB" }}>
      <div style={{ fontSize: 10, fontWeight: 700, color: "#767676", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>Cambia password</div>
      <div style={{ fontSize: 14, color: "#9C948A", marginBottom: 14, lineHeight: 1.4 }}>Se sei entrato con la password temporanea, cambiala subito con una tua personale.</div>
      <Field label="Nuova password" value={pw1} onChange={setPw1} type="password" />
      <Field label="Conferma password" value={pw2} onChange={setPw2} type="password" />
      <button onClick={submit} disabled={loading}
        style={{ width: "100%", padding: "13px", background: loading ? "#E5E0D8" : "#1C1714", border: "none", borderRadius: 14, color: "#FFF", fontSize: 16, fontWeight: 600, cursor: loading ? "not-allowed" : "pointer", fontFamily: "inherit" }}>
        {loading ? "Aggiornamento..." : "Aggiorna password"}
      </button>
    </div>
  );
}
