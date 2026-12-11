/* Section 2, the ranked bank — its own page, deliberately separate from the
   short first bank on #/notes. Fifty notes-page sets ordered by how likely
   the page is to be the one handed out, grouped into bands and filterable,
   because fifty sets read end to end is not a study plan. */
import { useState } from "react";
import { ListOrdered, ArrowLeftRight, ArrowRight, Target, Clock3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Panel, SectionLabel } from "@/components/shared";
import { NOTES_SETS } from "@/data/finance/notes_sets";
import { NOTES_SETS_3, BANDS, bandOf } from "@/data/finance/notes_sets3";
import NotesSet from "@/components/NotesSet";
import { cn } from "@/lib/utils";

const QUESTIONS = NOTES_SETS_3.reduce((n, s) => n + s.questions.length, 0);
const PARTS = [...new Set(NOTES_SETS_3.map((s) => s.part))].length;

export default function Bank() {
  const [bands, setBands] = useState(() => BANDS.map((b) => b.key));
  const toggle = (k) =>
    setBands((cur) => (cur.includes(k) ? cur.filter((x) => x !== k) : [...cur, k]));

  const shown = NOTES_SETS_3.filter((s) => bands.includes(bandOf(s.rank).key));
  const counts = BANDS.reduce((a, b) => ((a[b.key] = 0), a), {});
  for (const s of NOTES_SETS_3) counts[bandOf(s.rank).key] += 1;

  /* where each band starts inside the filtered list, so headers land right */
  const headerAt = {};
  shown.forEach((s, i) => {
    const k = bandOf(s.rank).key;
    if (!(k in headerAt)) headerAt[k] = i;
  });

  return (
    <div className="max-w-[880px] min-w-0" data-page="bank">
      <SectionLabel className="text-blue">36-466/666 · Final, Section 2</SectionLabel>
      <h1 className="text-2xl font-semibold tracking-tight mt-1">The ranked fifty</h1>
      <p className="text-[14px] text-muted-foreground mt-1.5 leading-relaxed max-w-[70ch]">
        Fifty more notes-page sets, over and above the {NOTES_SETS.length} on the Notes page, and
        ordered <strong className="text-foreground">most to least likely to be the page he actually
        hands out</strong>. Same format as the real thing: a page or two from the post-lecture
        notes, then one or two questions about it. Parts 1 through 11 only.
      </p>

      <Panel className="p-5 mt-5">
        <div className="flex items-start gap-3">
          <Target className="size-4 text-blue shrink-0 mt-0.5" strokeWidth={1.75} />
          <div className="min-w-0 flex-1">
            <SectionLabel className="mb-2">How the ranking was made</SectionLabel>
            <p className="text-[13.5px] leading-relaxed text-muted-foreground max-w-[72ch]">
              Three things. Whether the page carries a{" "}
              <strong className="text-foreground">figure, an output block or an Exercise</strong> —
              both of his own published examples did, and a page of pure derivation does not read
              like an exam page. Whether it sits on the{" "}
              <strong className="text-foreground">spine of the course</strong>, which is the
              lognormal model, its four deficiencies, and a model built to repair each one. And how
              central the result is. It is a judgement, not a leak — work down from the top and stop
              when you run out of time.
            </p>

            <div className="grid sm:grid-cols-3 gap-3 mt-4">
              {[["~10", "sets on the real paper"], [`${NOTES_SETS_3.length}`, `ranked sets here, ${QUESTIONS} questions`], [`${PARTS} Parts`, "Parts 1–11, the whole of Section 2"]].map(([a, b]) => (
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
        <SectionLabel className="mb-2.5">Show which bands</SectionLabel>
        <div className="flex flex-wrap gap-2">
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
          {" "}If you have one evening left, the eight in <strong className="text-foreground">Near-certain</strong> are where it goes.
        </p>
      </Panel>

      <Panel className="p-5 mt-4">
        <div className="flex items-start gap-3">
          <ArrowLeftRight className="size-4 text-blue shrink-0 mt-0.5" strokeWidth={1.75} />
          <div className="min-w-0 flex-1">
            <SectionLabel className="mb-2">The other two banks</SectionLabel>
            <p className="text-[13.5px] leading-relaxed text-muted-foreground">
              <strong className="text-foreground">Notes</strong> holds the first {NOTES_SETS.length} sets,
              including his two published examples — a shorter pass over the same scope.{" "}
              <strong className="text-foreground">Final</strong> holds Section 1, the multiple choice
              on Parts 12 through 16.
            </p>
            <div className="flex flex-wrap gap-2.5 mt-3.5">
              <Button asChild variant="outline" className="rounded-md bg-card">
                <a href="#/notes" data-act="open-notes">Notes — first {NOTES_SETS.length} sets</a>
              </Button>
              <Button asChild className="rounded-md bg-blue-bright hover:bg-blue">
                <a href="#/final" data-act="open-final">Section 1 <ArrowRight className="size-3.5" /></a>
              </Button>
            </div>
          </div>
        </div>
      </Panel>

      <div className="flex items-center gap-2.5 mt-7 mb-3">
        <ListOrdered className="size-4 text-blue" strokeWidth={1.75} />
        <h2 className="text-[15px] font-semibold">{shown.length} sets</h2>
        <span className="label-mono text-muted-foreground">
          · ranked 1 to {NOTES_SETS_3.length}
        </span>
      </div>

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
              <NotesSet set={s} n={s.rank} />
            </div>
          );
        })}
      </div>

      <p className="text-[12.5px] text-muted-foreground leading-relaxed max-w-[70ch] mt-6">
        <Clock3 className="size-3 inline mr-1 -mt-0.5" />
        Write your answer out before revealing anything. The failure mode on this section is reading
        a model answer, thinking <em>yes, I knew that</em>, and never finding out whether you could
        have produced it under time pressure.
      </p>
    </div>
  );
}
