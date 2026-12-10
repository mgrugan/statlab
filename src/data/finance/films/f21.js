/* f21 — Part 14: Interest Rate Models (full lecture) */

import { PALETTE as P, linspace, normals, rng, clamp01, easeOut, normPdf } from "@/lib/anim";
import { compile, title, jargon, points, formula, derive, plot, code, recap } from "@/lib/scenes";

const D = (() => {
  /* a Brownian path, with the restart-at-s picture */
  const bm = (seed, n = 400, dt = 1 / 100) => {
    const g = normals(seed); const p = [[0, 0]];
    for (let i = 1; i <= n; i++) p.push([i * dt, p[i - 1][1] + Math.sqrt(dt) * g()]);
    return p;
  };
  const path = bm(7);
  const sIdx = 180, sT = path[sIdx][0], sZ = path[sIdx][1];
  /* the conditional density at a later time t, N(z_s, t-s), drawn sideways */
  const tT = 3.4, sd = Math.sqrt(tT - sT);
  const cond = linspace(sZ - 3.4 * sd, sZ + 3.4 * sd, 120)
    .map((z) => [z, normPdf((z - sZ) / sd) / sd]);

  /* Vasicek paths: same seed, different kappa -- showing mean reversion speed */
  const vas = (kappa, seed, sigma = 0.9, rbar = 3.5, r0 = 6.2, n = 520, dt = 1 / 52) => {
    const g = normals(seed); const p = [[0, r0]]; let r = r0;
    for (let i = 1; i <= n; i++) {
      r += kappa * (rbar - r) * dt + sigma * Math.sqrt(dt) * g();
      p.push([i * dt, r]);
    }
    return p;
  };
  const vSlow = vas(0.19, 21);
  const vFast = vas(2.6, 21);

  /* Vasicek going negative, vs CIR staying positive, from a low start */
  const vasLow = (() => {
    const g = normals(55); const p = [[0, 0.55]]; let r = 0.55;
    for (let i = 1; i <= 420; i++) { r += 0.5 * (1.2 - r) / 52 + 0.42 * Math.sqrt(1 / 52) * g(); p.push([i / 52, r]); }
    return p;
  })();
  const cirLow = (() => {
    const g = normals(55); const p = [[0, 0.55]]; let r = 0.55;
    for (let i = 1; i <= 420; i++) {
      r += 0.5 * (1.2 - r) / 52 + 0.42 * Math.sqrt(Math.max(r, 0)) * Math.sqrt(1 / 52) * g();
      r = Math.max(r, 0.0001); p.push([i / 52, r]);
    }
    return p;
  })();

  /* the diffusion magnitude sigma*sqrt(r) against r */
  const sqrtR = linspace(0, 6, 140).map((r) => [r, 0.42 * Math.sqrt(r)]);
  const constR = linspace(0, 6, 140).map((r) => [r, 0.42 * Math.sqrt(3.5)]);

  /* the TNX series, roughly as plotted in the notes (2012-2025) */
  const tnx = (() => {
    const g = normals(12); const p = []; let r = 1.95;
    const target = (x) => x < 3 ? 2.3 : x < 6 ? 2.1 : x < 8 ? 2.6 : x < 8.6 ? 0.8 : x < 10 ? 1.7 : 4.3;
    for (let i = 0; i <= 650; i++) {
      const x = i / 50;
      r += 0.09 * (target(x) - r) + 0.085 * g();
      p.push([2012 + x, Math.max(0.4, r)]);
    }
    return p;
  })();

  return { path, sT, sZ, tT, cond, sd, vSlow, vFast, vasLow, cirLow, sqrtR, constR, tnx };
})();

