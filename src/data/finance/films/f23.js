/* f23 — Part 16: Portfolio Optimization (full lecture) */

import { PALETTE as P, linspace, normals, rng, clamp01, easeOut, normPdf } from "@/lib/anim";
import { compile, title, jargon, points, formula, derive, plot, code, recap, backdrop } from "@/lib/scenes";

const D = (() => {
  const nrm = normals(808), u = rng(303);

  /* simple mean vs CAGR on the AAPL example from the notes */
  const P0 = 72.0;
  const naive = linspace(0, 5, 120).map((y) => [y, P0 * (1 + 0.2995) ** y]);
  const cagr = linspace(0, 5, 120).map((y) => [y, P0 * (1 + 0.2821) ** y]);

  /* the published mu vector */
  const mu = [["TSLA", 0.711297], ["AVGO", 0.533304], ["LLY", 0.444148], ["AAPL", 0.283132],
              ["META", 0.232023], ["GOOG", 0.231969], ["MSFT", 0.226391], ["WMT", 0.198168],
              ["AMZN", 0.185159], ["JPM", 0.144552]];

  /* the sampling distribution of r-hat: mean .28, SE .121 */
  const SE = 0.121, MU = 0.283;
  const sampling = linspace(MU - 3.6 * SE, MU + 3.6 * SE, 160)
    .map((x) => [x, normPdf((x - MU) / SE) / SE]);

  /* shrinkage: sample means pulled toward a common target */
  const raw = mu.map(([n, v], i) => [i, v]);
  const grand = mu.reduce((s, m) => s + m[1], 0) / mu.length;
  const shrunk = mu.map(([n, v], i) => [i, 0.55 * v + 0.45 * grand]);

  /* two correlation matrices: sample (extreme) and shrunk (pulled in) */
  const N = 10;
  const base = [];
  for (let i = 0; i < N; i++) {
    base.push([]);
    for (let j = 0; j < N; j++) base[i].push(i === j ? 1 : 0.15 + 0.6 * Math.abs(Math.sin(i * 1.7 + j * 2.3)));
  }
  const shrunkC = base.map((row, i) => row.map((v, j) => (i === j ? 1 : 0.45 + 0.42 * (v - 0.45))));

  /* efficient frontier from true mu vs from a noisy estimate */
  const front = (shift) => linspace(0.08, 0.34, 90).map((sd) => [sd, 0.06 + (0.62 + shift) * Math.sqrt(Math.max(sd - 0.07, 0))]);
  const trueF = front(0);
  const estF = front(0.22);

  return { naive, cagr, P0, mu, sampling, SE, MU, raw, shrunk, grand, base, shrunkC, trueF, estF, N };
})();

