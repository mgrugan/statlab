/* f22 — Part 15: CAPM (full lecture) */

import { PALETTE as P, linspace, normals, clamp01, easeOut } from "@/lib/anim";
import { compile, title, jargon, points, formula, derive, plot, code, recap } from "@/lib/scenes";

const D = (() => {
  const nrm = normals(515);

  /* the one-risky-asset line: E = 0.06 + 0.09w, SD = w/4 */
  const mixLine = linspace(0, 1, 60).map((w) => [w / 4, 0.06 + 0.09 * w]);

  /* Example 16.2 in R&M: mu1=.14 mu2=.08 s1=.2 s2=.15 rho=0 */
  const M1 = 0.14, M2 = 0.08, S1 = 0.2, S2 = 0.15;
  /* w in [0,1] only, so the curve terminates at R1 and R2 as in Figure 16.1 */
  const two = linspace(0, 1, 220).map((w) => {
    const m = w * M1 + (1 - w) * M2;
    const v = w * w * S1 * S1 + (1 - w) * (1 - w) * S2 * S2;
    return [Math.sqrt(v), m, w];
  });
  /* minimum variance point */
  const wMV = (S2 * S2) / (S1 * S1 + S2 * S2);
  const MV = [Math.sqrt(wMV * wMV * S1 * S1 + (1 - wMV) ** 2 * S2 * S2), wMV * M1 + (1 - wMV) * M2];
  /* efficient frontier = the branch above MV */
  const frontier = two.filter((p) => p[1] >= MV[1]).map((p) => [p[0], p[1]]);
  const lower = two.filter((p) => p[1] < MV[1]).map((p) => [p[0], p[1]]);

  /* tangency portfolio: maximise Sharpe from r0 = 0.06 */
  const R0 = 0.06;
  let T = frontier[0], best = -1e9;
  for (const [sd, m] of frontier) { const s = (m - R0) / sd; if (s > best) { best = s; T = [sd, m]; } }
  const cml = linspace(0, 0.235, 60).map((sd) => [sd, R0 + best * sd]);
  /* a dominated portfolio P on the frontier below T */
  const Pdom = frontier.find((p) => p[1] > MV[1] + 0.004) || MV;

  /* security market line */
  const sml = linspace(0, 1.5, 80).map((b) => [b, 0.8 * b]);
  const stocks = [[0.2, 0.15], [0.33, 0.25], [0.48, 0.385], [0.55, 0.44], [0.64, 0.5],
                  [1.0, 0.8], [1.12, 0.87], [1.24, 0.99], [1.35, 1.05]]
    .map(([b, rp]) => [b, rp + 0.012 * nrm()]);

  /* the CAPM regression: AAPL excess vs market excess, slope 1.124 */
  const reg = [];
  for (let i = 0; i < 58; i++) {
    const x = -0.105 + 0.19 * (i / 57) + 0.012 * nrm();
    reg.push([x, 0.004 + 1.124 * x + 0.042 * nrm()]);
  }
  const fit = [[-0.105, 0.004 + 1.124 * -0.105], [0.088, 0.004 + 1.124 * 0.088]];

  /* beta reference points */
  const betas = [["KO", 0.27], ["AAPL", 1.11], ["market", 1.0], ["NVDA", 2.5]];

  return { mixLine, two, MV, frontier, lower, T, cml, Pdom, R0, sharpe: best, sml, stocks, reg, fit, betas };
})();

