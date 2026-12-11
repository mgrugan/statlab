import { useState, useMemo } from "react";
import katex from "katex";
import { FileText, Clock3, Eye, ChevronDown, ArrowLeftRight, ArrowRight, PenLine, ListOrdered } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Panel, SectionLabel } from "@/components/shared";
import { Rich } from "@/components/Math";
import { NOTES_SETS } from "@/data/finance/notes_sets";
import { NOTES_FIGS } from "@/data/finance/notes_figs";
import NotesFigure from "@/components/NotesFigure";
import { NOTES_SHOTS } from "@/data/finance/notes_shots";
import { NOTES_SETS_3, BANDS, bandOf } from "@/data/finance/notes_sets3";
import { cn } from "@/lib/utils";

/* Model answers are authored as small HTML fragments with inline TeX.
   dangerouslySetInnerHTML does not touch $…$, so the maths has to be
   rendered to KaTeX markup here or it reaches the page as literal dollar
   signs. Content is in-repo, so injecting the HTML is safe. */
const KATEX_MACROS = { "\\E": "\\mathbb{E}", "\\Var": "\\operatorname{V}", "\\Cov": "\\operatorname{Cov}" };

function mathify(html) {
  const opts = (displayMode) => ({ displayMode, throwOnError: false, strict: false, macros: KATEX_MACROS });
  /* A model answer may quote a dollar amount, written \\$100. Hide those
     before splitting on $ delimiters, or the first one opens a math span
     that swallows the prose up to the next price. */
  const ESC = "\u0000ESCDOLLAR\u0000";
  return html
    .replace(/\\\$/g, ESC)
    .replace(/\$\$([^$]+)\$\$/g, (_, t) => katex.renderToString(t, opts(true)))
    .replace(/\$([^$]+)\$/g, (_, t) => katex.renderToString(t, opts(false)))
    .split(ESC).join("$");
}

function Model({ html }) {
  const out = useMemo(() => mathify(html), [html]);
  return (
    <div
      className="text-[14px] leading-[1.75] [&_p]:mt-2.5 [&_p:first-child]:mt-0 [&_ul]:list-disc [&_ul]:ml-5 [&_ul]:mt-2.5 [&_ul]:grid [&_ul]:gap-2 [&_b]:font-semibold [&_b]:text-foreground [&_i]:italic"
      dangerouslySetInnerHTML={{ __html: out }}
    />
  );
}

/* One reproduced page of the post-lecture notes. Styled to read like the
   printed notes rather than like the rest of the app, because on the day
   that is what you will be looking at. */
/* A figure on a notes page. Where the lecture scan is available, the real
   plot leads — that is what Section 2 actually puts in front of you — and the
   redrawn version sits under it, since the scans of the hand-marked pages are
   not always easy to read. Parts 1–4 have no scan (lectures 1–8 were never
   uploaded), so there the redraw is all there is, and it says so. */
function Fig({ block }) {
  const shot = block.shot && NOTES_SHOTS[block.shot];
  const drawn = block.draw && NOTES_FIGS[block.draw];
  return (
    <figure className="border rounded-md px-4 py-3 bg-card">
      <figcaption className="label-mono text-muted-foreground mb-1.5 font-sans">Figure</figcaption>

      {shot && (
        <div className="my-2">
          <img
            src={shot.src}
            alt={block.text}
            className="w-full block mx-auto rounded border bg-white"
            style={{ maxWidth: shot.max ? `${shot.max}px` : undefined }}
          />
          <p className="label-mono text-[10px] text-muted-foreground text-center mt-1.5 font-sans">
            {block.shotnote || "from the lecture"} — {shot.from}
          </p>
        </div>
      )}

      {drawn && (
        <div className={cn("overflow-x-auto", shot ? "mt-4 pt-3 border-t" : "my-2")}>
          {shot && (
            <p className="label-mono text-[10px] text-muted-foreground mb-1 font-sans">
              {block.drawnote || "redrawn, with the point labelled"}
            </p>
          )}
          <NotesFigure fig={drawn} />
          {!shot && (
            <p className="label-mono text-[10px] text-muted-foreground mt-1 font-sans">
              redrawn — this part&apos;s lecture scan was not among the files uploaded
            </p>
          )}
        </div>
      )}

      <p className="text-[13.5px] leading-relaxed italic text-muted-foreground mt-2">
        <Rich text={block.text} />
      </p>
    </figure>
  );
}

