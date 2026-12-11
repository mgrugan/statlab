/* One reproduced notes page plus its questions — the unit both Section 2
   pages are built out of. Notes.jsx shows the short first bank; Bank.jsx
   shows the ranked fifty. Kept here so the two pages cannot drift apart. */
import { useState, useMemo } from "react";
import katex from "katex";
import { Eye, ChevronDown, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Panel, SectionLabel } from "@/components/shared";
import { Rich } from "@/components/Math";
import { NOTES_FIGS } from "@/data/finance/notes_figs";
import { NOTES_SHOTS } from "@/data/finance/notes_shots";
import { bandOf } from "@/data/finance/notes_sets3";
import { markGloss, GlossCard } from "@/components/Gloss";
import NotesFigure from "@/components/NotesFigure";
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
  const { out, found } = useMemo(() => {
    const m = markGloss(html);
    return { out: mathify(m.out), found: m.found };
  }, [html]);
  const [open, setOpen] = useState([]);
  const [all, setAll] = useState(false);

  const click = (e) => {
    const b = e.target.closest?.("[data-gloss]");
    if (!b) return;
    const k = b.dataset.gloss;
    setOpen((cur) => (cur.includes(k) ? cur.filter((x) => x !== k) : [...cur, k]));
  };
  const shown = all ? found : found.filter((k) => open.includes(k));

  return (
    <div>
      <div
        onClick={click}
        className="text-[14px] leading-[1.75] [&_p]:mt-2.5 [&_p:first-child]:mt-0 [&_ul]:list-disc [&_ul]:ml-5 [&_ul]:mt-2.5 [&_ul]:grid [&_ul]:gap-2 [&_b]:font-semibold [&_b]:text-foreground [&_i]:italic [&_.gloss]:underline [&_.gloss]:decoration-dotted [&_.gloss]:underline-offset-[3px] [&_.gloss]:decoration-blue-bright/70 [&_.gloss]:text-left [&_.gloss]:cursor-help hover:[&_.gloss]:bg-blue-tint [&_.gloss]:rounded-[3px] [&_.gloss]:px-[1px]"
        dangerouslySetInnerHTML={{ __html: out }}
      />

      {found.length > 0 && (
        <div className="mt-3.5 pt-3 border-t">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[12px] text-muted-foreground">
              {found.length} term{found.length === 1 ? "" : "s"} above are tappable — tap any one for
              a one-line refresher on what it is and what it tells you.
            </p>
            <button
              type="button"
              data-act="gloss-all"
              onClick={() => { setAll((v) => !v); setOpen([]); }}
              className="label-mono text-[10px] rounded-md border px-2 py-1 shrink-0 hover:bg-muted"
            >
              {all ? "hide all" : "show all"}
            </button>
          </div>
          {shown.length > 0 && (
            <div className="grid gap-2 mt-2.5">
              {shown.map((k) => (
                <GlossCard key={k} k={k} onClose={() => { setAll(false); setOpen((c) => c.filter((x) => x !== k)); }} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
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

export default function NotesSet({ set, n }) {
  const [open, setOpen] = useState({});
  const [brief, setBrief] = useState({});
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
            {/* Two stages on purpose. The one-liner is the answer you would
                give if someone stopped you in a corridor; the long one is what
                earns the marks. Reveal the short one first and check you had
                at least that much before reading further. */}
            <div className="flex flex-wrap gap-2 mt-3">
              {q.short && (
                <Button
                  size="sm" variant="outline"
                  data-act={`short-${set.id}-${i}`}
                  onClick={() => setBrief((o) => ({ ...o, [i]: !o[i] }))}
                  className="rounded-md bg-card"
                >
                  {brief[i] ? <ChevronDown className="size-3.5" /> : <Zap className="size-3.5" />}
                  {brief[i] ? "Hide the one-liner" : "One-sentence answer"}
                </Button>
              )}
              <Button
                size="sm" variant="outline"
                data-act={`reveal-${set.id}-${i}`}
                onClick={() => setOpen((o) => ({ ...o, [i]: !o[i] }))}
                className="rounded-md bg-card"
              >
                {open[i] ? <ChevronDown className="size-3.5" /> : <Eye className="size-3.5" />}
                {open[i] ? "Hide the full answer" : "Show what a strong answer contains"}
              </Button>
            </div>

            {q.short && (brief[i] || open[i]) && (
              <div className="mt-3.5 rounded-md border-l-2 border-emerald bg-emerald-soft/35 px-3.5 py-2.5">
                <SectionLabel className="text-emerald-deep mb-1">In one sentence</SectionLabel>
                <p className="text-[14px] leading-relaxed"><Rich text={q.short} /></p>
              </div>
            )}

            {open[i] && (
              <div className="mt-3.5 pt-3.5 border-t">
                <SectionLabel className="text-emerald-deep mb-2">The full answer</SectionLabel>
                <Model html={q.model} />
              </div>
            )}
          </div>
        ))}
      </div>
    </Panel>
  );
}