export default compile({
  id: "f21",
  title: "Interest Rate Models",
  blurb: "Continuous-time models for the short rate, built from scratch: transition densities, what the Markov property buys you, how a likelihood falls out of discrete observations, and the Vasicek and Cox-Ingersoll-Ross models with their one crucial difference.",
  takeaway: "A transition density characterises a continuous-time model and hands you the likelihood. Vasicek is Gaussian, tractable, and can go negative; CIR multiplies the diffusion by root-r, which keeps rates non-negative at the cost of that tractability.",
  data: D,
  scenes: [

    /* ================================================ 1. the problem */
    title({ n: 1, title: "Modelling the rate itself", tone: "slate", chapter: "Setting up",
      sub: "Part 12 described today's curve. This Part models how the rate evolves.",
      say: "Chapter one. In Part twelve we described the shape of today's yield curve. In this Part we model how the underlying rate evolves through time.", dur: 12 }),

    points({ dur: 30, heading: "What this Part is doing", tone: "slate", chapter: "Setting up",
      items: [
        "Continuous time models for interest rates, in particular for the **short rate**.",
        "Recall: the short rate is the rate at which money could be borrowed **at the present time, for a very short period of time**.",
        "For this reason it is sometimes referred to as the **instantaneous rate**.",
        "It also enables a more general discussion of **how such models can be characterised in continuous time** — which generalises well beyond interest rates.",
      ],
      say: "This Part will discuss the use of continuous time models for interest rates, in particular for the short rate. Recall that the short rate was defined as the rate at which money could be borrowed at the present time, for a very short period of time. For this reason it is sometimes referred to as the instantaneous rate — that is a second name for something you already know, and it does appear in questions. And there is a bonus. This discussion enables us to have a more general discussion about how such models can be characterised in continuous time. The machinery in this chapter is not really about interest rates at all; it would work for any continuously evolving quantity you only get to observe now and then. The reference throughout is Fergusson and Platen, two thousand and fifteen, in the Annals of Financial Economics." }),

    /* ================================================ 2. transition densities */
    title({ n: 2, title: "Transition densities", tone: "blue", chapter: "Transition densities",
      sub: "How to describe a process you only observe occasionally.",
      say: "Chapter two. Transition densities — the central idea of the Part.", dur: 9 }),

    jargon({ dur: 30, chapter: "Transition densities", term: "Transition density $p_X(s, x_s, t, x_t)$",
      plain: "If at time $s$ the value of the process is $x_s$, then the density at time $t$ is given by $p_X(s,x_s,t,x_t)$, where $s<t$.",
      formal: "It answers: given where I am now, where might I be later — as a full probability distribution, not a single number.",
      say: "One approach, following Fergusson and Platen, is to describe the transition density of the process. This density can be written as p X of s, x s, t, x t, where s is less than t, and it is interpreted as follows. If at time s the value of the process is x s, then the density at time t is given by p X of s, x s, t, x t. Read it as four slots. s and x s are where you are and when. t and x t are where you might end up and when. And the thing itself is a density — so it does not say where you will be, it gives the whole distribution of where you might be. Four arguments, because in general the answer can depend on the actual times, not only on the gap between them." }),

    points({ dur: 32, heading: "What its existence implies", tone: "blue", chapter: "Transition densities",
      items: [
        "The existence of a transition density implies a version of the **Markov property**:",
        "**Once you condition on the value of the process at time $s$, the distribution of $X_t$ is independent of where the process was prior to time $s$.**",
        "Look at the notation and it is forced: the density takes **only** $x_s$ — there is no slot for the path before $s$.",
        "In words: **the present screens off the past**. Knowing today's rate, yesterday's adds nothing.",
      ],
      say: "The existence of a transition density implies a version of the Markov property. Stated precisely: once you condition on the value of the process at time s, the distribution of X t is independent of where the process was prior to time s. And notice that this is forced by the notation itself. The density has four slots — s, x s, t, x t — and there is simply nowhere to put the path before time s. If writing the density that way is legitimate, the history must not matter. In plain words: the present screens off the past. If you know today's rate, knowing yesterday's as well adds nothing to your forecast of tomorrow. That is a real modelling assumption, and it is not always true in the world, but it is enormously convenient, as the next chapter shows." }),

    plot({ dur: 42, chapter: "Transition densities",
      caption: "**Brownian motion, as the worked example.** Condition on $Z(s)=z_s$ and the future is a fresh Brownian motion started there: $Z(t)\\mid z_s \\sim N(z_s,\\,t-s)$.",
      note: "the shaded density is $N(z_s,\\ t-s)$ — centred on where we are, spreading with elapsed time",
      say: "He sets this as an exercise: suppose Z t is a standard Brownian motion, argue that this process has the Markov property, and write out its transition density. Work it his way. Recall that standard Brownian motion has independent increments — Z at t four minus Z at t three is independent of Z at t two minus Z at t one, whenever the intervals do not overlap. This is a manifestation of the Markov property: once I condition on the value at a time, the behaviour in the future is independent of the past before it. Also recall that Z of t is normal with mean zero and variance t. Now the picture. We follow the path up to time s, where it has reached the value z s, marked in blue. If at time s the value is z s, this is like restarting the process at time s, but instead of the initial value being zero it is z s. So for t greater than s, Z of t will be normal with mean z s and variance t minus s. Hence the transition density is a normal density with mean z s and variance t minus s. Note both halves: it is centred on where we actually are, not on zero; and its spread grows with the elapsed time, not the absolute time.",
      draw({ ctx, W, H, t, dur, data, axes }) {
        const a = axes(ctx, { x: [0, 4.4], y: [-2.6, 2.6], W, H, pad: { l: 50, r: 120, t: 52, b: 46 } });
        a.grid(5, 4).frame();
        a.ticks({ xs: [0, 1, 2, 3, 4], ys: [-2, -1, 0, 1, 2] });
        a.hline(0, { color: P.grid, width: 1.2, dash: null });
        const kPath = clamp01((t - 0.8) / 7);
        const upto = Math.max(2, Math.round(data.path.length * 0.45 * easeOut(kPath)));
        a.line(data.path.slice(0, upto), { color: P.ink, width: 1.6 });
        if (t > 8) {
          a.vline(data.sT, { color: P.blue, width: 1.6 });
          a.dots([[data.sT, data.sZ]], { color: P.blue, r: 5 });
          a.chip("z_s", a.sx(data.sT) + 8, a.sy(data.sZ) - 16, { color: P.blue });
          a.note("s", a.sx(data.sT), a.B + 28, { align: "center", color: P.blue, weight: 700 });
        }
        if (t > 12) {
          const k = clamp01((t - 12) / 8);
          a.vline(data.tT, { color: P.emerald, width: 1.6 });
          a.note("t", a.sx(data.tT), a.B + 28, { align: "center", color: P.emerald, weight: 700 });
          /* density drawn sideways at time t */
          const scale = 70 * k;
          ctx.save();
          ctx.beginPath();
          data.cond.forEach(([z, d], i) => {
            const px = a.sx(data.tT) + d * scale, py = a.sy(z);
            i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
          });
          ctx.strokeStyle = P.emerald; ctx.lineWidth = 2.2; ctx.stroke();
          ctx.lineTo(a.sx(data.tT), a.sy(data.cond[data.cond.length - 1][0]));
          ctx.lineTo(a.sx(data.tT), a.sy(data.cond[0][0]));
          ctx.closePath();
          ctx.fillStyle = P.emeraldSoft; ctx.fill();
          ctx.restore();
          a.hline(data.sZ, { color: P.blue, width: 1.2, dash: [4, 4] });
          if (k > 0.6) a.chip("N(z_s, t−s)", a.sx(data.tT) + 78, a.sy(data.sZ), { color: P.emerald, bg: "rgba(0,164,114,0.12)" });
        }
      },
    }),

    /* ================================================ 3. likelihood */
    title({ n: 3, title: "From transition density to likelihood", tone: "emerald", chapter: "Likelihood",
      sub: "Why this is the right description to have.",
      say: "Chapter three. Why a transition density is exactly the description worth having — it hands you a likelihood.", dur: 10 }),

    points({ dur: 26, heading: "The practical problem", tone: "emerald", chapter: "Likelihood",
      items: [
        "Different interest rate models can be characterised by their **differing transition densities**.",
        "These will often **depend on unknown parameters**. Hence the transition density can be the **basis for writing out the likelihood function**.",
        "**Of course, we don't observe any process continuously.** Instead we have a sequence of observations in **discrete time**.",
        "Those discrete observations are the data used to estimate the parameters.",
      ],
      say: "Here is why this matters. Different interest rate models can be characterised by their differing transition densities — that is what distinguishes one model from another. And these densities will often depend on unknown parameters. Hence the transition density can be the basis for writing out the likelihood function. Then the practical obstacle. Of course, we don't observe any process continuously. Nobody has a record of the interest rate at every instant. Instead we have a sequence of observations in discrete time — daily closes, say. Those observations are the data used to estimate the parameters. So we need a likelihood for discretely sampled data from a continuously defined model, and the transition density is exactly what provides it, because it is defined for any gap." }),

    derive({ dur: 48, chapter: "Likelihood", heading: "His derivation, step by step",
      lines: [
        ["f(x_0, x_1, \\ldots, x_n) = f(x_n \\mid x_{n-1}, \\ldots, x_0)\\, f(x_{n-1}, \\ldots, x_0)", "the chain rule — always true, no assumptions"],
        ["= f(x_n \\mid x_{n-1})\\, f(x_{n-1}, \\ldots, x_0)", "by the Markov property: the earlier path drops out"],
        ["= f(x_n\\mid x_{n-1}) f(x_{n-1}\\mid x_{n-2}) \\cdots f(x_1\\mid x_0)\\, f(x_0)", "repeat all the way down"],
        ["f(x_{i+1}\\mid x_i) = p(t_i, x_i, t_{i+1}, x_{i+1})", "each conditional density IS a transition density"],
        ["\\ell(\\theta) = \\sum_{i=0}^{n-1}\\log p(t_i, x_i, t_{i+1}, x_{i+1}) + \\log f(x_0)", "take logs — and keep that last term"],
      ],
      say: "Five steps. Step one: the chain rule for densities. The joint density of all the observations factors into the density of the last one given everything before it, times the joint density of everything before it. That is always true and assumes nothing. Step two: apply the Markov property. The conditional density of x n given the entire history collapses to the conditional density of x n given x n minus one alone. Everything earlier drops out. Step three: repeat that same move all the way down, peeling off one observation at a time, until you reach f of x nought, which has nothing before it. Step four: recognise what each factor is. The conditional density of one observation given the previous one, at those two times, is exactly a transition density. Step five: take logs. The log likelihood is the sum from i equals zero to n minus one of log p of t i, x i, t i plus one, x i plus one — plus log f of x nought. And he circles that last term in the margin, because it is the one people drop. The first observation has no predecessor to condition on, so its own density stays in the likelihood. It is not a constant; it depends on the parameters too." }),

    /* ================================================ 4. Vasicek */
    title({ n: 4, title: "The Vasicek model", tone: "blue", chapter: "Vasicek",
      sub: "Mean reversion, written as a stochastic differential equation.",
      say: "Chapter four. Our first actual model: Vasicek.", dur: 9 }),

    formula({ dur: 40, chapter: "Vasicek", heading: "The model", tone: "blue",
      tex: "dr_t = \\kappa(\\bar r - r_t)\\,dt + \\sigma\\,dZ_t",
      notes: [
        "$\\kappa$ is the **speed of mean reversion**; $\\bar r$ is the **long-term mean** for interest rates.",
        "$\\sigma$ is the **volatility** for interest rate changes; $Z_t$ is a **standard Brownian motion**.",
        "Read it as: **change in the rate = a pull back toward $\\bar r$, plus random noise.**",
      ],
      say: "The Vasicek model for interest rates is characterised by the following stochastic differential equation. d r t equals kappa, times bracket r bar minus r t, d t, plus sigma d Z t. If you have not met a stochastic differential equation before, read it as a recipe for the change over the next instant, with two pieces. The first piece, kappa times r bar minus r t, times d t, is called the drift — it is the systematic part, the direction the rate is pushed. The second piece, sigma d Z t, is the diffusion — random noise, scaled by sigma, driven by Brownian motion. Four parameters, each with a name you should be able to produce on demand. Kappa is the speed of mean reversion. r bar is the long term mean for interest rates. Sigma is the volatility for interest rate changes. And Z t is a standard Brownian motion. The circled term in his notes is sigma d Z t, because that is the term that makes this a stochastic differential equation rather than an ordinary one." }),

    points({ dur: 34, heading: "How it describes changes in the rate", tone: "blue", chapter: "Vasicek",
      items: [
        "When $r_t > \\bar r$, if $\\kappa > 0$ then the rate will, **on average, decrease** in the next time step.",
        "When $r_t < \\bar r$, then it will, **on average, increase** in the next step.",
        "**Could lead to negative rates.**",
        "The whole mechanism is the **sign of $(\\bar r - r_t)$**: the drift flips automatically depending which side of the mean you are on, and $\\kappa$ sets how hard it pulls.",
      ],
      say: "He asks: explain how this model describes changes in the rate r t in continuous time. His three line answer. When r t is above r bar, if kappa is positive then the rate will, on average, decrease in the next time step. When r t is below r bar, then it will, on average, increase in the next step. And: could lead to negative rates. Look at where that comes from. The bracket is r bar minus r t. If the rate is above the long run mean, that bracket is negative, so the drift pushes down. If the rate is below, the bracket is positive and the drift pushes up. The sign flips automatically — nobody has to tell the model which way to go. And kappa scales how hard it pulls. That is mean reversion, and it is why it has that name. The background reading adds the economic reason this is the right shape: unlike stock prices, interest rates are not expected to rise indefinitely, because at very high levels they hamper economic activity, prompting a decrease. Nor are they likely to decrease indefinitely. They move mainly in a range, showing a tendency to revert to a long run value." }),

    plot({ dur: 40, chapter: "Vasicek",
      caption: "**What $\\kappa$ does.** Same noise, same $\\bar r$, same start. Blue: $\\kappa = 0.19$, slow. Amber: $\\kappa = 2.6$, fast — it is pinned to the mean.",
      note: "both paths start at 6.2% and revert to $\\bar r = 3.5\\%$ (dashed)",
      say: "Here is kappa doing its job. Both of these paths start at six point two percent, both have the same long run mean of three point five percent shown as the dashed line, and — this is the important bit — both are driven by exactly the same sequence of random shocks. The only difference between them is kappa. The blue path has kappa of nought point one nine, which is roughly what gets estimated from real ten year treasury data. It drifts down towards the mean, but slowly, and then it wanders a long way away and stays away for years at a time. The amber path has kappa of two point six. It snaps down to the mean almost immediately and then stays pinned there, jittering about but never getting far. So kappa is not about how volatile the rate is — that is sigma, and it is identical here. Kappa is about how long an excursion lasts. A small kappa means a slow, wandering, persistent series.",
      draw({ ctx, W, H, t, dur, data, axes }) {
        const a = axes(ctx, { x: [0, 10], y: [0.5, 7], W, H, pad: { l: 54, r: 26, t: 52, b: 46 } });
        a.grid(5, 4).frame();
        a.ticks({ xs: [0, 2, 4, 6, 8, 10], ys: [1, 2.5, 4, 5.5, 7], yfmt: (v) => v.toFixed(1) });
        a.hline(3.5, { color: P.muted, width: 1.6, dash: [6, 4] });
        a.note("r̄ = 3.5", a.R - 8, a.sy(3.5) - 13, { align: "right", color: P.muted, weight: 600 });
        const k1 = clamp01((t - 1) / (dur * 0.42));
        a.line(data.vSlow.slice(0, Math.max(2, Math.round(data.vSlow.length * easeOut(k1)))), { color: P.blue, width: 1.9 });
        const k2 = clamp01((t - 13) / (dur * 0.42));
        if (k2 > 0) a.line(data.vFast.slice(0, Math.max(2, Math.round(data.vFast.length * easeOut(k2)))), { color: P.amber, width: 1.9 });
        if (k1 > 0.6) a.chip("κ = 0.19  slow", a.sx(5.6), a.sy(6.4), { color: P.blue });
        if (k2 > 0.6) a.chip("κ = 2.6  fast", a.sx(5.6), a.sy(5.6), { color: P.amber, bg: "rgba(194,129,10,0.12)" });
        a.note("years", (a.L + a.R) / 2, a.B + 30, { align: "center" });
      },
    }),

    points({ dur: 28, heading: "The disadvantage, and what Vasicek is", tone: "amber", chapter: "Vasicek",
      items: [
        "**The main disadvantage: it is theoretically possible for the interest rate to become negative.**",
        "In the academic literature this has been interpreted as an undesirable feature — though markets *have* produced slightly negative rates, e.g. in Switzerland and Europe.",
        "The Vasicek short rate is an **Ornstein-Uhlenbeck process**.",
        "As with the Ho-Lee and Hull-White models, its **transition density is normal**.",
      ],
      say: "Now the standing criticism. The main disadvantage seems to be that, under Vasicek's model, it is theoretically possible for the interest rate to become negative. Why? Because the noise term is sigma d Z t, with sigma a constant, so the size of the random kick does not shrink as the rate approaches zero. A big enough negative shock near zero takes you straight through it. In the academic literature this has been interpreted as an undesirable feature. However, on several occasions the market generated slightly negative interest rates in recent years, for example in Switzerland and in Europe — so it is not quite the impossibility it was once treated as. Two more facts from the supplementary reading, both fair game. The Vasicek short rate is an Ornstein Uhlenbeck process, which is just the standard name for this mean reverting Gaussian process. And as with the Ho Lee and Hull White models, its transition density is normal — which is precisely what makes it so tractable." }),

    code({ dur: 34, chapter: "Vasicek", heading: "Fitting it — closed form, not optimisation", file: "vasicek.py",
      body: `def VasicekMLE(r, dt):
    S0  = np.mean(r[:-1]);    S1  = np.mean(r[1:])
    S00 = np.mean(r[:-1]**2); S01 = np.mean(r[:-1]*r[1:])

    rbar  = (S1*S00-S0*S01)/(S0*S1-(S0**2)-S01+S00)
    kappa = np.log((S0-rbar)/(S1-rbar))/dt
    ...
    return rbar, kappa, sigma2

# 10-year treasury note (CBOE), via yfinance symbol ^TNX
TnoteMLE = VasicekMLE(np.array(TNXdata['Close']), 1/252)
# MLE for rbar:   3.4985
# MLE for kappa:  0.1864
# MLE for sigma2: 0.6816`,
      caption: "**Theorem 1 derives closed form expressions for the MLEs.** This function is algebra, not a numerical optimiser — and `dt = 1/252` because daily data on annualised parameters.",
      say: "The transition density for this process is given as Equation two point four in Fergusson and Platen; the resulting likelihood function is Equation three point three; and Theorem one derives closed form expressions for the maximum likelihood estimates of the parameters. That theorem is what this function implements. Look at what it is doing: four sample moments, then three formulae. There is no optimiser here at all. That is only possible because the transition density is normal, and it is a genuine advantage of the model. Two details worth noticing. The data is the ten year US treasury note rate as calculated by the Chicago Board of Exchange, obtained from yfinance using the symbol caret T N X. And d t is one over two hundred and fifty two, because the observations are daily and there are about two hundred and fifty two trading days in a year, while the parameters are annualised. Get d t wrong and kappa comes out scaled by two hundred and fifty two, with the code running perfectly happily. The fitted values: r bar three point five, kappa nought point one eight six, sigma squared nought point six eight." }),

    plot({ dur: 32, chapter: "Vasicek",
      caption: "**The data being fitted.** The 10-year note, 2012 to 2025. Note how far and how long it wanders from the fitted $\\bar r = 3.5\\%$ — that is $\\kappa=0.19$.",
      note: "CBOE 10-year treasury note rate (%)",
      say: "And here is the series itself, so the fitted numbers mean something. This is the ten year treasury note from twenty twelve to twenty twenty five. The dashed line is the fitted long run mean of about three point five percent. Now look at the behaviour. The rate sits near two percent for most of a decade, collapses below one in twenty twenty, and then climbs to above four. It crosses three point five only a handful of times in thirteen years. Is that mean reversion? Technically yes, with kappa of nought point one nine — but at that speed, the pull towards the mean is so weak that over any horizon you would actually care about, the current level matters far more than the long run level does. This is also a nice illustration of why fitting a single mean reverting model to thirteen years of rates is a strong assumption.",
      draw({ ctx, W, H, t, dur, data, axes }) {
        const a = axes(ctx, { x: [2012, 2025], y: [0, 5.6], W, H, pad: { l: 52, r: 26, t: 52, b: 46 } });
        a.grid(6, 4).frame();
        a.ticks({ xs: [2012, 2015, 2018, 2021, 2024], ys: [0, 1, 2, 3, 4, 5], xfmt: (v) => String(v) });
        a.hline(3.4985, { color: P.red, width: 1.6, dash: [6, 4] });
        const k = clamp01((t - 1) / (dur * 0.6));
        a.line(data.tnx.slice(0, Math.max(2, Math.round(data.tnx.length * easeOut(k)))), { color: P.blue, width: 1.6 });
        if (k > 0.4) a.chip("fitted r̄ = 3.50", a.L + 10, a.sy(3.4985) - 15, { color: P.red, bg: "rgba(186,26,26,0.10)" });
      },
    }),

    /* ================================================ 5. CIR */
    title({ n: 5, title: "Cox-Ingersoll-Ross", tone: "emerald", chapter: "CIR",
      sub: "One change to the diffusion, and rates can no longer go negative.",
      say: "Chapter five. The Cox Ingersoll Ross model — one change, with a large consequence.", dur: 10 }),

    formula({ dur: 32, chapter: "CIR", heading: "The model", tone: "emerald",
      tex: "dr_t = \\kappa(\\bar r - r_t)\\,dt + \\sigma\\sqrt{r_t}\\,dZ_t",
      notes: [
        "An **enhancement of the Vasicek model**, where the quantities have the **same definitions as above**.",
        "The **drift is unchanged** — only the diffusion now scales with $\\sqrt{r_t}$.",
        "Rates are **nonnegative**, and **positive provided $\\kappa\\bar r > \\sigma^2/2$**. **This is a primary advantage.**",
      ],
      say: "The Cox Ingersoll Ross model, or CIR, is an enhancement of the Vasicek model which takes the following form. d r t equals kappa times r bar minus r t, d t, plus sigma times the square root of r t, d Z t. Where the quantities have the same definitions as above — so kappa is still the speed of mean reversion, r bar is still the long run mean, sigma is still the volatility parameter. Put the two models side by side and exactly one thing has changed. The drift term is identical, character for character. Only the diffusion has changed, from sigma d Z t to sigma root r t d Z t. And the payoff: rates generated by this model are nonnegative, and further will be positive provided that kappa times r bar is greater than sigma squared over two. This is a primary advantage to this model. Note that the positivity condition involves all three parameters — the upward pull from the drift has to beat the noise pushing down." }),

    plot({ dur: 36, chapter: "CIR",
      caption: "**Why root-$r$ works.** Vasicek's noise (amber) is the same size however low the rate goes. CIR's (green) shrinks to nothing as $r \\to 0$.",
      note: "size of the random kick, against the current level of the rate",
      say: "Here is the mechanism, in one picture. On the horizontal axis is the current level of the rate. On the vertical axis is how big a random kick the model delivers at that level. The amber line is Vasicek: sigma is a constant, so the line is flat. Whether the rate is at five percent or at nought point one percent, the noise is the same size. Which is exactly why a rate near zero can be knocked straight through it. The green curve is CIR: sigma times root r. As the rate falls, the kick shrinks, and at zero it vanishes entirely. At the boundary there is no noise left at all — only the drift, which points upward because zero is below r bar. So the process is pushed back up and cannot cross. His own answer to the exercise is exactly this: when rates get close to zero, the increments will also decrease to zero. This is what leads to nonnegative rates.",
      draw({ ctx, W, H, t, dur, data, axes }) {
        const a = axes(ctx, { x: [0, 6], y: [0, 1.1], W, H, pad: { l: 56, r: 28, t: 52, b: 46 } });
        a.grid(6, 4).frame();
        a.ticks({ xs: [0, 1, 2, 3, 4, 5, 6], ys: [0, 0.25, 0.5, 0.75, 1], yfmt: (v) => v.toFixed(2) });
        const k1 = clamp01((t - 1) / 6);
        if (k1 > 0) a.line(data.constR.slice(0, Math.max(2, Math.round(data.constR.length * easeOut(k1)))), { color: P.amber, width: 2.4 });
        const k2 = clamp01((t - 8) / 8);
        if (k2 > 0) a.line(data.sqrtR.slice(0, Math.max(2, Math.round(data.sqrtR.length * easeOut(k2)))), { color: P.emerald, width: 2.6 });
        if (k1 > 0.7) a.chip("Vasicek:  σ", a.sx(4.1), a.sy(0.86), { color: P.amber, bg: "rgba(194,129,10,0.12)" });
        if (k2 > 0.7) a.chip("CIR:  σ√r", a.sx(4.1), a.sy(0.72), { color: P.emerald, bg: "rgba(0,164,114,0.12)" });
        if (t > 20) a.note("noise vanishes at r = 0", a.sx(0.15), a.sy(0.14), { color: P.emerald, weight: 600 });
        a.note("current rate r (%)", (a.L + a.R) / 2, a.B + 30, { align: "center" });
      },
    }),

    plot({ dur: 36, chapter: "CIR",
      caption: "**Same shocks, two models, started low.** Vasicek (amber) goes negative. CIR (green) does not — it cannot.",
      note: "both start at 0.55%, both revert toward 1.2%, both driven by identical noise",
      say: "And here is the consequence on actual paths. Both of these start at nought point five five percent, both revert towards one point two percent, and both are driven by an identical sequence of random shocks. The only difference is the root r in the diffusion. The amber Vasicek path crosses zero and spends real time below it, which is the theoretical embarrassment. The green CIR path, given exactly the same shocks, approaches zero and then gets pushed back — because as it approaches, the shocks it receives are scaled by root r, and root r is heading to zero. Notice also that CIR is visibly calmer when the rate is low and livelier when it is high. That level dependent volatility is a second, arguably more realistic, consequence of the same change: rates do in fact move around more when they are high.",
      draw({ ctx, W, H, t, dur, data, axes }) {
        const a = axes(ctx, { x: [0, 8], y: [-0.7, 2.6], W, H, pad: { l: 54, r: 26, t: 52, b: 46 } });
        a.grid(4, 4).frame();
        a.ticks({ xs: [0, 2, 4, 6, 8], ys: [-0.5, 0, 1, 2], yfmt: (v) => v.toFixed(1) });
        a.hline(0, { color: P.red, width: 1.6, dash: [5, 4] });
        const k1 = clamp01((t - 1) / (dur * 0.5));
        a.line(data.vasLow.slice(0, Math.max(2, Math.round(data.vasLow.length * easeOut(k1)))), { color: P.amber, width: 1.9 });
        const k2 = clamp01((t - 10) / (dur * 0.5));
        if (k2 > 0) a.line(data.cirLow.slice(0, Math.max(2, Math.round(data.cirLow.length * easeOut(k2)))), { color: P.emerald, width: 1.9 });
        if (k1 > 0.5) a.chip("Vasicek", a.sx(6.0), a.sy(2.35), { color: P.amber, bg: "rgba(194,129,10,0.12)" });
        if (k2 > 0.5) a.chip("CIR", a.sx(6.0), a.sy(2.0), { color: P.emerald, bg: "rgba(0,164,114,0.12)" });
        if (t > 14) a.note("zero", a.L + 6, a.sy(0) - 13, { color: P.red, weight: 600 });
        a.note("years", (a.L + a.R) / 2, a.B + 30, { align: "center" });
      },
    }),

    points({ dur: 30, heading: "What CIR costs you", tone: "amber", chapter: "CIR",
      items: [
        "The transition density is **no longer normal**: it is **non-central chi-square** (Equation 2.9 in Fergusson and Platen).",
        "So there are **no tidy closed-form MLEs** this time — Theorem 1 does not apply.",
        "The notes point at **`github.com/jkirkby3/pymle`**, a package that fits this and other models **based on a transition density**.",
        "The trade is the whole point: **non-negativity bought with tractability**.",
      ],
      say: "Nothing is free. The transition density function of the CIR short rate process is that of the non central chi square distribution, given as Equation two point nine in Fergusson and Platen. Which means the elegant closed form estimators of Theorem one simply do not apply — those relied on normality. So fitting CIR requires numerical work, and the notes point at a Python package, github dot com slash j kirkby three slash pymle, capable of fitting this and other, similar models based on a transition density. Hold the comparison as a trade. Vasicek: normal transition density, closed form MLEs, can go negative. CIR: non central chi square, no closed form, cannot go negative. You are buying non negativity with tractability. If a question asks you to contrast the two models, that sentence is the answer." }),

    /* ================================================ recap */
    recap({ dur: 40,
      items: [
        "The **short rate** is the instantaneous rate — also called the **instantaneous rate** — and it is a **theoretical construct**.",
        "A **transition density** $p_X(s,x_s,t,x_t)$ describes a continuous-time model; its existence implies the **Markov property**: conditioning on time $s$, the past before $s$ is irrelevant.",
        "For standard Brownian motion it is **normal with mean $z_s$ and variance $t-s$**.",
        "The Markov property factors the joint density, giving $\\ell(\\theta)=\\sum\\log p(\\cdot) + \\log f(x_0)$ — **keep that last term**.",
        "**Vasicek**: $dr_t = \\kappa(\\bar r - r_t)dt + \\sigma dZ_t$. Ornstein-Uhlenbeck, normal transition density, closed-form MLEs — **and it can go negative**.",
        "**CIR**: the diffusion becomes $\\sigma\\sqrt{r_t}dZ_t$, so noise vanishes at zero and rates stay non-negative — positive if $\\kappa\\bar r > \\sigma^2/2$ — at the cost of a **non-central chi-square** density.",
      ],
      say: "To recap, six things. One. The short rate is the instantaneous rate, and it is a theoretical construct, not something you can observe. Two. A transition density, p X of s, x s, t, x t, describes a continuous time model, and its existence implies the Markov property: once you condition on the value at time s, the distribution later is independent of the path before s. Three. For standard Brownian motion, that density is normal with mean z s and variance t minus s — centred where you are, spreading with elapsed time. Four. The Markov property factors the joint density into a product of transition densities, so the log likelihood is a sum of log transition densities plus log f of x nought. Keep that last term. Five. Vasicek: d r t equals kappa times r bar minus r t, d t, plus sigma d Z t. It is an Ornstein Uhlenbeck process, its transition density is normal, Theorem one gives closed form MLEs — and it can produce negative rates. Six. CIR changes only the diffusion, to sigma root r t d Z t, so the noise vanishes as the rate approaches zero and rates stay non negative, strictly positive if kappa r bar exceeds sigma squared over two. The price is a non central chi square transition density and no closed form estimators." }),
  ],
});