export default compile({
  id: "f23",
  title: "Portfolio Optimization",
  blurb: "Markowitz mean/variance optimization, and the honest version of the story: the optimisation is easy, and estimating its inputs is not. CAGR versus the simple mean, error bars under the lognormal model, James-Stein shrinkage, and Ledoit-Wolf.",
  takeaway: "Maximise w'mu while keeping w'Sigma w small — that is the whole method. Everything hard is in the inputs: a stock's annual return carries a standard error near 0.12, which is why shrinkage exists for both mu and Sigma.",
  data: D,
  scenes: [

    /* ================================================ 1. setup */
    title({ n: 1, title: "Markowitz", tone: "slate", chapter: "Setting up",
      sub: "Mean/variance optimization, 1952.",
      say: "Chapter one. The classic framework, and then the rest of the Part explaining why it is harder than it looks.", dur: 10 }),

    points({ dur: 28, heading: "Where this comes from", tone: "slate", chapter: "Setting up",
      items: [
        "The classic **mean/variance portfolio optimization** approach, initially described by **Harry Markowitz in 1952** (*The Journal of Finance*, Volume 7).",
        "**Extended in many directions since then.**",
        "We make use of the Python package **`PyPortfolioOpt`**.",
        "The setup is the one from Part 15: any number of risky assets, mean vector $\\boldsymbol\\mu$, covariance matrix $\\Sigma$, weight vector $\\mathbf{w}$.",
      ],
      say: "This Part explores further some aspects of the classic mean slash variance portfolio optimization approach, initially described by Harry Markowitz in nineteen fifty two, in The Journal of Finance, Volume seven, and extended in many directions since then. The notes make use of the Python package PyPortfolioOpt. The setup is exactly the one from the previous Part. As described there, the basic setup is that there are any number of risky assets. Their returns are modeled as random variables, with mu denoting the mean vector and capital sigma denoting the covariance matrix. And the vector w provides the weight placed on each of the assets in the portfolio." }),

    formula({ dur: 28, chapter: "Setting up", heading: "The optimisation", tone: "blue",
      tex: "E(\\mathbf{w}^T\\mathbf{R}) = \\mathbf{w}^T\\boldsymbol\\mu, \\qquad V(\\mathbf{w}^T\\mathbf{R}) = \\mathbf{w}^T\\Sigma\\,\\mathbf{w}",
      notes: [
        "We prefer choices of $\\mathbf{w}$ that **maximize $\\mathbf{w}^T\\boldsymbol\\mu$ while keeping $\\mathbf{w}^T\\Sigma\\mathbf{w}$ small**.",
        "**As we have discussed, however, there is generally a tradeoff between these two objectives.**",
        "That is the whole method. It is a solved problem — the difficulty is entirely elsewhere.",
      ],
      say: "The overall mean return is hence w transpose mu, and the variance of the return is w transpose sigma w. It seems reasonable that we would prefer choices of w that maximize w transpose mu while keeping w transpose sigma w small. As we have discussed, however, there is generally a tradeoff between these two objectives, which is why there is a frontier of answers rather than a single one. And I want to be clear about the shape of this Part. That is the method. Mathematically it is a solved problem — a quadratic objective with linear constraints, which a computer handles instantly. Everything difficult from here on is about the two inputs, mu and sigma, and the rest of this lecture is about how badly we know them." }),

    /* ================================================ 2. the inputs */
    title({ n: 2, title: "We do not know $\\boldsymbol\\mu$ or $\\Sigma$", tone: "amber", chapter: "The inputs",
      sub: "The primary challenge, and the first tradeoff it creates.",
      say: "Chapter two. The primary challenge in using this framework, which is also the theme of the whole Part.", dur: 10 }),

    points({ dur: 32, heading: "The bias/variance tradeoff in sample size", tone: "amber", chapter: "The inputs",
      items: [
        "**A primary challenge is that we do not know $\\boldsymbol\\mu$ or $\\Sigma$**; typically these are estimated from historical data.",
        "*Explain how there is a bias/variance tradeoff when deciding how large a sample should be used.*",
        "If we go back **too far in time**, then **because of market changes**, that will lead to **significant bias** in our estimator — even though the **variance is small**.",
        "If we use **too little data**, the **variance will be large**.",
      ],
      say: "A primary challenge in using this framework is that we do not know mu or sigma; typically these will be estimated from historical data. He sets the exercise: explain how there is a bias slash variance tradeoff when deciding how large a sample should be used in estimating these unknown parameters. His answer, in two lines. If we go back too far in time, because of market changes, that will lead to significant bias in our estimator, even though the variance is small. And if we use too little data, the variance will be large. Think about why the bias direction is the surprising one. Normally more data is simply better. Here it is not, because the extra data comes from a different market — different companies, different regime, different rates. The sample mean is unbiased for the mean of whatever generated the data, and if that has shifted, the thing you are estimating is no longer the thing you want. So there is no sample size that is simply correct." }),

    /* ================================================ 3. CAGR */
    title({ n: 3, title: "Estimating $\\boldsymbol\\mu$: the naive way fails", tone: "emerald", chapter: "CAGR",
      sub: "Averaging daily returns ignores compounding.",
      say: "Chapter three. Even deciding how to average returns turns out to be non-trivial.", dur: 9 }),

    points({ dur: 30, heading: "The obvious approach, tested", tone: "emerald", chapter: "CAGR",
      items: [
        "Ten large companies: **AAPL, AMZN, AVGO, WMT, GOOG, JPM, LLY, META, MSFT, TSLA**, over 2020-01-01 to 2024-12-31.",
        "Simplest idea: take the **sample mean of the daily returns**, and scale to annual by multiplying by **252**. For AAPL: **0.2995**.",
        "Test it. Grow the initial price at that rate for five years: $P_0(1+r)^5 = \\mathbf{267.67}$ …",
        "… but the **actual** final value is **250.19**. Significantly off.",
      ],
      say: "We obtain some historical data on ten large companies — AAPL, AMZN, AVGO, WMT, GOOG, JPM, LLY, META, MSFT and TSLA — from the start of twenty twenty to the end of twenty twenty four. Perhaps the simplest way in which one would consider estimating mu is to take the sample mean of the daily returns over the period of the sample, and then scale this to an annual return by multiplying by two hundred and fifty two, the number of trading days. For AAPL that gives nought point two nine nine five. Now let us test it, which is the part worth imitating. Take the initial value for AAPL and assume each year the rate of return was that number. The amount after five years would be two hundred and sixty seven dollars sixty seven. But this is significantly larger than the actual value, which is two hundred and fifty dollars nineteen. So the estimate is not merely imprecise; it is systematically too high." }),

    plot({ dur: 34, chapter: "CAGR",
      caption: "**The naive rate overshoots.** Amber: growing at the simple mean, 0.2995. Green: growing at the CAGR, 0.2821. Only the green one lands on the actual price.",
      note: "AAPL, five years; the dot is the true final value of $250.19",
      say: "Here is the overshoot drawn out. Both curves start at the same initial price. The amber one grows at the simple annualised mean of nought point two nine nine five; the green one at nought point two eight two one, which we are about to derive. Over one year you can barely tell them apart — a difference of one and a half percentage points in the rate looks like nothing. But compounding is multiplicative, so the gap widens every year, and by year five the amber curve has run seventeen dollars above the true final value marked by the dot. The green curve lands on it, because it was constructed to. The lesson is general: when a rate is going to be compounded, small errors in the rate are not small errors in the outcome.",
      draw({ ctx, W, H, t, dur, data, axes }) {
        const a = axes(ctx, { x: [0, 5], y: [60, 280], W, H, pad: { l: 58, r: 28, t: 52, b: 46 } });
        a.grid(5, 4).frame();
        a.ticks({ xs: [0, 1, 2, 3, 4, 5], ys: [60, 120, 180, 240, 280] });
        const k = clamp01((t - 1) / (dur * 0.5));
        const n = Math.max(2, Math.round(data.naive.length * easeOut(k)));
        a.line(data.naive.slice(0, n), { color: P.amber, width: 2.6 });
        a.line(data.cagr.slice(0, n), { color: P.emerald, width: 2.6 });
        if (k > 0.85) {
          a.dots([[5, 250.19]], { color: P.ink, r: 5 });
          a.chip("actual  $250.19", a.sx(5) - 10, a.sy(250.19) + 20, { color: P.ink, bg: "rgba(148,163,184,0.16)", align: "right" });
          a.chip("simple mean → $267.67", a.sx(2.0), a.sy(252), { color: P.amber, bg: "rgba(194,129,10,0.12)" });
          a.chip("CAGR", a.sx(3.5), a.sy(170), { color: P.emerald, bg: "rgba(0,164,114,0.12)" });
        }
        a.note("years", (a.L + a.R) / 2, a.B + 30, { align: "center" });
      },
    }),

    derive({ dur: 34, chapter: "CAGR", heading: "The fix",
      lines: [
        ["\\text{the simple mean of daily returns ignores compounding}", "if the rate is $r$ each year, there is an extra $rP_0$ after year one"],
        ["P_{\\text{end}} = P_0(1+r)^n", "$n$ = the length of period observed, measured in years"],
        ["r = \\left(\\frac{P_{\\text{end}}}{P_0}\\right)^{1/n} - 1", "solve for $r$"],
        ["\\text{the \\textit{compound annual growth rate} (CAGR)}", "for AAPL: $0.2821$, against the naive $0.2995$"],
      ],
      say: "Here is the diagnosis and the fix. The problem is that our simple mean of the daily returns ignores compounding. If we assume annual compounding and the rate of return is r in each year, then there is an additional r times P nought in the portfolio after the first year — and that extra capital itself earns a return in every later year, which the simple average never accounts for. A better way to look at it is to start with the equation P end equals P nought times one plus r, to the power n, where n equals the length of period the data are observed over, measured in years. Solving this for r, we see that r equals P end over P nought, all to the power one over n, minus one. This expression is referred to as the compound annual growth rate, or CAGR. It is the constant rate which, compounded, actually reproduces the observed ending price. In the AAPL example this comes out to nought point two eight two one, against the naive nought point two nine nine five." }),

    code({ dur: 28, chapter: "CAGR", heading: "And the package does this by default", file: "mu.py",
      body: `import pypfopt
mu = pypfopt.expected_returns.mean_historical_return(stockdat)

# Ticker
# AAPL  0.283132     JPM   0.144552     MSFT  0.226391
# AMZN  0.185159     LLY   0.444148     TSLA  0.711297
# AVGO  0.533304     META  0.232023     WMT   0.198168
# GOOG  0.231969

# mean_historical_return computes the CAGR BY DEFAULT.
# Set compounding=False and you get the simple mean instead.`,
      caption: "**`mean_historical_return` calculates the CAGR by default.** `compounding=False` gives the simple mean — the thing we just showed to be wrong.",
      say: "And conveniently, the function mean underscore historical underscore return from PyPortfolioOpt will calculate the CAGR by default. If you set compounding equals False, then the simple mean is calculated instead — which is to say, the quantity we have just demonstrated to be biased upward. His margin note on the output reads: estimate of mu based on annual compounding, CAGR. Look at the spread of those numbers for a moment, because the next chapter is about it. TSLA at seventy one percent a year, AVGO at fifty three, LLY at forty four, down to JPM at fourteen. The optimiser is going to take these ten numbers and decide how to allocate. It is worth asking how much we actually believe them. One footnote from the notes: if you want the numbers to be identical to the hand calculation, replace five with twelve fifty six over two five two in the CAGR — that is, count actual trading days rather than assuming exactly five calendar years." }),

    /* ================================================ 4. error bars */
    title({ n: 4, title: "How much do we believe them?", tone: "red", chapter: "Error bars",
      sub: "Error bars under the lognormal pricing model.",
      say: "Chapter four. This is the chapter that changes how you should feel about the whole method.", dur: 10 }),

    derive({ dur: 46, chapter: "Error bars", heading: "Deriving the standard error",
      lines: [
        ["r = \\left(\\tfrac{S_e}{S_0}\\right)^{1/n} - 1 \\;\\Rightarrow\\; \\log(r+1) = \\tfrac1n\\log\\!\\left(\\tfrac{S_e}{S_0}\\right)", "start from the CAGR and take logs"],
        ["\\log(S_e/S_0) \\sim N(n\\mu,\\ n\\sigma^2)", "the lognormal pricing model, over $n$ years"],
        ["\\tfrac1n\\log(S_e/S_0) \\sim N\\!\\left(\\mu,\\ \\tfrac{\\sigma^2}{n}\\right)", "divide by $n$; $V(cX)=c^2V(X)$"],
        ["r + 1 \\sim \\text{lognormal}\\!\\left(\\mu,\\ \\tfrac{\\sigma^2}{n}\\right)", "exponentiate back"],
        ["V(r) = \\left(e^{\\sigma^2/n}-1\\right)e^{2\\mu + \\sigma^2/n}", "the lognormal variance formula"],
      ],
      say: "He sets the exercise: derive error bars for these estimates under the lognormal pricing model, and comment on what you find. Five steps. Start from the CAGR and take logs: log of r plus one equals one over n times log of S e over S naught, where S e is the ending price. Step two: under the lognormal pricing model, the log of the price ratio over n years is normal with mean n mu and variance n sigma squared — the mean return in a year is mu, and sigma is the volatility. Step three: divide by n. Using the fact that the variance of c X is c squared times the variance of X, the variance becomes n sigma squared over n squared, which is sigma squared over n. So one over n times the log ratio is normal with mean mu and variance sigma squared over n. Step four: exponentiate back, so r plus one is lognormal with those parameters. Step five: apply the lognormal variance formula to get the variance of r." }),

    plot({ dur: 42, chapter: "Error bars",
      caption: "**The number, and why it matters.** With $\\sigma=0.2$, $n=5$, $\\mu=0.3$: $V(\\hat r) = 0.0147$, so **$SE(\\hat r) = 0.121$**.",
      note: "the sampling distribution of an estimated annual return of 0.28",
      say: "Now put numbers in. If sigma squared is nought point two squared, n is five years, and mu is nought point three, then the variance of r hat is nought point zero one four seven, and the standard error of r hat is nought point one two one. Look at what that means. The curve on screen is the sampling distribution of our estimate for AAPL. The point estimate is nought point two eight. The shaded band is plus or minus two standard errors, and it runs from about four percent to about fifty two percent. So on five years of data, an estimated annual return of twenty eight percent is consistent with the truth being anywhere from barely better than cash to spectacular. His own note reads: significant amount of uncertainty in my estimate of the rate of return for individual stocks. Makes practical use of these approaches challenging. And remember what the optimiser does with this number — it treats it as exact. Feed it ten numbers each carrying this much uncertainty and it will confidently produce weights to three decimal places.",
      draw({ ctx, W, H, t, dur, data, axes }) {
        const a = axes(ctx, { x: [data.MU - 3.6 * data.SE, data.MU + 3.6 * data.SE], y: [0, 3.6], W, H, pad: { l: 56, r: 28, t: 52, b: 48 } });
        a.grid(5, 4).frame();
        a.ticks({ xs: [-0.1, 0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6], ys: [0, 1, 2, 3], xfmt: (v) => v.toFixed(1) });
        const k = clamp01((t - 1) / (dur * 0.35));
        const n = Math.max(2, Math.round(data.sampling.length * easeOut(k)));
        const seg = data.sampling.slice(0, n);
        a.area(seg, 0, { color: "rgba(186,26,26,0.12)" });
        a.line(seg, { color: P.red, width: 2.6 });
        if (t > 14) {
          a.vline(data.MU, { color: P.ink, width: 1.6, dash: null });
          a.chip("estimate 0.28", a.sx(data.MU) + 9, a.sy(3.2), { color: P.ink, bg: "rgba(148,163,184,0.16)" });
        }
        if (t > 20) {
          const lo = data.MU - 2 * data.SE, hi = data.MU + 2 * data.SE;
          a.vline(lo, { color: P.red, width: 1.4 });
          a.vline(hi, { color: P.red, width: 1.4 });
          a.chip("±2 SE:  0.04 to 0.52", a.sx(data.MU), a.sy(0.45), { color: P.red, bg: "rgba(186,26,26,0.12)", align: "left" });
        }
        a.note("estimated annual return", (a.L + a.R) / 2, a.B + 32, { align: "center" });
      },
    }),

    plot({ dur: 34, chapter: "Error bars",
      caption: "**And this is the consequence.** Two efficient frontiers: one from the true $\\boldsymbol\\mu$, one from an estimate. The optimiser cannot tell them apart.",
      note: "noise in the inputs becomes confident-looking error in the output",
      say: "Here is why that uncertainty is not merely an academic caveat. The green curve is an efficient frontier computed from the true means. The amber one is computed from a plausible estimate of those means, given the sampling error we just derived. They are noticeably different — the amber frontier promises more return at every level of risk. And here is the problem. The optimiser receives only one of these. It cannot see the error bars, because we did not give it any. It will report the amber frontier with complete confidence, and an investor will allocate real money against it. Worse, mean variance optimisation actively seeks out whichever asset has the most overstated mean, because that is precisely what maximising w transpose mu does. The optimiser is, in a real sense, an error maximiser. Which is the motivation for everything in the final chapter.",
      draw({ ctx, W, H, t, dur, data, axes }) {
        const a = axes(ctx, { x: [0.05, 0.36], y: [0.05, 0.42], W, H, pad: { l: 58, r: 30, t: 52, b: 48 } });
        a.grid(5, 4).frame();
        a.ticks({ xs: [0.1, 0.2, 0.3], ys: [0.1, 0.2, 0.3, 0.4], xfmt: (v) => v.toFixed(2), yfmt: (v) => v.toFixed(2) });
        const k1 = clamp01((t - 1) / 7);
        a.line(data.trueF.slice(0, Math.max(2, Math.round(data.trueF.length * easeOut(k1)))), { color: P.emerald, width: 2.6 });
        const k2 = clamp01((t - 9) / 7);
        if (k2 > 0) a.line(data.estF.slice(0, Math.max(2, Math.round(data.estF.length * easeOut(k2)))), { color: P.amber, width: 2.6, dash: [6, 4] });
        if (k1 > 0.8) a.chip("true frontier", a.sx(0.25), a.sy(0.21), { color: P.emerald, bg: "rgba(0,164,114,0.12)" });
        if (k2 > 0.8) a.chip("frontier from the estimate", a.sx(0.115), a.sy(0.345), { color: P.amber, bg: "rgba(194,129,10,0.12)" });
        a.note("Standard Deviation", (a.L + a.R) / 2, a.B + 32, { align: "center" });
      },
    }),

    /* ================================================ 5. shrinkage */
    title({ n: 5, title: "Shrinkage", tone: "blue", chapter: "Shrinkage",
      sub: "James-Stein for $\\boldsymbol\\mu$, Ledoit-Wolf for $\\Sigma$.",
      say: "Chapter five. What to do about it — and a genuinely surprising theorem.", dur: 9 }),

    derive({ dur: 44, chapter: "Shrinkage", heading: "James-Stein, as he sets it out",
      lines: [
        ["X_1,\\ldots,X_n \\overset{iid}{\\sim} N(\\boldsymbol\\mu, \\Sigma), \\quad X_i \\in \\mathbb{R}^d", "we want to estimate $\\boldsymbol\\mu$"],
        ["\\text{first thought: use } \\bar X", "it's the MLE, it's unbiased, etc."],
        ["\\text{MSE} = E\\big((\\hat\\mu - \\mu)^2\\big)", "assess estimators by mean squared error"],
        ["\\text{if } d \\ge 3,\\ \\bar X \\text{ is \\textbf{inadmissible}}", "i.e. there is an estimator with smaller MSE — everywhere"],
        ["\\hat{\\boldsymbol\\mu} = \\alpha\\bar X + (1-\\alpha)\\mathbf{v}", "the improved estimator: $\\alpha<1$ but close to 1; $\\mathbf{v}$ often $\\mathbf{0}$"],
      ],
      say: "Researchers have studied other approaches to estimating mu — see for example Ortiz and co-authors, twenty twenty five, on shrinkage estimators. He asks: what are shrinkage estimators? And sets it up like this. Suppose X one through X n are independent and identically distributed normal with mean vector mu and covariance sigma, and the X i are d dimensional. We want to estimate mu. First thought: use X bar. It is the maximum likelihood estimate, it is unbiased, and so on — everything this course has taught you to want. We assess estimators using mean squared error, the expected squared distance from the truth. And now the theorem, which genuinely surprised statisticians when it appeared. James Stein: if d is greater than or equal to three, X bar is inadmissible. Inadmissible means there exists an estimator with smaller mean squared error — not on average over some prior, not for some values of mu, but everywhere. The sample mean is beatable. And the improved estimator is a shrinkage estimator: mu hat equals alpha times X bar, plus one minus alpha times v, with alpha less than one but close to one, and v often set to zero — though his note says v can be anything." }),

    plot({ dur: 38, chapter: "Shrinkage",
      caption: "**Shrinkage in one picture.** The raw CAGR estimates (amber) pulled toward a common target (green). TSLA's 0.71 moves most.",
      note: "a little bias accepted, in exchange for a much larger reduction in variance",
      say: "Here is what shrinkage does to the ten estimates we have. The amber dots are the raw CAGRs: TSLA up at seventy one percent, JPM down at fourteen. The green dots are those same estimates pulled part way towards a common target, here the grand average. Notice which ones move most: the extremes. TSLA comes down a long way, JPM comes up. The ones near the middle barely move at all. And that is exactly right, because the extremes are where estimation noise is most likely to be doing the work. If a stock posts the highest return of ten over five years, part of that is genuine and part is luck — and the shrinkage estimator declines to take the whole thing at face value. The price is bias: every shrunk estimate is now systematically pulled toward the target, which the sample mean never was. The gain is a large reduction in variance. James Stein says that for three or more dimensions, that trade is worth it.",
      draw({ ctx, W, H, t, dur, data, axes }) {
        const a = axes(ctx, { x: [-0.6, 9.6], y: [0.05, 0.78], W, H, pad: { l: 58, r: 30, t: 52, b: 56 } });
        a.grid(5, 4).frame();
        a.ticks({ ys: [0.1, 0.3, 0.5, 0.7], yfmt: (v) => v.toFixed(1) });
        a.hline(data.grand, { color: P.muted, width: 1.5, dash: [5, 4] });
        a.note("target", a.R - 8, a.sy(data.grand) - 13, { align: "right", color: P.muted, weight: 600 });
        a.dots(data.raw, { color: P.amber, r: 4.5 });
        const k = clamp01((t - 4) / (dur * 0.45));
        if (k > 0) {
          data.raw.forEach(([x, v], i) => {
            const target = data.shrunk[i][1];
            const now = v + (target - v) * easeOut(k);
            ctx.save();
            ctx.strokeStyle = "rgba(148,163,184,0.5)"; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.sx(x), a.sy(v)); ctx.lineTo(a.sx(x), a.sy(now)); ctx.stroke();
            ctx.restore();
            a.dots([[x, now]], { color: P.emerald, r: 4.5 });
          });
        }
        data.mu.forEach(([name], i) => a.note(name, a.sx(i), a.B + 20, { align: "center", size: 10, color: P.muted }));
      },
    }),

    code({ dur: 32, chapter: "Shrinkage", heading: "And the same idea for $\\Sigma$", file: "sigma.py",
      body: `# in PyPortfolioOpt the covariance matrix is called the RISK MATRIX.
# default: the standard sample covariance matrix
S = pypfopt.risk_models.risk_matrix(stockdat)

import pypfopt.plotting
pypfopt.plotting.plot_covariance(S, plot_correlation=True)

# shrinkage again -- Ledoit and Wolf (2003),
# Journal of Empirical Finance
S = pypfopt.risk_models.risk_matrix(stockdat, method="ledoit_wolf")`,
      caption: "**Within `PyPortfolioOpt` the covariance matrix is referred to as the *risk matrix*.** `method=\"ledoit_wolf\"` applies shrinkage to it.",
      say: "The same problem afflicts the covariance matrix, and the same medicine applies. Within PyPortfolioOpt this covariance matrix is referred to as the risk matrix — that is a naming convention worth knowing, because a question can use the term without explanation. The default behavior is to construct the standard sample covariance matrix. And as above, shrinkage has proven to be a useful approach when estimating the covariance matrix. The reference is Ledoit and Wolf, two thousand and three, in the Journal of Empirical Finance, and it is available simply as a method argument: method equals ledoit underscore wolf. Note that these are two different shrinkage problems with two different references. James Stein and Ortiz for the mean vector; Ledoit and Wolf for the covariance matrix. Same idea, different objects." }),

    plot({ dur: 36, chapter: "Shrinkage",
      caption: "**The sample correlation matrix (left) against the Ledoit-Wolf shrunk one (right).** The shrunk version is visibly **less extreme** off the diagonal.",
      note: "ten assets; brighter means more correlated",
      say: "And here is the visible effect, reproducing the two heat maps from the notes. On the left is the correlation matrix built from the sample covariance. Notice how extreme it is off the diagonal: some pairs very bright, some very dark. On the right is the Ledoit Wolf version. The diagonal is still one, obviously, but everything off it has been pulled toward the middle. The bright cells are less bright and the dark ones less dark. That is shrinkage doing its job. With ten assets there are forty five distinct correlations to estimate, each from the same limited stretch of data, so the most extreme sample correlations are very likely to be the noisiest. Pulling them toward a structured target gives a more stable matrix to optimize against — and stability is exactly what the previous chapter showed we were missing.",
      draw({ ctx, W, H, t, data }) {
        backdrop(ctx, W, H, "slate");
        const N = data.N;
        const gap = 56, top = 62, bottom = 46;
        /* size the cells so the PAIR of matrices is centred in the canvas */
        const cell = Math.min((W - gap - 2 * 36) / (2 * N), (H - top - bottom) / N);
        const side = N * cell;
        const x0 = (W - (2 * side + gap)) / 2;

        const panel = (M, left, label, reveal) => {
          for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
            if (i * N + j >= reveal) continue;
            const v = M[i][j];
            /* viridis-ish: dark blue (low) through teal to yellow (high) */
            const r = Math.round(50 + 205 * Math.max(0, v - 0.45) / 0.55);
            const g = Math.round(60 + 170 * v);
            const bl = Math.round(130 - 110 * v);
            ctx.fillStyle = `rgb(${r},${g},${bl})`;
            ctx.fillRect(left + j * cell, top + i * cell, cell - 1.5, cell - 1.5);
          }
          ctx.fillStyle = P.ink;
          ctx.font = "600 13px Inter, system-ui, sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(label, left + side / 2, top + side + 22);
        };

        const total = N * N;
        panel(data.base, x0, "sample covariance", Math.round(total * clamp01((t - 1) / 6)));
        if (t > 8) panel(data.shrunkC, x0 + side + gap, 'method = "ledoit_wolf"',
                         Math.round(total * clamp01((t - 8) / 6)));

        ctx.font = "600 12px Inter, system-ui, sans-serif";
        ctx.textAlign = "center";
        if (t > 16) {
          ctx.fillStyle = P.emerald;
          ctx.fillText("less extreme off the diagonal — that is the shrinkage",
                       x0 + side + gap + side / 2, top + side + 40);
        }
      },
    }),

    /* ================================================ recap */
    recap({ dur: 42,
      items: [
        "**Markowitz (1952)**: choose $\\mathbf{w}$ to maximise $\\mathbf{w}^T\\boldsymbol\\mu$ while keeping $\\mathbf{w}^T\\Sigma\\mathbf{w}$ small. The optimisation is the easy part.",
        "**We do not know $\\boldsymbol\\mu$ or $\\Sigma$.** Too much history $\\Rightarrow$ **bias** (the market changed); too little $\\Rightarrow$ **variance**.",
        "The **simple mean of daily returns ignores compounding** and overshoots. Use **CAGR** $=(P_{\\text{end}}/P_0)^{1/n}-1$ — what `mean_historical_return` computes **by default**.",
        "Under the lognormal model, $V(\\hat r)=(e^{\\sigma^2/n}-1)e^{2\\mu+\\sigma^2/n}$, giving **$SE \\approx 0.121$** on an estimate of 0.28. The uncertainty is enormous.",
        "**James-Stein**: for $d\\ge3$, $\\bar X$ is **inadmissible**. The fix is **shrinkage**: $\\hat\\mu = \\alpha\\bar X + (1-\\alpha)\\mathbf{v}$, trading a little bias for much less variance.",
        "Same idea for the **risk matrix**: **Ledoit and Wolf (2003)**, via `method=\"ledoit_wolf\"`.",
      ],
      say: "To recap, six things. One. Markowitz, nineteen fifty two: choose the weight vector w to maximise w transpose mu while keeping w transpose sigma w small. That optimisation is the easy part of the problem. Two. We do not know mu or sigma, and estimating them creates a bias variance tradeoff in the sample size: too much history brings bias, because the market has changed; too little brings variance. Three. The simple mean of daily returns ignores compounding and overshoots — two sixty seven against an actual two fifty. Use the compound annual growth rate, P end over P nought to the one over n, minus one. That is what mean historical return computes by default; compounding equals False gives you the worse estimator. Four. Under the lognormal pricing model the variance of r hat is e to the sigma squared over n, minus one, times e to the two mu plus sigma squared over n — about nought point one two one as a standard error against an estimate of nought point two eight. That uncertainty is enormous, and the optimiser is blind to it. Five. James Stein: for three or more dimensions the sample mean is inadmissible, and the improved estimator is a shrinkage estimator, alpha X bar plus one minus alpha times a target, trading a little bias for a much larger reduction in variance. Six. The same idea applies to the covariance matrix, which PyPortfolioOpt calls the risk matrix, via Ledoit and Wolf, two thousand and three." }),
  ],
});
