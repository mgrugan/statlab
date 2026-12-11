import { FileText, Clock3, ArrowLeftRight, ArrowRight, PenLine, ListOrdered } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Panel, SectionLabel } from "@/components/shared";
import { NOTES_SETS } from "@/data/finance/notes_sets";
import { NOTES_SETS_3 } from "@/data/finance/notes_sets3";
import NotesSet from "@/components/NotesSet";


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
              {[["~10", "sets on the real paper"], [`${NOTES_SETS.length}`, "sets on this page, including his two published examples"], ["Parts 1–11", "the only material in scope"]].map(([a, b]) => (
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
        {NOTES_SETS.map((s, i) => <NotesSet key={s.id} set={s} n={i + 1} />)}
      </div>

      <Panel className="p-5 mt-6">
        <div className="flex items-start gap-3">
          <ListOrdered className="size-4 text-blue shrink-0 mt-0.5" strokeWidth={1.75} />
          <div className="min-w-0 flex-1">
            <SectionLabel className="mb-2">Finished these?</SectionLabel>
            <p className="text-[13.5px] leading-relaxed text-muted-foreground">
              There is a second, larger bank on its own page:{" "}
              <strong className="text-foreground">{NOTES_SETS_3.length} further sets</strong>, over the
              same Parts 1 to 11, ordered most to least likely to be the page he hands out and grouped
              into bands you can filter. Start at the top of it.
            </p>
            <Button asChild className="rounded-md bg-blue-bright hover:bg-blue mt-3.5">
              <a href="#/bank" data-act="open-bank">
                Go to the ranked fifty <ArrowRight className="size-3.5" />
              </a>
            </Button>
          </div>
        </div>
      </Panel>

      <p className="text-[12.5px] text-muted-foreground leading-relaxed max-w-[70ch] mt-6">
        <Clock3 className="size-3 inline mr-1 -mt-0.5" />
        Both sections are handed out together and you have the full 180 minutes across both, so budget
        deliberately — there is no enforced break between them, which means it is entirely possible to
        spend too long here and arrive at the multiple choice with ten minutes left.
      </p>
    </div>
  );
}