export default compile({
  id: "f22",
  title: "CAPM",
  blurb: "Portfolio theory built up from nothing: excess returns, mixing a risky portfolio with a risk-free asset, the efficient frontier, the tangency portfolio and the Sharpe ratio, the capital market line, the security market line, and beta as nothing more exotic than a regression slope.",
  takeaway: "Every efficient portfolio sits on one line from the risk-free asset through the tangency portfolio, and they all share its slope — the Sharpe ratio. CAPM then says a stock's expected excess return is its beta times the market's, and beta is a least squares slope.",
  data: D,
  scenes: [

    /* ================================================ 1. what CAPM is */
    title({ n: 1, title: "What CAPM is, and what it is not", tone: "slate", chapter: "Setting up",
      sub: "Another mean model — and that word is load-bearing.",
      say: "Chapter one. What the capital asset pricing model is, and more importantly, what it is not.", dur: 11 }),

    points({ dur: 34, heading: "The framing from the notes", tone: "slate", chapter: "Setting up",
      items: [
        "CAPM is an important **starting point** for understanding **portfolio theory** and **factor models**.",
        "These ideas are “classic” (old), but they are **the foundations of more sophisticated approaches**, and are important to understand.",
        "**CAPM is another example of a mean model used in finance.**",
        "It establishes a theoretical relationship between **excess returns on an equity** and **excess returns on the market** — but **does not specify how the actual observations will scatter around this relationship**.",
      ],
      say: "The Capital Asset Pricing Model, CAPM, is an important starting point for understanding portfolio theory and factor models. These ideas are classic — meaning old — but they are the foundations of more sophisticated approaches, and are important to understand. Now the sentence that matters most. We will see that CAPM is another example of a mean model used in finance. The model establishes a theoretical relationship between excess returns on an equity and excess returns on the market, but does not specify how the actual observations will scatter around this relationship. You met that phrase, mean model, in Part twelve with Nelson Siegel. It has a precise meaning in this course: the model pins down the expected value, and says nothing about the error distribution. And it has a precise consequence: no distribution means no likelihood, which means you fit it by least squares. Keep that connection; it is the kind of thing that gets examined across two Parts at once." }),

    jargon({ dur: 26, chapter: "Setting up", term: "Excess return",
      plain: "Excess Return = Actual Return − Risk-Free Rate of Return.",
      formal: "The risk-free rate is the rate of return an investor could expect with zero risk of loss — often quantified using something such as the 13-week treasury bill rate.",
      say: "First thing we need to define is the concept of excess returns. We have previously discussed the risk free rate of return — that is, the rate of return that an investor could expect to receive with zero risk of loss. Recall that this is often quantified using something such as the thirteen week treasury bill rate, which in yfinance is the symbol caret I R X. The excess return is the amount of return above the risk free rate that is realized for a particular investment. Excess Return equals Actual Return minus Risk Free Rate of Return. Why bother? Because the risk free rate is available to everyone for nothing. Any return up to that level required no skill and no risk bearing, so it should not be credited to the investment. What is left over — the excess — is what you actually earned for taking risk. Recall also that typically these quantities are stated in annual terms, which matters later when a monthly analysis divides by twelve hundred." }),

    points({ dur: 26, heading: "The basic tenet of portfolio construction", tone: "blue", chapter: "Setting up",
      items: [
        "An investor has to **tradeoff** between **(1) maximizing expected return** and **(2) minimizing the variance** of the return.",
        "There is typically **not a unique solution** to this problem.",
        "An investor has to **decide how much risk (variance) they are willing to tolerate**, and then maximize expected return **subject to that constraint**.",
        "Everything in this Part is machinery for making that tradeoff precise. Based on Chapters 16 and 17 in Ruppert and Matteson.",
      ],
      say: "Now some ideas from portfolio theory, based on Chapters sixteen and seventeen in Ruppert and Matteson. A basic tenet of portfolio construction is that an investor has to trade off between, one, maximizing expected return, and two, minimizing the variance of the return. There is typically not a unique solution to this problem. That is worth pausing on, because it is unusual. In most of this course there has been a right answer — the maximum likelihood estimate, the best model by A I C. Here there is not. An investor has to make a decision as to how much risk, that is variance, they are willing to tolerate, and then work to maximize expected return subject to that constraint. Different tolerances give different answers, and none of them is wrong." }),

    /* ================================================ 2. mixing */
    title({ n: 2, title: "Mixing with the risk-free asset", tone: "emerald", chapter: "Mixing",
      sub: "The simplest possible portfolio problem, worked.",
      say: "Chapter two. The simplest portfolio problem there is, worked in full — because everything else is built on its answer.", dur: 10 }),

    derive({ dur: 46, chapter: "Mixing", heading: "His own worked exercise",
      lines: [
        ["R = wR_P + (1-w)r_0", "weight $w$ on a portfolio with mean 0.15, SD 0.25; the rest risk-free at 0.06"],
        ["E(R) = w(0.15) + (1-w)(0.06) = 0.06 + 0.09w", "expectation is linear — no assumptions needed"],
        ["V(R) = w^2(0.25)^2 + (1-w)^2 \\cdot 0^2 + 2\\,\\text{Cov}(\\cdot) = w^2(0.25)^2", "the risk-free asset has zero variance AND zero covariance"],
        ["SD(R) = w/4", "so both mean and SD are linear in $w$ — the locus is a straight line"],
        ["\\text{slope} = \\frac{E(R_P) - r_0}{SD(R_P)}", "and he labels this slope: the Sharpe ratio"],
      ],
      say: "Suppose that a portfolio is assumed to be such that its return is modelled as a random variable with mean nought point one five and standard deviation nought point two five. The risk free rate of return is nought point nought six. You are faced with allocating your money between these two choices: put weight w on the portfolio, and weight one minus w on the risk free asset. What is the mean and variance as a function of w? Step one: the total return R is w times R P plus one minus w times r nought. Step two: the expectation. Expectation is linear, so it is w times nought point one five plus one minus w times nought point nought six, which simplifies to nought point nought six plus nought point nought nine w. Step three, and this is where the subtlety is. Expand the variance and you would normally get three terms: w squared times the first variance, one minus w squared times the second, and twice the covariance. But the risk free rate is a constant. A constant has zero variance, and zero covariance with anything. So both of those terms vanish exactly — not approximately — and we are left with w squared times nought point two five squared. Step four: the standard deviation is therefore w over four. And now notice what we have. Both the mean and the standard deviation are linear in w. So as w runs from zero to one, the point traces out a straight line. Step five: its slope is the expected return on the portfolio minus the risk free rate, all over the standard deviation of the portfolio. He labels that slope in the margin, and it has a name." }),

    plot({ dur: 34, chapter: "Mixing",
      caption: "**The locus is a straight line** from $F$ (all risk-free) to $w=1$ (all portfolio). Its slope is the **Sharpe ratio**.",
      note: "expected return against standard deviation, as $w$ runs from 0 to 1",
      say: "There is the line. At the left hand end, where w is zero, everything is in the risk free asset: no risk at all, and a return of six percent. That point is called F. At the right hand end, w equals one, everything is in the risky portfolio: standard deviation nought point two five, expected return fifteen percent. And every mixture in between sits on the straight line joining them. The slope of that line is the extra expected return you receive per unit of standard deviation you accept. That is a very natural way to judge an investment, and it is the quantity the rest of this chapter is built around.",
      draw({ ctx, W, H, t, dur, data, axes }) {
        const a = axes(ctx, { x: [0, 0.3], y: [0.04, 0.17], W, H, pad: { l: 60, r: 28, t: 52, b: 48 } });
        a.grid(5, 4).frame();
        a.ticks({ xs: [0, 0.1, 0.2, 0.3], ys: [0.05, 0.08, 0.11, 0.14, 0.17], xfmt: (v) => v.toFixed(2), yfmt: (v) => v.toFixed(2) });
        const k = clamp01((t - 1) / (dur * 0.5));
        const n = Math.max(2, Math.round(data.mixLine.length * easeOut(k)));
        a.line(data.mixLine.slice(0, n), { color: P.emerald, width: 2.8 });
        a.dots([[0, 0.06]], { color: P.blue, r: 5 });
        a.chip("F   (w = 0)", a.sx(0) + 10, a.sy(0.06), { color: P.blue });
        if (k > 0.9) {
          a.dots([[0.25, 0.15]], { color: P.emerald, r: 5 });
          a.chip("w = 1", a.sx(0.25) - 8, a.sy(0.15) - 16, { color: P.emerald, bg: "rgba(0,164,114,0.12)", align: "right" });
          a.chip("slope = Sharpe ratio", a.sx(0.11), a.sy(0.123), { color: P.emerald, bg: "rgba(0,164,114,0.12)" });
        }
        a.note("SD(R)", (a.L + a.R) / 2, a.B + 32, { align: "center" });
      },
    }),

    formula({ dur: 34, chapter: "Mixing", heading: "Mixing two risky assets is different", tone: "blue",
      tex: "V(R) = w^2\\sigma_1^2 + (1-w)^2\\sigma_2^2 + 2w(1-w)\\sigma_1\\sigma_2\\rho_{12}",
      notes: [
        "Now **neither** asset is risk-free, so **no term vanishes** — the cross term stays.",
        "The mean is still linear: $E(R)=w\\mu_1+(1-w)\\mu_2$. The variance is **not**.",
        "In general for $q$ risky assets: $E(\\mathbf{w}^T\\mathbf{R}) = \\mathbf{w}^T\\boldsymbol\\mu$ and $V(\\mathbf{w}^T\\mathbf{R}) = \\mathbf{w}^T\\Sigma\\mathbf{w}$.",
      ],
      say: "Now change the problem. Suppose there are a pair of assets whose returns are modelled as random variables R one and R two, with means mu one and mu two, standard deviations sigma one and sigma two, and correlation rho one two. Weight w will be placed on asset one. The mean is as before: w mu one plus one minus w mu two, still linear. The variance is not. Expand it and this time nothing vanishes, because neither asset is a constant. We get w squared sigma one squared, plus one minus w squared sigma two squared, plus two w times one minus w times sigma one sigma two rho one two. That last term is the cross term, and it is the whole of diversification: if the correlation is low or negative, it reduces the portfolio's variance below what either asset has alone. And because the mean is linear in w while the standard deviation is not, the locus is no longer a straight line — it bends. In general, for q risky assets, collect returns into a vector R, weights into a vector w, write mu for the mean vector and capital sigma for the covariance matrix. Then the portfolio mean is w transpose mu and the portfolio variance is w transpose sigma w. Those two expressions are the entire framework and they come back in Part sixteen." }),

    /* ================================================ 3. the frontier */
    title({ n: 3, title: "The efficient frontier", tone: "amber", chapter: "The frontier",
      sub: "Reading Figure 16.1 — and finding the one portfolio that matters.",
      say: "Chapter three. The efficient frontier, the tangency portfolio, and the capital market line. This is the heart of the Part.", dur: 10 }),

    plot({ dur: 44, chapter: "The frontier",
      caption: "**The curve of all mixtures of two risky assets.** Only the upper branch is admissible — that is the **efficient frontier**. **MV** is the minimum variance portfolio.",
      note: "Example 16.2 in R&M: $\\mu_1=0.14,\\ \\mu_2=0.08,\\ \\sigma_1=0.2,\\ \\sigma_2=0.15,\\ \\rho_{12}=0$",
      say: "Here is the picture, reproducing Figure sixteen point one from Ruppert and Matteson. The curve shows the space of possible expected value and standard deviation values as w is varied, for the two assets in Example sixteen point two. R one and R two are the endpoints, putting all the weight on one asset or the other. Now the key feature. The curve bends back on itself, and the leftmost point is marked MV: the minimum variance portfolio, the least risky combination available. And here is the argument that does the work. Only those along the upper branch, drawn in red, are admissible, since we would not choose a portfolio with smaller expected value and larger SD. Look at the grey lower branch and check that for yourself: for any grey point, there is a red point directly above it with the same risk and a higher expected return. Nobody would ever take the grey one. This red portion is called the efficient frontier. One caveat about MV, which he notes: if this portfolio is chosen, the investor will have to accept lower expected returns than some other available options. Minimum risk is not the same as best.",
      draw({ ctx, W, H, t, dur, data, axes }) {
        const a = axes(ctx, { x: [0, 0.235], y: [0.055, 0.152], W, H, pad: { l: 60, r: 36, t: 52, b: 48 } });
        a.grid(5, 4).frame();
        a.ticks({ xs: [0, 0.05, 0.1, 0.15, 0.2], ys: [0.06, 0.08, 0.1, 0.12, 0.14], xfmt: (v) => v.toFixed(2), yfmt: (v) => v.toFixed(2) });
        const k1 = clamp01((t - 1) / 7);
        if (k1 > 0) {
          a.line(data.lower.slice(0, Math.max(2, Math.round(data.lower.length * easeOut(k1)))), { color: P.muted, width: 2 });
          a.line(data.frontier.slice(0, Math.max(2, Math.round(data.frontier.length * easeOut(k1)))), { color: P.muted, width: 2 });
        }
        const k2 = clamp01((t - 12) / 8);
        if (k2 > 0) a.line(data.frontier.slice(0, Math.max(2, Math.round(data.frontier.length * easeOut(k2)))), { color: P.red, width: 3 });
        if (t > 9) { a.dots([data.MV], { color: P.blue, r: 5 }); a.chip("MV", a.sx(data.MV[0]) - 8, a.sy(data.MV[1]), { color: P.blue, align: "right" }); }
        if (t > 6) {
          a.dots([[0.2, 0.14], [0.15, 0.08]], { color: P.ink, r: 4 });
          a.label("R1", { x: 0.205, y: 0.142, color: P.ink, size: 12 });
          a.label("R2", { x: 0.155, y: 0.0805, color: P.ink, size: 12 });
        }
        if (k2 > 0.8) a.chip("efficient frontier", a.sx(0.135), a.sy(0.139), { color: P.red, bg: "rgba(186,26,26,0.10)" });
        a.note("Standard Deviation", (a.L + a.R) / 2, a.B + 32, { align: "center" });
      },
    }),

    plot({ dur: 46, chapter: "The frontier",
      caption: "**Add the risk-free asset $F$ and draw the tangent.** It touches the frontier at the **tangency portfolio $T$** — and the whole line beats the frontier.",
      note: "every portfolio on the line F–T is an **efficient portfolio**; the line is the **capital market line**",
      say: "Now we put the two halves of this Part together. Add the risk free asset back in, as the point F at a standard deviation of zero and a return of six percent. From chapter two we know that mixing F with any portfolio on the curve gives a straight line between them. So: which portfolio should we mix with? Watch what happens as we sweep a line from F across the frontier. Every one of those lines is achievable. We want the steepest one, because for any level of risk, the steepest line gives the highest return. And the steepest line from F that still touches the curve is the tangent. The point of intersection is called the tangency portfolio, labelled T. Now look at what we have gained. The tangent line sits above the efficient frontier almost everywhere. So for nearly every level of risk, a mixture of F and T beats anything made purely from the risky assets. His own answer to the exercise says exactly this: you should choose a portfolio which lies on the line between F and T. And he adds, about a hypothetical portfolio P sitting on the curve below the tangent: I would not want to mix with P because it has smaller expected value for the same risk, as compared with T. The line that joins F and T is called the capital market line, and portfolios which fall on this line are called efficient portfolios.",
      draw({ ctx, W, H, t, dur, data, axes }) {
        const a = axes(ctx, { x: [0, 0.235], y: [0.055, 0.152], W, H, pad: { l: 60, r: 36, t: 52, b: 48 } });
        a.grid(5, 4).frame();
        a.ticks({ xs: [0, 0.05, 0.1, 0.15, 0.2], ys: [0.06, 0.08, 0.1, 0.12, 0.14], xfmt: (v) => v.toFixed(2), yfmt: (v) => v.toFixed(2) });
        a.line(data.lower, { color: P.muted, width: 1.8 });
        a.line(data.frontier, { color: P.red, width: 2.6 });
        a.dots([[0, data.R0]], { color: P.blue, r: 5 });
        a.chip("F", a.sx(0) + 10, a.sy(data.R0), { color: P.blue });
        /* sweep candidate lines, then settle on the tangent */
        const sweep = clamp01((t - 3) / 14);
        if (sweep > 0 && sweep < 1) {
          const idx = Math.floor(sweep * (data.frontier.length - 1));
          const [sd, m] = data.frontier[idx];
          a.line([[0, data.R0], [0.232, data.R0 + ((m - data.R0) / sd) * 0.232]], { color: P.muted, width: 1.4, dash: [4, 4] });
          a.dots([[sd, m]], { color: P.muted, r: 4 });
        }
        const kT = clamp01((t - 17) / 6);
        if (kT > 0) {
          a.line(data.cml.slice(0, Math.max(2, Math.round(data.cml.length * easeOut(kT)))), { color: P.blue, width: 2.8 });
          a.dots([data.T], { color: P.blue, r: 6 });
          a.chip("T", a.sx(data.T[0]) + 9, a.sy(data.T[1]) - 10, { color: P.blue });
        }
        if (t > 26) { a.dots([data.Pdom], { color: P.amber, r: 5 }); a.chip("P (dominated)", a.sx(data.Pdom[0]) - 9, a.sy(data.Pdom[1]) + 2, { color: P.amber, bg: "rgba(194,129,10,0.12)", align: "right" }); }
        if (t > 32) a.chip("capital market line", a.sx(0.055), a.sy(0.128), { color: P.blue });
        a.note("Standard Deviation", (a.L + a.R) / 2, a.B + 32, { align: "center" });
      },
    }),

    formula({ dur: 34, chapter: "The frontier", heading: "The Sharpe ratio", tone: "blue",
      tex: "\\text{Sharpe} = \\frac{E(R_P) - r_0}{SD(R_P)}",
      notes: [
        "An **oft-cited, very natural measure of performance** — people refer to the “Sharpe” of their portfolio.",
        "It gets **directly at the tradeoff** between excess returns and the risk, as quantified by the standard deviation.",
        "**The tangency portfolio maximizes the Sharpe ratio over all portfolios on the efficient frontier of risky assets.**",
      ],
      say: "Name the slope. The line which joins F and T has slope expected return on the portfolio minus r nought, all over the standard deviation of the portfolio, where r nought is the risk free rate. This is referred to as the Sharpe ratio of the portfolio. It is an oft cited, very natural measure of performance — you often hear people refer to the Sharpe of their portfolio. It gets directly at the tradeoff between excess returns and the risk, as quantified by the standard deviation. And now the tangency portfolio has a second characterisation, which is the one to remember: the tangency portfolio maximizes the Sharpe ratio over all portfolios on the efficient frontier of risky assets. Those two descriptions are the same fact. The Sharpe ratio is the slope of the line from F to a portfolio; the steepest such line is the tangent; so the point of tangency is the maximiser." }),

    points({ dur: 30, heading: "The consequence people get wrong", tone: "amber", chapter: "The frontier",
      items: [
        "The **market portfolio** $M$ is the **tangency portfolio for a collection of risky assets**.",
        "**For any efficient portfolio, the Sharpe ratio is the same**, since the increase in risk relative to the increase in reward is **constant along this line** — and equal to the Sharpe ratio.",
        "So moving up the capital market line does **not** improve your Sharpe ratio. It only changes **how much** risk and reward you take, in a fixed proportion.",
        "Where you sit on the line is set by your **risk tolerance**. The slope is not yours to choose.",
      ],
      say: "One more labelling and one consequence. In Figure seventeen point one the market portfolio — that is, the tangency portfolio for a collection of risky assets — is labelled M. Now the consequence. Note that for any efficient portfolio, the Sharpe ratio is the same, since the increase in risk relative to the increase in reward is constant along this line, and equal to the Sharpe ratio. This trips people up constantly, so hold it carefully. A cautious investor sitting near F and an aggressive one sitting far up the line have identical Sharpe ratios. Moving up the line does not make you a better investor; it only scales your position up. The Sharpe ratio is the slope, and a straight line has one slope. Where you sit along it is determined by your risk tolerance. The slope is determined by the market and the risk free rate, and is not yours to choose." }),

    /* ================================================ 4. beta */
    title({ n: 4, title: "The security market line and beta", tone: "emerald", chapter: "Beta",
      sub: "From portfolios to individual stocks.",
      say: "Chapter four. So far everything has been about portfolios. Now we come to individual stocks, and to beta.", dur: 10 }),

    formula({ dur: 36, chapter: "Beta", heading: "What CAPM predicts", tone: "emerald",
      tex: "E(R_j) - r_0 = \\left(\\frac{\\text{Cov}(R_M, R_j)}{V(R_M)}\\right)\\times\\big(E(R_M) - r_0\\big), \\qquad \\beta_j = \\frac{\\text{Cov}(R_M, R_j)}{V(R_M)}",
      notes: [
        "Figure 17.2 depicts a line with slope $E(R_M)-r_0$, called the **security market line (SML)**.",
        "**CAPM predicts that all individual stocks will fall somewhere on this line.**",
        "Note it constrains the **excess** return, not the return — you must add $r_0$ back.",
      ],
      say: "Let R M denote a random variable which models the return of the market or tangency portfolio. Figure seventeen point two in Ruppert and Matteson depicts a line with slope expected market return minus r nought. This line is called the security market line, or S M L. CAPM predicts that all individual stocks — one of which has return modelled by R j — will fall somewhere on this line, such that the excess return for that stock can be expressed as the covariance of R M and R j, over the variance of R M, times the market's excess return. And that leading bracket is denoted beta j. Two warnings. First, do not confuse this plot with the last one. The capital market line lives in standard deviation versus expected return space and describes portfolios. The security market line lives in beta versus risk premium space and describes individual stocks. Different axes, different objects. Second, the equation constrains the excess return. If a question gives you a beta and asks for the expected return, you must add r nought back at the end. A stock with beta zero has expected return equal to the risk free rate, not zero." }),

    plot({ dur: 36, chapter: "Beta",
      caption: "**The security market line.** Every stock is predicted to lie on it. $\\beta<1$ is **non-aggressive**, $\\beta>1$ is **aggressive**, and the market sits at $\\beta=1$.",
      note: "risk premium against $\\beta$ — the market portfolio is the point at $\\beta = 1$",
      say: "Here is that line, with stocks scattered along it. The horizontal axis is beta and the vertical axis is the risk premium, which is the expected excess return. The line passes through the origin — a stock with no covariance with the market earns no premium — and its slope is the market's own excess return. The market portfolio sits at beta exactly one, marked by the dotted vertical. Everything to the left of it is labelled non aggressive in the figure, and everything to the right aggressive. And notice the prediction being made. CAPM does not say stocks tend to lie near this line. It says they lie on it. In reality they scatter, which is precisely the gap a mean model leaves open and which the alpha term will capture in a moment.",
      draw({ ctx, W, H, t, dur, data, axes }) {
        const a = axes(ctx, { x: [0, 1.5], y: [0, 1.25], W, H, pad: { l: 56, r: 30, t: 52, b: 48 } });
        a.grid(5, 4).frame();
        a.ticks({ xs: [0, 0.5, 1, 1.5], ys: [0, 0.25, 0.5, 0.75, 1], xfmt: (v) => v.toFixed(1), yfmt: (v) => v.toFixed(2) });
        const k = clamp01((t - 1) / (dur * 0.35));
        a.line(data.sml.slice(0, Math.max(2, Math.round(data.sml.length * easeOut(k)))), { color: P.ink, width: 2.2 });
        const kd = clamp01((t - 9) / (dur * 0.3));
        a.dots(data.stocks.slice(0, Math.max(0, Math.round(data.stocks.length * easeOut(kd)))), { color: P.blue, r: 4 });
        if (t > 16) {
          a.vline(1, { color: P.ink, width: 1.3, dash: [3, 3] });
          a.dots([[1, 0.8]], { color: P.emerald, r: 5.5 });
          a.chip("market portfolio", a.sx(1) + 10, a.sy(0.62), { color: P.emerald, bg: "rgba(0,164,114,0.12)" });
        }
        if (t > 22) {
          a.note("non-aggressive", a.sx(0.5), a.sy(0.08), { align: "center", color: P.muted, weight: 700 });
          a.note("aggressive", a.sx(1.26), a.sy(0.08), { align: "center", color: P.muted, weight: 700 });
        }
        a.note("Beta", (a.L + a.R) / 2, a.B + 32, { align: "center" });
      },
    }),

    derive({ dur: 40, chapter: "Beta", heading: "Why the average beta is 1 — his own derivation",
      lines: [
        ["V(R_M) = \\text{Cov}(R_M, R_M) = \\text{Cov}\\Big(\\textstyle\\sum_j w_j R_j,\\ R_M\\Big)", "the market is itself a weighted sum of its stocks"],
        ["= \\sum_j w_j\\,\\text{Cov}(R_j, R_M)", "each term is the contribution from stock $j$"],
        ["\\frac{V(R_M)}{V(R_M)} = \\sum_j w_j \\frac{\\text{Cov}(R_j,R_M)}{V(R_M)}", "divide both sides by $V(R_M)$"],
        ["1 = \\sum_j w_j \\beta_j", "so on average, the stocks in the portfolio have $\\beta$ of 1"],
      ],
      say: "He asks for a practical interpretation of beta, and starts by decomposing total risk. The variance of the market return is the covariance of the market with itself. But the market is a weighted sum of its constituent stocks, so that is the covariance of the sum of w j R j with R M. Covariance is linear in its first argument, so this equals the sum over j of w j times the covariance of R j with R M. Each term in that sum is the contribution to total market risk from stock j — which is already a nice reading. Now divide both sides by the variance of R M. The left hand side becomes one. On the right, each term becomes w j times covariance over variance, which is w j beta j. So one equals the sum of w j beta j. In words: on average, the stocks in the portfolio have beta of one. That is what anchors the scale. Beta is not an arbitrary number; it is measured relative to the market, and the weighted average across the market is exactly one by construction." }),

    points({ dur: 28, heading: "Reading a beta", tone: "blue", chapter: "Beta",
      items: [
        "If $\\beta_j = 1$: fluctuations in the stock are **consistent with the overall market**.",
        "If $\\beta_j > 1$: fluctuations are **larger than the market**, so you are taking on more risk — **“aggressive”**.",
        "If $\\beta_j < 1$: fluctuations are **smaller than the market**.",
        "His reference points: large $\\beta$ is **NVDA $\\approx 2.5$**; small $\\beta$ is **KO $\\approx 0.27$**; and his AAPL estimate was **$\\approx 1.11$**, against Yahoo's 1.09.",
      ],
      say: "So, reading a beta. If beta j equals one, fluctuations in the stock are consistent with the overall market. If beta j is greater than one, fluctuations are larger than the market, so you are taking on more risk — aggressive. And if beta j is less than one, fluctuations are smaller than the market. His own reference points, which anchor the scale usefully. An example of a stock with large beta is NVDA, at about two point five — a chip maker, which swings far more than the market does. An example with small beta is KO, Coca Cola, at about nought point two seven — people buy soft drinks in a recession too. And his AAPL estimate came out at about one point one one, against the one point zero nine that Yahoo Finance reported on the third of December. A large established company sitting close to one is exactly what you would expect." }),

    /* ================================================ 5. estimating */
    title({ n: 5, title: "Beta is a regression slope", tone: "amber", chapter: "Estimating",
      sub: "Which is why you can actually compute it.",
      say: "Chapter five. The step that turns all of this into something you can compute from data.", dur: 9 }),

    derive({ dur: 36, chapter: "Estimating", heading: "The connection he draws",
      lines: [
        ["\\beta_j = \\frac{\\text{Cov}(R_M, R_j)}{V(R_M)}", "the CAPM definition"],
        ["\\hat\\beta_1 = \\frac{\\widehat{\\text{Cov}}(X,Y)}{\\hat V(X)}", "the slope of the least squares regression line"],
        ["E(R_j) - r_0 = \\beta_j\\big(E(R_M) - r_0\\big)", "with $Y = R_j - r_0$ and $X = R_M - r_0$"],
        ["\\Rightarrow\\ \\text{regress } (R_j - r_0) \\text{ on } (R_M - r_0)", "the slope of that regression estimates $\\beta_j$"],
      ],
      say: "He asks: how does the definition of beta above relate to the slope in simple linear regression? Put the two expressions side by side. Beta j is the covariance of the market and the stock, over the variance of the market. And recall that the slope of the least squares regression line is the sample covariance of X and Y, over the sample variance of X. Those are the same shape of expression. So match them up. CAPM says the stock's excess return equals beta times the market's excess return. So let Y be R j minus r nought, the stock's excess return, and let X be R M minus r nought, the market's. Then, in his words: I could obtain data on R j minus r nought and on R M minus r nought, then run a regression to estimate beta j. That is the whole trick. Note which variable goes on which axis — the market is X, the stock is Y. Swap them and you get the reciprocal of a different quantity, not beta." }),

    code({ dur: 34, chapter: "Estimating", heading: "The code, read carefully", file: "capm.py",
      body: `symbol = "AAPL"
startdate, enddate = "2021-11-17", "2026-11-17"   # five years
stockdat = yf.Ticker(symbol).history(start=startdate, end=enddate)
SP500dat = yf.Ticker("^GSPC").history(start=startdate, end=enddate)

# aggregate the risk-free rate to monthly by averaging within each month
IRXdat.index   = IRXdat.index.strftime('%Y %m')
IRXdatByMonth  = IRXdat.groupby(level=0).mean()

# /1200 = /100 (percent -> fraction) and /12 (annual -> monthly)
stockExReturns  = (stockreturns  - IRXdatByMonth['Close']/1200).dropna()
marketExReturns = (marketreturns - IRXdatByMonth['Close']/1200).dropna()

covmat = np.cov(marketExReturns, stockExReturns)   #  X , Y
beta   = covmat[1,0]/covmat[0,0]                   #  Cov(X,Y) / V(X)
alpha  = np.mean(stockExReturns) - beta*np.mean(marketExReturns)
# The value of beta is 1.124 ;  alpha is 0.004`,
      caption: "**A standard approach is five years of monthly data**, with the market taken from the S&P 500 (`^GSPC`). The `/1200` is the detail worth knowing.",
      say: "So in practice the betas of individual stocks can be estimated using linear regression, and a standard approach is to use five years of monthly data to obtain this estimate. Market data usually comes from the S and P five hundred index. Three details he annotates. First, the risk free rate data has to be aggregated to monthly, which is done by averaging all the observations within each calendar month. Second, the division by twelve hundred. That is one hundred, to turn a quoted percentage into a fraction, times twelve, to turn an annual rate into a monthly one — recall that rates are almost always stated in annual terms, so they must be scaled to whatever period you are working in. Third, and he circles this, the covariance matrix entries. Cov mat one zero is the estimated covariance of X and Y, and cov mat zero zero is the estimated variance of X, where X is the market excess returns because it was the first argument to n p dot cov. And the alpha line is just Y bar minus beta hat X bar, the ordinary least squares intercept. For AAPL the result is beta one point one two four, alpha nought point zero zero four." }),

    plot({ dur: 38, chapter: "Estimating",
      caption: "**The regression.** 60 monthly points, AAPL's excess return against the S&P 500's. The slope of the red line is $\\hat\\beta = 1.124$.",
      note: "scatter is what a mean model does NOT describe — that is the alpha and the noise",
      say: "And here is what that regression looks like. Each blue dot is one month: the market's excess return horizontally, AAPL's vertically. Sixty of them, five years of monthly data. The red line is the least squares fit, and its slope is one point one two four. That is the beta. Now look at the scatter around that line, because this is where the chapter closes the loop with chapter one. CAPM predicted that stocks lie on the security market line. These points plainly do not lie on the line; they scatter about it, and some of them a long way. CAPM has nothing to say about that scatter — it specified the mean relationship and stopped. That is exactly what being a mean model means, and it is why the fit is least squares. The intercept, alpha, is the small part CAPM also does not explain: strict CAPM says it should be zero, and here it is nought point zero zero four.",
      draw({ ctx, W, H, t, dur, data, axes }) {
        const a = axes(ctx, { x: [-0.12, 0.1], y: [-0.16, 0.2], W, H, pad: { l: 62, r: 26, t: 52, b: 48 } });
        a.grid(5, 4).frame();
        a.ticks({ xs: [-0.1, -0.05, 0, 0.05, 0.1], ys: [-0.1, 0, 0.1, 0.2], xfmt: (v) => v.toFixed(2), yfmt: (v) => v.toFixed(2) });
        a.hline(0, { color: P.grid, width: 1.2, dash: null });
        a.vline(0, { color: P.grid, width: 1.2, dash: null });
        const k = clamp01((t - 1) / (dur * 0.42));
        a.dots(data.reg.slice(0, Math.max(0, Math.round(data.reg.length * easeOut(k)))), { color: P.blue, r: 3.6 });
        const k2 = clamp01((t - 14) / 6);
        if (k2 > 0) a.line([data.fit[0], [data.fit[0][0] + (data.fit[1][0] - data.fit[0][0]) * k2,
                                           data.fit[0][1] + (data.fit[1][1] - data.fit[0][1]) * k2]], { color: P.red, width: 2.6 });
        if (k2 > 0.9) a.chip("slope = β̂ = 1.124", a.sx(0.012), a.sy(-0.1), { color: P.red, bg: "rgba(186,26,26,0.10)" });
        a.note("Excess Monthly Returns for S&P 500", (a.L + a.R) / 2, a.B + 32, { align: "center" });
      },
    }),

    /* ================================================ recap */
    recap({ dur: 42,
      items: [
        "**Excess Return = Actual Return − Risk-Free Rate**, the risk-free rate often taken as the **13-week treasury bill**.",
        "Portfolio construction trades **expected return against variance**, and has **no unique solution** — the investor picks a risk tolerance.",
        "The **efficient frontier** is the admissible branch: never take smaller $E$ **and** larger $SD$. **MV** is minimum variance, and it is not “best”.",
        "**Sharpe $= (E(R_P)-r_0)/SD(R_P)$**. The **tangency portfolio maximises it**; the **capital market line** joins $F$ to $T$; **every efficient portfolio shares the same Sharpe ratio**.",
        "**$\\beta_j = \\text{Cov}(R_M,R_j)/V(R_M)$**, $\\sum_j w_j\\beta_j = 1$, and $\\beta>1$ is aggressive. NVDA $\\approx 2.5$, KO $\\approx 0.27$.",
        "**Beta is a least squares slope** — regress the stock's excess returns on the market's, five years of monthly data. CAPM is a **mean model**: the scatter is not modelled.",
      ],
      say: "To recap, six things. One. Excess return equals actual return minus the risk free rate of return, and the risk free rate is often taken from the thirteen week treasury bill. Two. Portfolio construction trades expected return against variance, and typically has no unique solution — the investor decides how much variance to tolerate and maximises return subject to it. Three. The efficient frontier is the admissible branch of the curve: you would never accept smaller expected value and larger standard deviation. MV is the minimum variance portfolio, and minimum risk is not the same as best. Four. The Sharpe ratio is expected excess return over standard deviation. The tangency portfolio maximises it over the efficient frontier of risky assets; the line from F to T is the capital market line; portfolios on it are efficient; and every one of them has the same Sharpe ratio, because it is the slope of a straight line. Five. Beta j is the covariance of the market and the stock over the variance of the market. The weighted average beta across the market is one. Greater than one is aggressive — NVDA about two point five; less than one is not — KO about nought point two seven. Six. Beta is a least squares slope: regress the stock's excess returns on the market's, standardly using five years of monthly data. And CAPM is a mean model, so the scatter around that line is left entirely unmodelled." }),
  ],
});
