/* The refresher layer. Answers and explanations name things — Jarque-Bera,
   KDE, APARCH — without stopping to say what they are, which is no use
   months after the lecture. This marks the first mention of each known term
   and gives it a one-breath card: what it is, what it tells you, the trap.

   Two entry points, because the app has two text pipelines:
     markGloss(html)  — for the HTML model answers on the Section 2 pages,
                        producing tappable inline chips.
     <GlossTray text=/> — for plain-text explanations rendered by <Rich>,
                        where the terms cannot be made tappable in place, so
                        the refreshers are listed underneath instead. */
import { useState, useMemo } from "react";
import { GLOSSARY, GLOSS_KEYS } from "@/data/finance/glossary";

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const RE = new RegExp(`(?<![\\w-])(${GLOSS_KEYS.map((k) => esc(k.s)).join("|")})(?![\\w-])`, "g");
const KEY_FOR = new Map(GLOSS_KEYS.map((k) => [k.s.toLowerCase(), k.key]));

/* split out the runs that must never be touched: HTML tags, display and
   inline math, and an escaped dollar. Those land on odd indices. */
const SEGMENTS = /(<[^>]*>|\$\$[^$]+\$\$|\$[^$]+\$|\\\$)/g;

export function markGloss(html) {
  const found = [];
  const seen = new Set();
  const out = html.split(SEGMENTS).map((seg, i) => {
    if (i % 2 === 1) return seg;
    return seg.replace(RE, (m) => {
      const key = KEY_FOR.get(m.toLowerCase());
      if (!key || seen.has(key)) return m;
      seen.add(key);
      found.push(key);
      return `<button type="button" data-gloss="${key}" class="gloss">${m}</button>`;
    });
  }).join("");
  return { out, found };
}

/* the same scan, without rewriting anything */
export function findTerms(text) {
  const found = [];
  const seen = new Set();
  String(text || "").split(SEGMENTS).forEach((seg, i) => {
    if (i % 2 === 1) return;
    for (const m of seg.matchAll(RE)) {
      const key = KEY_FOR.get(m[0].toLowerCase());
      if (key && !seen.has(key)) { seen.add(key); found.push(key); }
    }
  });
  return found;
}

export function GlossCard({ k, onClose }) {
  const g = GLOSSARY[k];
  if (!g) return null;
  return (
    <div className="rounded-md border bg-code-bg-light px-3.5 py-3" data-gloss-card={k}>
      <div className="flex items-baseline justify-between gap-3">
        <div className="flex items-baseline gap-2 min-w-0">
          <span className="text-[13.5px] font-semibold">{g.term}</span>
          {g.part && <span className="label-mono text-[10px] text-muted-foreground">{g.part}</span>}
        </div>
        {onClose && (
          <button type="button" onClick={onClose}
                  className="label-mono text-[10px] text-muted-foreground hover:text-foreground shrink-0">
            hide
          </button>
        )}
      </div>
      <p className="text-[13px] leading-relaxed mt-1.5">{g.what}</p>
      <p className="text-[13px] leading-relaxed mt-2">
        <span className="label-mono text-[10px] text-blue mr-1.5">WHAT IT TELLS YOU</span>
        {g.tells}
      </p>
      {g.trap && (
        <p className="text-[13px] leading-relaxed mt-2">
          <span className="label-mono text-[10px] text-amber mr-1.5">TRAP</span>
          {g.trap}
        </p>
      )}
    </div>
  );
}

/* For explanations rendered by <Rich>, where the prose cannot carry inline
   buttons. Collapsed by default so it never gets in the way of a quick read. */
export function GlossTray({ text, label = "terms used here" }) {
  const found = useMemo(() => findTerms(text), [text]);
  const [open, setOpen] = useState(false);
  if (!found.length) return null;
  return (
    <div className="mt-3 pt-2.5 border-t">
      <button
        type="button" data-act="gloss-tray" onClick={() => setOpen((v) => !v)}
        className="label-mono text-[10px] text-muted-foreground hover:text-foreground"
      >
        {open ? "hide" : "forgotten what these are?"} · {found.length} {found.length === 1 ? label.replace(/^terms/, "term") : label}
      </button>
      {open && (
        <div className="grid gap-2 mt-2.5">
          {found.map((k) => <GlossCard key={k} k={k} />)}
        </div>
      )}
    </div>
  );
}
