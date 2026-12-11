import { useEffect, useMemo, useRef, useState } from "react";
import {
  Clock3, Flag, ArrowRight, RotateCcw, FileText, Trophy, BookOpenCheck,
  ScrollText, CalendarClock, MapPin, ListChecks, BookOpen, ListOrdered } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Panel, SectionLabel } from "@/components/shared";
import { Rich } from "@/components/Math";
import { GlossTray } from "@/components/Gloss";
import Figure from "@/components/ExamFigure";
import { SECTION1_PAPERS } from "@/data/finance/final_s1";
import { FINANCE_MODULES_4 } from "@/data/finance/modules4";
import { NOTES_SETS } from "@/data/finance/notes_sets";
import { NOTES_SETS_3 } from "@/data/finance/notes_sets3";
import { EXPLAINERS } from "@/data/finance/explainers";
import { recordExam, useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

const paperById = (id) => SECTION1_PAPERS.find((p) => p.id === id) || SECTION1_PAPERS[0];

function fmt(secs) {
  const m = Math.floor(Math.max(0, secs) / 60);
  const s = Math.max(0, secs) % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

/* ---------------- one question ---------------- */
function Question({ q, n, picked, onPick, review, figures }) {
  const mod = FINANCE_MODULES_4.find((m) => m.id === q.ref);
  return (
    <Panel className="p-5 md:p-6 min-w-0" data-q={q.id}>
      <div className="flex items-start gap-3">
        <span className={cn(
          "grid place-items-center size-7 shrink-0 rounded-md label-mono mt-0.5",
          review
            ? (picked === q.answer ? "bg-emerald-soft text-emerald-deep" : "bg-[#ffdad6] text-destructive")
            : picked != null ? "bg-blue-bright text-white" : "bg-muted text-muted-foreground",
        )}>
          {n}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[15px] leading-relaxed"><Rich text={q.q} /></p>
          {q.fig && <Figure name={q.fig} figures={figures || {}} />}

          <div className="grid gap-2 mt-3.5">
            {q.choices.map((c, i) => {
              const isAnswer = i === q.answer;
              const isPicked = i === picked;
              return (
                <button
                  key={i}
                  data-choice={i}
                  disabled={review}
                  onClick={() => onPick(i)}
                  className={cn(
                    "text-left text-[14px] rounded-md border px-3.5 py-2.5 flex items-start gap-2.5 transition-colors duration-150",
                    !review && isPicked && "bg-blue-tint border-blue-bright",
                    !review && !isPicked && "bg-card hover:bg-muted cursor-pointer",
                    review && isAnswer && "bg-emerald-soft border-emerald/40",
                    review && isPicked && !isAnswer && "bg-[#ffdad6]/60 border-destructive/40",
                    review && !isAnswer && !isPicked && "bg-card opacity-60",
                  )}
                >
                  <span className={cn(
                    "label-mono shrink-0 mt-0.5",
                    review && isAnswer ? "text-emerald-deep"
                      : review && isPicked ? "text-destructive"
                      : isPicked ? "text-blue" : "text-muted-foreground",
                  )}>
                    {review && isAnswer ? "✓" : review && isPicked ? "✗" : String.fromCharCode(97 + i) + "."}
                  </span>
                  <span><Rich text={c} /></span>
                </button>
              );
            })}
          </div>

          {review && (
            <div className="mt-3.5 rounded-md border bg-code-bg-light px-4 py-3">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <SectionLabel className={picked === q.answer ? "text-emerald-deep" : "text-blue"}>
                  {picked === q.answer ? "Correct" : picked == null ? "Left blank" : "Incorrect"}
                </SectionLabel>
                <span className="label-mono text-muted-foreground">· {q.topic}</span>
              </div>
              <p className="text-[13.5px] leading-relaxed"><Rich text={q.why} /></p>
              <GlossTray text={q.why} />
              {mod && (
                <a href={`#/lesson?id=${q.ref}`}
                   className="inline-flex items-center gap-1 text-[12.5px] font-medium text-blue hover:underline mt-2">
                  Refresher: {mod.part} — {mod.title} <ArrowRight className="size-3" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </Panel>
  );
}

/* ---------------- the hub ---------------- */
function Hub({ onStart, onReview, progress }) {
  const bests = progress.exams || {};
  const qCount = SECTION1_PAPERS.reduce((n, p) => n + p.questions.length, 0);

  return (
    <div className="max-w-[880px] min-w-0">
      <SectionLabel className="text-blue">36-466/666 · Statistical Methods in Finance</SectionLabel>
      <h1 className="text-2xl font-semibold tracking-tight mt-1">The final exam</h1>

      <div className="grid sm:grid-cols-3 gap-3 mt-4">
        {[
          [CalendarClock, "Friday 11 December", "8:30 – 11:30 AM"],
          [MapPin, "Margaret Morrison 103", "the Mary Breed Auditorium"],
          [Clock3, "180 minutes", "both sections, no enforced break"],
        ].map(([Icon, a, b]) => (
          <div key={a} className="rounded-md border bg-card px-4 py-3 flex items-start gap-2.5">
            <Icon className="size-4 text-blue shrink-0 mt-0.5" strokeWidth={1.75} />
            <div className="min-w-0">
              <div className="text-[13.5px] font-semibold leading-snug">{a}</div>
              <div className="text-[12px] text-muted-foreground mt-0.5 leading-snug">{b}</div>
            </div>
          </div>
        ))}
      </div>

      <p className="text-[14px] text-muted-foreground mt-5 leading-relaxed max-w-[72ch]">
        The paper has <strong className="text-foreground">two sections, handed out together</strong>. Both
        are below. You get the full 180 minutes across both, so budget deliberately — nothing stops you
        spending two hours on Section 2 and meeting the multiple choice with ten minutes left.
      </p>

      {/* ---------- refreshers ---------- */}
      <div className="flex items-center gap-2.5 mt-7 mb-1">
        <BookOpen className="size-4 text-blue" strokeWidth={1.75} />
        <h2 className="text-[15px] font-semibold">Learn Parts 12–16</h2>
        <span className="label-mono text-muted-foreground">· do this before Section 1</span>
      </div>
      <p className="text-[13.5px] text-muted-foreground leading-relaxed max-w-[72ch] mb-4">
        Each one opens with the <strong className="text-foreground">full lecture as a film</strong> — narrated,
        with every formula built up on screen — and then the same material in writing, closing with the lines
        worth carrying into the exam. They assume no prior exposure. Together the films run about
        <strong className="text-foreground"> 100 minutes</strong>.
      </p>
      <div className="grid sm:grid-cols-2 gap-3">
        {FINANCE_MODULES_4.map((m) => {
          return (
            <a key={m.id} href={`#/lesson?id=${m.id}`} data-act={`module-${m.id}`}
               className="rounded-lg border bg-card px-4 py-3.5 hover:bg-muted transition-colors duration-150 min-w-0">
              <div className="flex items-baseline gap-2.5">
                <span className="label-mono text-blue shrink-0">{m.part}</span>
                <span className="label-mono text-muted-foreground shrink-0 ml-auto tabular-nums">
                  {EXPLAINERS[m.id] ? `film ${Math.round(EXPLAINERS[m.id].duration / 60)} min` : `${m.minutes} min`}
                </span>
              </div>
              <div className="text-[14.5px] font-semibold mt-1">{m.title}</div>
              <p className="text-[12.5px] text-muted-foreground mt-1 leading-snug line-clamp-2">{m.summary}</p>
            </a>
          );
        })}
      </div>

      {/* ---------- Section 1 ---------- */}
      <div className="flex items-center gap-2.5 mt-9 mb-1">
        <span className="grid place-items-center size-7 shrink-0 rounded-md bg-blue-bright text-white label-mono">1</span>
        <h2 className="text-[17px] font-semibold">Multiple choice · Parts 12–16</h2>
      </div>
      <p className="text-[13.5px] text-muted-foreground leading-relaxed max-w-[72ch] mb-4 pl-[38px]">
        The material <strong className="text-foreground">neither midterm covered</strong>: yield curve
        models, PCA on yield curves, interest rate models, CAPM and portfolio optimization. The professor
        says the style will be <em>much like the questions from the two midterms</em>, so these papers are
        written to exactly those rules. <strong className="text-foreground">Paper D is entirely code</strong> —
        every question hands you a chunk from the notebooks and asks what it does.
      </p>

      <div className="grid gap-3">
        {SECTION1_PAPERS.map((p, i) => {
          const b = bests[p.id];
          const pct = b ? Math.round((b.score / b.total) * 100) : null;
          return (
            <Panel key={p.id} className="p-5" data-paper={p.id}>
              <div className="flex flex-wrap items-start gap-4">
                <span className={cn(
                  "grid place-items-center size-10 shrink-0 rounded-md",
                  b && b.score === b.total ? "bg-emerald text-white" : "bg-blue-tint text-blue",
                )}>
                  {b && b.score === b.total ? <Trophy className="size-5" /> : <FileText className="size-5" />}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-[16px] font-semibold">{p.meta.title}</h3>
                  <p className="text-[13px] text-muted-foreground mt-0.5">
                    {p.questions.length} questions · {p.meta.minutes} minutes · Parts 12 to 16
                  </p>
                  <p className="text-[12.5px] mt-1.5 tabular-nums">
                    {b ? (
                      <span className={cn(pct >= 80 ? "text-emerald-deep" : pct >= 60 ? "text-amber" : "text-destructive")}>
                        Best {b.score}/{b.total} ({pct}%) · {b.attempts} attempt{b.attempts > 1 ? "s" : ""}
                      </span>
                    ) : (
                      <span className="text-muted-foreground">Not attempted yet</span>
                    )}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {b?.last && (
                    <Button onClick={() => onReview(p.id)} data-act={`review-${p.id}`}
                            variant="outline" className="rounded-md bg-card">
                      <BookOpenCheck className="size-3.5" /> Review
                    </Button>
                  )}
                  <Button onClick={() => onStart(p.id)} data-act={`begin-${p.id}`}
                          className={cn("rounded-md", i === 0 ? "bg-slate-deep hover:bg-navy" : "bg-blue-bright hover:bg-blue")}>
                    {b ? "Retake" : "Begin"} <ArrowRight className="size-3.5" />
                  </Button>
                </div>
              </div>
            </Panel>
          );
        })}
      </div>

      {/* ---------- Section 2 ---------- */}
      <div className="flex items-center gap-2.5 mt-8 mb-1">
        <span className="grid place-items-center size-7 shrink-0 rounded-md bg-blue-bright text-white label-mono">2</span>
        <h2 className="text-[17px] font-semibold">Notes pages, written answers · Parts 1–11</h2>
      </div>
      <p className="text-[13.5px] text-muted-foreground leading-relaxed max-w-[72ch] mb-4 pl-[38px]">
        About <strong className="text-foreground">ten sets</strong>, each giving you a page or two from
        the post-lecture notes and then one or two questions on that material. Nothing is memorised: the
        page is in front of you, and the question is whether you can read it and say what is going on.
      </p>

      <Panel className="p-5">
        <div className="flex flex-wrap items-start gap-4">
          <span className="grid place-items-center size-10 shrink-0 rounded-md bg-blue-tint text-blue">
            <ScrollText className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="text-[16px] font-semibold">Notes-page questions</h3>
            <p className="text-[13px] text-muted-foreground mt-0.5">
              {NOTES_SETS.length} sets · {NOTES_SETS.reduce((n, s) => n + s.questions.length, 0)} questions ·
              reproduced pages, with a model answer behind each reveal
            </p>
            <p className="text-[12.5px] text-muted-foreground mt-1.5">
              Two of the sets reproduce the professor's own worked examples from the 1 and 3 December lectures.
            </p>
          </div>
          <Button asChild className="rounded-md bg-blue-bright hover:bg-blue shrink-0">
            <a href="#/notes" data-act="open-notes">Open Section 2 <ArrowRight className="size-3.5" /></a>
          </Button>
        </div>
      </Panel>

      <Panel className="p-5 mt-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <span className="grid place-items-center size-10 shrink-0 rounded-lg bg-blue-tint text-blue">
            <ListOrdered className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="text-[16px] font-semibold">The ranked fifty</h3>
            <p className="text-[13px] text-muted-foreground mt-0.5">
              {NOTES_SETS_3.length} further sets · {NOTES_SETS_3.reduce((n, s) => n + s.questions.length, 0)} questions ·
              same scope, ordered by how likely each page is to be the one handed out
            </p>
            <p className="text-[12.5px] text-muted-foreground mt-1.5">
              Grouped into five bands you can filter. If you have one evening, the eight in Near-certain are where it goes.
            </p>
          </div>
          <Button asChild variant="outline" className="rounded-md bg-card shrink-0">
            <a href="#/bank" data-act="open-bank">Open the ranked fifty <ArrowRight className="size-3.5" /></a>
          </Button>
        </div>
      </Panel>

      <Panel className="p-5 mt-5">
        <div className="flex items-start gap-3">
          <ListChecks className="size-4 text-blue shrink-0 mt-0.5" strokeWidth={1.75} />
          <div className="min-w-0">
            <SectionLabel className="mb-2">What the rules actually say</SectionLabel>
            <ul className="grid gap-2 text-[13.5px] leading-relaxed list-disc ml-5 text-muted-foreground">
              <li className="pl-1">
                <strong className="text-foreground">No notes, computer or calculator</strong> for either section.
              </li>
              <li className="pl-1">
                Section 1 covers <strong className="text-foreground">Parts 12 and beyond</strong>; Section 2
                covers <strong className="text-foreground">Parts 1 through 11, inclusive</strong>. Neither
                strays into the other's material.
              </li>
              <li className="pl-1">
                Section 2 is <strong className="text-foreground">not about memorising formulas or code</strong> —
                if you understood the lectures, the page supplies the details and you describe what is going on.
              </li>
              <li className="pl-1">
                Both sections are given out at the start and there is no break between them.
              </li>
            </ul>
            <p className="text-[12.5px] text-muted-foreground mt-3.5 leading-relaxed">
              Section 1 practice here is {SECTION1_PAPERS.length} papers, {qCount} original questions, built
              from Lectures 19–23 (12 November – 3 December). No question appears on two papers, each paper
              covers all five Parts in the same proportions, and every question links to the refresher that
              covers it when you review.
            </p>
          </div>
        </div>
      </Panel>
    </div>
  );
}

/* ---------------- main ---------------- */
export default function Final({ id }) {
  const progress = useProgress();
  const [paperId, setPaperId] = useState(() => (SECTION1_PAPERS.some((p) => p.id === id) ? id : null));
  const paper = paperById(paperId);
  const { meta: META, questions: QS } = paper;

  const [phase, setPhase] = useState("hub");        // hub | taking | review
  const [answers, setAnswers] = useState({});
  const [left, setLeft] = useState(META.minutes * 60);
  const timer = useRef(null);

  const score = useMemo(
    () => QS.reduce((s, q) => s + (answers[q.id] === q.answer ? 1 : 0), 0),
    [answers, QS],
  );
  const answered = Object.keys(answers).length;

  useEffect(() => {
    if (phase !== "taking") return;
    timer.current = setInterval(() => {
      setLeft((v) => {
        if (v <= 1) { clearInterval(timer.current); setPhase("review"); return 0; }
        return v - 1;
      });
    }, 1000);
    return () => clearInterval(timer.current);
  }, [phase]);

  const submittedRef = useRef(false);
  useEffect(() => {
    if (phase === "review" && !submittedRef.current) {
      submittedRef.current = true;
      recordExam(score, QS.length, paper.id, answers);
    }
  }, [phase, score]);

  const start = (pick) => {
    if (pick) setPaperId(pick);
    setAnswers({});
    setLeft(paperById(pick || paperId).meta.minutes * 60);
    submittedRef.current = false;
    setPhase("taking");
  };

  const reviewSaved = (pick) => {
    const saved = progress.exams?.[pick]?.last;
    if (!saved) return;
    setPaperId(pick);
    setAnswers(saved.answers || {});
    setLeft(0);
    submittedRef.current = true;
    setPhase("review");
  };

  if (phase === "hub") {
    return <Hub onStart={start} onReview={reviewSaved} progress={progress} />;
  }

  const review = phase === "review";
  const savedTs = review ? progress.exams?.[paper.id]?.last?.t : null;
  const savedAt = savedTs
    ? new Date(savedTs).toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })
    : null;

  /* by-Part breakdown, so a weak Part is obvious at a glance */
  const byPart = QS.reduce((acc, q) => {
    const part = FINANCE_MODULES_4.find((m) => m.id === q.ref)?.part || "Other";
    acc[part] = acc[part] || { right: 0, total: 0 };
    acc[part].total++;
    if (answers[q.id] === q.answer) acc[part].right++;
    return acc;
  }, {});

  return (
    <div className="max-w-[820px]">
      <div className="sticky top-14 z-10 -mx-4 md:-mx-8 px-4 md:px-8 py-3 bg-background/95 backdrop-blur border-b mb-5">
        <div className="flex flex-wrap items-center gap-3">
          <span className="label-mono text-muted-foreground shrink-0" data-paper>{META.title}</span>
          {review ? (
            <>
              <span className="text-[15px] font-semibold tabular-nums">
                {score} / {QS.length}
                <span className="text-muted-foreground font-normal ml-1.5">
                  ({Math.round(score / QS.length * 100)}%)
                </span>
              </span>
              {savedAt && (
                <span className="text-[12.5px] text-muted-foreground hidden sm:inline" data-attempt-at>
                  attempt of {savedAt}
                </span>
              )}
              <span className="flex-1" />
              <Button onClick={() => start(paper.id)} size="sm" variant="outline"
                      className="rounded-md bg-card" data-act="retake">
                <RotateCcw className="size-3.5" /> Retake
              </Button>
              <Button onClick={() => { setPhase("hub"); setPaperId(null); }} size="sm"
                      className="rounded-md bg-blue-bright hover:bg-blue" data-act="back-to-hub">
                Back to the final
              </Button>
            </>
          ) : (
            <>
              <span className={cn(
                "flex items-center gap-1.5 text-[15px] font-semibold tabular-nums",
                left < 300 ? "text-destructive" : "",
              )} data-timer>
                <Clock3 className="size-4" /> {fmt(left)}
              </span>
              <span className="text-[13px] text-muted-foreground tabular-nums">
                {answered} / {QS.length} answered
              </span>
              <span className="flex-1" />
              <Button onClick={() => setPhase("review")} size="sm"
                      className="rounded-md bg-slate-deep hover:bg-navy" data-act="submit">
                <Flag className="size-3.5" /> Submit
              </Button>
            </>
          )}
        </div>
      </div>

      {review && (
        <Panel className="p-5 mb-5">
          <SectionLabel className="mb-3">Breakdown by Part</SectionLabel>
          <div className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5">
            {Object.entries(byPart).map(([part, v]) => (
              <div key={part} className="flex items-center justify-between text-[13.5px] py-0.5">
                <span>{part}</span>
                <span className={cn(
                  "tabular-nums font-medium",
                  v.right === v.total ? "text-emerald-deep" : v.right / v.total < 0.6 ? "text-destructive" : "",
                )}>
                  {v.right}/{v.total}
                </span>
              </div>
            ))}
          </div>
        </Panel>
      )}

      <div className="grid gap-4">
        {QS.map((q, i) => (
          <Question
            key={q.id}
            q={q}
            figures={paper.figures}
            n={i + 1}
            picked={answers[q.id] ?? null}
            review={review}
            onPick={(c) => setAnswers((a) => ({ ...a, [q.id]: c }))}
          />
        ))}
      </div>

      {!review && (
        <div className="flex justify-end mt-6">
          <Button onClick={() => setPhase("review")} className="rounded-md bg-slate-deep hover:bg-navy">
            <Flag className="size-3.5" /> Submit section
          </Button>
        </div>
      )}
    </div>
  );
}