function NotesPage({ set }) {
  return (
    <div className="rounded-lg border bg-[#fdfdfb] dark:bg-card px-5 py-5 md:px-7 md:py-6 font-serif">
      <div className="flex items-baseline justify-between border-b pb-2 mb-4">
        <span className="text-[12.5px] text-muted-foreground">{set.source.split("—")[0].trim()}</span>
        <span className="text-[11px] text-muted-foreground font-sans">
          {set.source.includes("—") ? set.source.split("—").slice(1).join("—").trim() : ""}
        </span>
      </div>

      <div className="grid gap-3.5">
        {set.page.map((b, i) => {
          if (b.kind === "h")
            return <h3 key={i} className="text-[16px] font-semibold mt-1.5 first:mt-0">{b.text}</h3>;
          if (b.kind === "p")
            return <p key={i} className="text-[14.5px] leading-[1.7]"><Rich text={b.text} /></p>;
          if (b.kind === "tex")
            return (
              <div key={i} className="my-1 overflow-x-auto text-center">
                <Rich text={`$$${b.text}$$`} />
              </div>
            );
          if (b.kind === "ul")
            return (
              <ol key={i} className="ml-6 list-decimal grid gap-1.5 text-[14.5px] leading-[1.7]">
                {b.items.map((t, j) => <li key={j} className="pl-1"><Rich text={t} /></li>)}
              </ol>
            );
          if (b.kind === "code")
            return (
              <pre key={i} className="font-mono text-[12px] leading-relaxed bg-code-bg text-code-fg rounded-md px-3.5 py-2.5 overflow-x-auto whitespace-pre">{b.text}</pre>
            );
          if (b.kind === "out")
            return (
              <pre key={i} className="font-mono text-[12px] leading-relaxed border rounded-md px-3.5 py-2.5 overflow-x-auto whitespace-pre bg-code-bg-light">{b.text}</pre>
            );
          if (b.kind === "fig")
            return (
              <Fig key={i} block={b} />
            );
          if (b.kind === "ex")
            return (
              <p key={i} className="text-[14.5px] leading-[1.7] mt-1">
                <strong>Exercise:</strong> <Rich text={b.text} />
              </p>
            );
          if (b.kind === "hand")
            return (
              <div key={i} className="pl-3 border-l-2 border-blue-bright/70">
                {b.text.split("\n").map((line, j) => (
                  <p key={j} className="text-[14px] leading-[1.75] text-blue italic font-sans">
                    <Rich text={line} />
                  </p>
                ))}
              </div>
            );
          return null;
        })}
      </div>

      <div className="flex items-baseline justify-between border-t mt-5 pt-2 text-[11px] text-muted-foreground font-sans">
        <span>Statistical Methods in Finance</span>
        <span>reproduced for practice</span>
      </div>
    </div>
  );
}

function Set({ set, n }) {
  const [open, setOpen] = useState({});
  return (
    <Panel className="p-5 md:p-6 min-w-0" data-set={set.id}>
      <div className="flex flex-wrap items-center gap-2.5 mb-4">
        <span className="grid place-items-center size-7 shrink-0 rounded-md label-mono bg-blue-tint text-blue">{n}</span>
        <span className="label-mono text-muted-foreground">{set.part}</span>
        {set.rank && (
          <span className="label-mono text-[10px] rounded px-1.5 py-0.5 border text-muted-foreground">
            #{set.rank} of 50 · {bandOf(set.rank).label}
          </span>
        )}
        {set.real && (
          <span className="label-mono text-[10px] rounded px-1.5 py-0.5 bg-amber-soft text-amber">
            his own example
          </span>
        )}
      </div>

      {set.intro && (
        <p className="text-[13px] text-muted-foreground leading-relaxed mb-4">{set.intro}</p>
      )}

      <NotesPage set={set} />

      <div className="grid gap-4 mt-5">
        {set.questions.map((q, i) => (
          <div key={i} className="rounded-md border bg-card px-4 py-3.5">
            <p className="text-[14.5px] leading-relaxed">
              <span className="label-mono text-muted-foreground mr-2">{i + 1}.</span>
              <Rich text={q.q} />
            </p>
            <Button
              size="sm" variant="outline"
              data-act={`reveal-${set.id}-${i}`}
              onClick={() => setOpen((o) => ({ ...o, [i]: !o[i] }))}
              className="rounded-md bg-card mt-3"
            >
              {open[i] ? <ChevronDown className="size-3.5" /> : <Eye className="size-3.5" />}
              {open[i] ? "Hide" : "Show what a strong answer contains"}
            </Button>
            {open[i] && (
              <div className="mt-3.5 pt-3.5 border-t">
                <SectionLabel className="text-emerald-deep mb-2">A strong answer</SectionLabel>
                <Model html={q.model} />
              </div>
            )}
          </div>
        ))}
      </div>
    </Panel>
  );
}

