"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/lib/site";

type Id = "declare" | "known" | "block" | "order" | "branch";
const order: Id[] = ["declare", "known", "block", "order", "branch"];

/** An invented procedure. The same five elements are found in the text, in the code and on the map. */
const T = {
  fr: {
    tabs: { doc: "Procédure écrite", code: "Code COBOL" }, title: "Remplacement d’une carte perdue",
    out: "Cartographie BPMN", read: "Lecture", pause: "Arrêter", play: "Lancer la lecture", yes: "Oui", no: "Non",
    note: "Procédure inventée. Cliquer sur un élément pour le retrouver dans la source et sur la carte.",
    label: { declare: "Déclarer la perte", known: "Client identifié ?", block: "Bloquer la carte", order: "Commander la nouvelle", branch: "Orienter en agence" },
    doc: { declare: "Le client déclare la perte de sa carte par téléphone.", known: "Le conseiller vérifie l’identité du client.", block: "Si l’identité est confirmée, il bloque la carte sans délai", order: "et commande une carte de remplacement.", branch: "Dans le cas contraire, le client est orienté vers son agence." },
  },
  en: {
    tabs: { doc: "Written procedure", code: "COBOL code" }, title: "Replacing a lost card",
    out: "BPMN map", read: "Reading", pause: "Stop", play: "Start reading", yes: "Yes", no: "No",
    note: "Invented procedure. Click an element to find it in the source and on the map.",
    label: { declare: "Report the loss", known: "Customer identified?", block: "Block the card", order: "Order a new one", branch: "Send to a branch" },
    doc: { declare: "The customer reports the loss of the card by phone.", known: "The adviser checks the customer’s identity.", block: "If the identity is confirmed, the card is blocked at once", order: "and a replacement card is ordered.", branch: "Otherwise, the customer is sent to a branch." },
  },
};
const code: [Id | null, string][] = [
  [null, "PROCEDURE DIVISION."],
  ["declare", "    PERFORM 100-SAISIE-PERTE"],
  ["known", "    IF CLIENT-IDENT = 'O'"],
  ["block", "       MOVE 'B' TO CARTE-STATUT"],
  ["block", "       PERFORM 200-MAJ-CARTE"],
  ["order", "       PERFORM 300-CDE-CARTE"],
  ["known", "    ELSE"],
  ["branch", "       PERFORM 400-RDV-AGENCE"],
  ["known", "    END-IF."],
  [null, "    STOP RUN."],
];