/* The second bank: fifty more sets, ordered by how likely the page is to be
   the one he hands out. Kept visually separate from the first bank, and
   filterable by band, because fifty sets read end-to-end is not a study plan. */
function RankedBank() {
  /* NB: the local `Set` component shadows the global Set constructor in this
     module, so band selection is kept as a plain array of keys. */
  const [bands, setBands] = useState(() => BANDS.map((b) => b.key));
  const toggle = (k) =>
    setBands((cur) => (cur.includes(k) ? cur.filter((x) => x !== k) : [...cur, k]));

  const shown = NOTES_SETS_3.filter((s) => bands.includes(bandOf(s.rank).key));
  const counts = BANDS.reduce((a, b) => ((a[b.key] = 0), a), {});
  for (const s of NOTES_SETS_3) counts[bandOf(s.rank).key] += 1;

  /* where each band starts inside the filtered list, so headers land correctly */
  const headerAt = {};
  shown.forEach((s, i) => {
    const k = bandOf(s.rank).key;
    if (!(k in headerAt)) headerAt[k] = i;
  });

  return (
    <div className="mt-10" data-bank="ranked">
      <div className="h-px bg-border mb-8" />

      <div className="flex items-center gap-2.5 mb-3">
        <ListOrdered className="size-4 text-blue" strokeWidth={1.75} />
        <h2 className="text-[15px] font-semibold">A second bank — 50 more, ranked</h2>
        <span className="label-mono text-muted-foreground">
          · {NOTES_SETS_3.reduce((n, s) => n + s.questions.length, 0)} questions
        </span>
      </div>

      <Panel className="p-5 mb-5">
        <SectionLabel className="mb-2">How the ranking was made</SectionLabel>
        <p className="text-[13.5px] leading-relaxed text-muted-foreground max-w-[72ch]">
          Separate from the {NOTES_SETS.length} sets above, so that bank stays a short clean pass.
          These are ordered <strong className="text-foreground">most to least likely to be the page
          he actually hands out</strong>, on three things: whether the page carries a figure, an
          output block or an Exercise — his own two published examples both did; whether it sits on
          the spine of the course, which is the lognormal model, its four deficiencies, and a model
          built to repair each one; and how central the result is. It is a judgement, not a leak.
          Work down from the top and stop when you run out of time.
        </p>
        <div className="flex flex-wrap gap-2 mt-4">
          {BANDS.map((b) => (
            <button
              key={b.key}
              data-act={`band-${b.key}`}
              onClick={() => toggle(b.key)}
              className={cn(
                "label-mono text-[11px] rounded-md border px-2.5 py-1.5 transition-colors",
                bands.includes(b.key)
                  ? "bg-blue-tint text-blue border-blue-soft"
                  : "text-muted-foreground hover:bg-muted"
              )}
            >
              {b.label} · {counts[b.key]}
            </button>
          ))}
        </div>
        <p className="text-[12px] text-muted-foreground mt-3">
          Showing <strong className="text-foreground tabular-nums">{shown.length}</strong> of {NOTES_SETS_3.length} sets.
        </p>
      </Panel>

      <div className="grid gap-4">
        {shown.map((s, i) => {
          const band = bandOf(s.rank);
          return (
            <div key={s.id} className="grid gap-4">
              {headerAt[band.key] === i && (
                <div className="mt-2 first:mt-0">
                  <SectionLabel className="text-blue">{band.label}</SectionLabel>
                  <p className="text-[12.5px] text-muted-foreground leading-relaxed max-w-[72ch] mt-1">
                    {band.note}
                  </p>
                </div>
              )}
              <Set set={s} n={s.rank} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Notes() {
  const byPart = NOTES_SETS.reduce((a, s) => ((a[s.part] = a[s.part] || []).push(s), a), {});

  return (
    <div className="max-w-[880px] min-w-0">
      <SectionLabel className="text-blue">36-466/666 · Final, Section 2</SectionLabel>
      <h1 className="text-2xl font-semibold tracking-tight mt-1">Notes-page questions</h1>
      <p className="text-[14px] text-muted-foreground mt-1.5 leading-relaxed max-w-[70ch]">
        The final's second section hands you a page or two from the post-lecture notes and asks one or
        two questions about that material — about <strong className="text-foreground">ten such sets</strong>,
        covering <strong className="text-foreground">Parts 1 through 11 only</strong>. It is not a test of
        memorised formulas or code. The page is in front of you; the question is whether you can read it
        and say what is going on.
      </p>

      <Panel className="p-5 mt-5">
        <div className="flex items-start gap-3">
          <PenLine className="size-4 text-blue shrink-0 mt-0.5" strokeWidth={1.75} />
          <div className="min-w-0">
            <SectionLabel className="mb-2">How to use these</SectionLabel>
            <p className="text-[13.5px] leading-relaxed text-muted-foreground">
              Read the page, then <strong className="text-foreground">write your answer out before
              revealing anything</strong>. The failure mode on this section is reading the model answer,
              thinking <em>yes, I knew that</em>, and never finding out whether you could have produced it
              under time pressure. Three minutes of writing beats twenty minutes of nodding.
            </p>
            <div className="grid sm:grid-cols-3 gap-3 mt-4">
              {[["~10", "sets on the real paper"], [`${NOTES_SETS.length} + ${NOTES_SETS_3.length}`, "practice sets here — a short bank, then 50 more, ranked"], ["Parts 1–11", "the only material in scope"]].map(([a, b]) => (
                <div key={b} className="rounded-md border bg-code-bg-light px-3.5 py-2.5">
                  <div className="text-[17px] font-semibold leading-none tabular-nums">{a}</div>
                  <div className="text-[12px] text-muted-foreground mt-1.5 leading-snug">{b}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Panel>

      <Panel className="p-5 mt-4">
        <div className="flex items-start gap-3">
          <ArrowLeftRight className="size-4 text-blue shrink-0 mt-0.5" strokeWidth={1.75} />
          <div className="min-w-0 flex-1">
            <SectionLabel className="mb-2">Looking for Section 1?</SectionLabel>
            <p className="text-[13.5px] leading-relaxed text-muted-foreground">
              The first section is multiple choice on <strong className="text-foreground">Parts 12 through
              16</strong> — yield curve models, PCA on yield curves, interest rate models, CAPM and
              portfolio optimization. Three practice papers and five refresher modules are on the
              Final page, alongside this one.
            </p>
            <Button asChild className="rounded-md bg-blue-bright hover:bg-blue mt-3.5">
              <a href="#/final" data-act="open-final">Go to the Final page <ArrowRight className="size-3.5" /></a>
            </Button>
          </div>
        </div>
      </Panel>

      <div className="flex items-center gap-2.5 mt-7 mb-3">
        <FileText className="size-4 text-blue" strokeWidth={1.75} />
        <h2 className="text-[15px] font-semibold">{NOTES_SETS.length} practice sets</h2>
        <span className="label-mono text-muted-foreground">
          · all {Object.keys(byPart).length} Parts · {NOTES_SETS.reduce((n, s) => n + s.questions.length, 0)} questions
        </span>
      </div>

      <div className="grid gap-4">
        {NOTES_SETS.map((s, i) => <Set key={s.id} set={s} n={i + 1} />)}
      </div>

      <RankedBank />


      <p className="text-[12.5px] text-muted-foreground leading-relaxed max-w-[70ch] mt-6">
        <Clock3 className="size-3 inline mr-1 -mt-0.5" />
        Both sections are handed out together and you have the full 180 minutes across both, so budget
        deliberately — there is no enforced break between them, which means it is entirely possible to
        spend too long here and arrive at the multiple choice with ten minutes left.
      </p>
    </div>
  );
}