export function ProcessLab({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [tab, setTab] = useState<"doc" | "code">("code");
  const [on, setOn] = useState<Id>("declare");
  const [playing, setPlaying] = useState(false);

  useEffect(() => { if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(true); }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setOn((x) => order[(order.indexOf(x) + 1) % order.length]), 1700);
    return () => clearInterval(timer);
  }, [playing]);
  const pick = (id: Id) => { setPlaying(false); setOn(id); };
  const hit = (id: Id | null) => id === on;

  const box = (id: Id, x: number, y: number) => {
    const words = t.label[id].split(" ");
    const cut = Math.ceil(words.length / 2);
    return (
      <g onClick={() => pick(id)} className="cursor-pointer">
        <rect x={x} y={y} width="112" height="58" rx="9" fill={hit(id) ? "var(--color-error)" : "var(--color-mist)"} stroke={hit(id) ? "var(--color-error)" : "var(--color-ink)"} strokeWidth="2" />
        {[words.slice(0, cut).join(" "), words.slice(cut).join(" ")].map((l, i) => (
          <text key={i} x={x + 56} y={y + 25 + i * 17} textAnchor="middle" fontSize="14.5" fontWeight="550" fill={hit(id) ? "#0c2b22" : "var(--color-ink)"}>{l}</text>
        ))}
      </g>
    );
  };

  return (
    <figure>
      <div className="grid gap-4 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="flex flex-col bg-[#061a14] p-4 md:p-6">
          <div className="flex gap-5" role="tablist">
            {(["code", "doc"] as const).map((k) => (
              <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`cursor-pointer border-b-2 py-1.5 ${tab === k ? "border-error font-semibold" : "border-transparent text-slate"}`}>{t.tabs[k]}</button>
            ))}
          </div>
          {tab === "code" ? (
            <div className="mt-4 overflow-x-auto font-mono text-[0.82rem] leading-[1.9] md:text-[0.95rem]">
              {code.map(([id, line], i) => (
                <div key={i} onClick={() => id && pick(id)} className={`px-1 whitespace-pre ${hit(id) ? "bg-error text-[#0c2b22]" : id ? "cursor-pointer text-[#8fe3b6]" : "text-[#5f9c84]"}`}>{line}</div>
              ))}
            </div>
          ) : (
            <div className="mt-4 bg-[#fffdf6] p-5 text-[#1d1d1a] md:p-6">
              <p className="mb-3 font-serif text-xl">{t.title}</p>
              <p className="leading-8">{order.map((id) => <span key={id}><span onClick={() => pick(id)} className={`cursor-pointer px-0.5 ${hit(id) ? "bg-[#ffd34d]" : ""}`}>{t.doc[id]}</span> </span>)}</p>
            </div>
          )}
        </div>

        <div className="flex flex-col bg-mist p-4 md:p-6">
          <div className="flex items-center justify-between gap-4">
            <p className="font-semibold">{t.out}</p>
            <button onClick={() => setPlaying(!playing)} className="link cursor-pointer py-1.5">{playing ? t.pause : t.play}</button>
          </div>
          <svg viewBox="0 0 640 270" className="my-auto hidden w-full sm:block" role="img" aria-label={`${t.out}, ${t.title}`}>
            <g fill="none" stroke="var(--color-ink)" strokeWidth="2">
              <path d="M36 95H58M170 95H196M260 95H300M412 95H446M558 95H590M228 127V206H300M412 206H604V109" />
            </g>
            <circle cx="22" cy="95" r="13" fill="none" stroke="var(--color-ink)" strokeWidth="2" />
            {box("declare", 58, 66)}
            <g onClick={() => pick("known")} className="cursor-pointer">
              <path d="M228 63L260 95L228 127L196 95Z" fill={hit("known") ? "var(--color-error)" : "var(--color-mist)"} stroke={hit("known") ? "var(--color-error)" : "var(--color-ink)"} strokeWidth="2" />
              <text x="228" y="48" textAnchor="middle" fontSize="14.5" fontWeight="550" fill={hit("known") ? "var(--color-error)" : "var(--color-ink)"}>{t.label.known}</text>
            </g>
            <text x="280" y="86" textAnchor="middle" fontSize="13" fill="var(--color-slate)">{t.yes}</text>
            <text x="240" y="165" fontSize="13" fill="var(--color-slate)">{t.no}</text>
            {box("block", 300, 66)}{box("order", 446, 66)}{box("branch", 300, 177)}
            <circle cx="604" cy="95" r="13" fill="none" stroke="var(--color-ink)" strokeWidth="5" />
          </svg>
          {/* Upright version for phones. */}
          <svg viewBox="0 0 320 440" className="mt-2 w-full sm:hidden" role="img" aria-label={`${t.out}, ${t.title}`}>
            <g fill="none" stroke="var(--color-ink)" strokeWidth="2"><path d="M90 30V46M90 104V124M90 188V212M90 270V292M90 350V398M122 156H236V212M236 270V411H104" /></g>
            <circle cx="90" cy="17" r="12" fill="none" stroke="var(--color-ink)" strokeWidth="2" />
            {box("declare", 34, 46)}
            <g onClick={() => pick("known")} className="cursor-pointer">
              <path d="M90 124L122 156L90 188L58 156Z" fill={hit("known") ? "var(--color-error)" : "var(--color-mist)"} stroke={hit("known") ? "var(--color-error)" : "var(--color-ink)"} strokeWidth="2" />
              <text x="130" y="143" fontSize="14.5" fontWeight="550" fill={hit("known") ? "var(--color-error)" : "var(--color-ink)"}>{t.label.known}</text>
            </g>
            <text x="98" y="205" fontSize="13" fill="var(--color-slate)">{t.yes}</text>
            <text x="244" y="180" fontSize="13" fill="var(--color-slate)">{t.no}</text>
            {box("block", 34, 212)}{box("order", 34, 292)}{box("branch", 180, 212)}
            <circle cx="90" cy="411" r="12" fill="none" stroke="var(--color-ink)" strokeWidth="5" />
          </svg>
        </div>
      </div>
      <figcaption className="mt-4 text-slate">{t.note}</figcaption>
    </figure>
  );
}
