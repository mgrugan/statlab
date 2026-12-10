/* StatLab — Section 1, Paper E: reading figures.
 *
 * The Parts 12-16 notebooks are mostly plots: yield curve shapes, the three
 * Nelson-Siegel factors, scree plots and loadings, simulated short-rate
 * paths, the efficient frontier and the security market line, the CAPM
 * regression. The midterms asked questions of exactly this shape — a figure
 * is printed and you are asked what it shows or what follows from it — so
 * every question here does that.
 *
 * Same scope and weighting as the other Section 1 papers: Parts 12 to 16,
 * 5/5/4/5/3. Several figures carry two questions, as on a real paper.
 */

/* ------------------------------------------------------------- projection
   The shared Figure component draws its axes at x 40..395, y 12..215, so
   data is projected just inside that box. `S` makes a polyline string,
   `D` makes pixel pairs for scatter. */
const BOX = { x0: 50, x1: 390, y0: 28, y1: 208 };
const proj = (xlo, xhi, ylo, yhi) => ({
  x: (v) => BOX.x0 + ((v - xlo) / (xhi - xlo)) * (BOX.x1 - BOX.x0),
  y: (v) => BOX.y1 - ((v - ylo) / (yhi - ylo)) * (BOX.y1 - BOX.y0),
});
const S = (pairs, p) => pairs.map(([a, b]) => `${p.x(a).toFixed(1)},${p.y(b).toFixed(1)}`).join(" ");
const D = (pairs, p) => pairs.map(([a, b]) => [+p.x(a).toFixed(1), +p.y(b).toFixed(1)]);
const lin = (a, b, n) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));
const vline = (xv, p, stroke = "var(--muted-foreground)", dash = "4 4") =>
  ({ d: `M ${p.x(xv).toFixed(1)} ${BOX.y0} L ${p.x(xv).toFixed(1)} ${BOX.y1}`, stroke, dash });
const hline = (yv, p, stroke = "var(--muted-foreground)", dash = "4 4") =>
  ({ d: `M ${BOX.x0} ${p.y(yv).toFixed(1)} L ${BOX.x1} ${p.y(yv).toFixed(1)}`, stroke, dash });

const BLUE = "var(--blue-bright)", RED = "var(--destructive)",
      GREEN = "var(--emerald)", MUTED = "var(--muted-foreground)";

/* deterministic noise, so the figures are stable across builds */
let _s = 20261211;
const rnd = () => ((_s = (_s * 1103515245 + 12345) % 2147483648) / 2147483648 - 0.5) * 2;

/* ------------------------------------------------------------- Part 12 */
const pYC = proj(0, 30, 3.6, 6.2);
const RISING   = lin(0.08, 30, 90).map((t) => [t, 4.0 + 1.7 * (1 - Math.exp(-t / 3.2))]);
const INVERTED = lin(0.08, 30, 90).map((t) => [t, 5.5 - 1.2 * (1 - Math.exp(-t / 4.0))]);
const FLAT     = lin(0.08, 30, 90).map((t) => [t, 4.72 + 0.04 * t ** 0.3]);

const MAT = [1 / 12, 2 / 12, 3 / 12, 6 / 12, 1, 2, 3, 5, 7, 10, 20, 30];
const OBS = [4.06, 4.13, 4.18, 4.43, 4.78, 4.90, 4.97, 5.01, 5.12, 5.23, 5.62, 5.60];
const pOBS = proj(0, 30, 3.9, 6.0);

const pFAC = proj(0, 20, -0.06, 1.1);
const TAU = 2;
const F_LEVEL = lin(0.02, 20, 90).map((t) => [t, 1]);
const F_SLOPE = lin(0.02, 20, 90).map((t) => [t, (1 - Math.exp(-t / TAU)) / (t / TAU)]);
const F_CURVE = lin(0.02, 20, 90).map((t) => [t, (1 - Math.exp(-t / TAU)) / (t / TAU) - Math.exp(-t / TAU)]);

const B0 = 5.75, B1 = -1.85, B2 = -1.10, T2 = 1.6;
const nsY = (t) => B0 + B1 * ((1 - Math.exp(-t / T2)) / (t / T2))
                      + B2 * ((1 - Math.exp(-t / T2)) / (t / T2) - Math.exp(-t / T2));
const nsR = (t) => B0 + B1 * Math.exp(-t / T2) + B2 * (t / T2) * Math.exp(-t / T2);
const FIT_Y = lin(0.05, 30, 110).map((t) => [t, nsY(t)]);
const FIT_R = lin(0.05, 30, 110).map((t) => [t, nsR(t)]);
const pFIT = proj(0, 30, 3.8, 6.4);

const pPR = proj(0, 30, 0, 100);
const PR_NOW = lin(0.3, 30, 90).map((T) => [T, 100 * Math.exp(-T * nsY(T) / 100)]);
const PR_UP  = lin(0.3, 30, 90).map((T) => [T, 100 * Math.exp(-T * (nsY(T) + 1) / 100)]);

/* ------------------------------------------------------------- Part 13 */
const EVR = [0.6787, 0.1635, 0.0545, 0.0416, 0.0208, 0.0164, 0.011, 0.0047, 0.0036, 0.0028];
const pSCREE = proj(0.5, 10.5, 0, 0.75);
const SCREE = EVR.map((v, i) => [i + 1, v]);

const L1 = [-0.021, 0.048, 0.096, 0.12, 0.252, 0.327, 0.4, 0.429, 0.414, 0.389, 0.37];
const L2 = [-0.52, -0.46, -0.39, -0.3, -0.12, 0.02, 0.17, 0.25, 0.3, 0.33, 0.33];
const L3 = [0.44, 0.33, 0.18, 0.02, -0.26, -0.36, -0.3, -0.16, 0.04, 0.3, 0.42];
const LMAT = [1 / 12, 1 / 4, 1 / 2, 1, 2, 3, 5, 7, 10, 20, 30];
const pLOAD = proj(0, 30, -0.6, 0.55);

const pCL = proj(-3, 3, -3, 3);
const CLOUD = Array.from({ length: 80 }, () => {
  const a = (rnd() + rnd() + rnd()) * 0.62, b = (rnd() + rnd()) * 0.14;
  return [a * 0.92 - b * 0.39, a * 0.39 + b * 0.92];
});
const AX1 = [[-2.6 * 0.92, -2.6 * 0.39], [2.6 * 0.92, 2.6 * 0.39]];
const AX2 = [[2.0 * 0.39, -2.0 * 0.92], [-2.0 * 0.39, 2.0 * 0.92]];

/* ------------------------------------------------------------- Part 14 */
const pTNX = proj(2012, 2025, 0, 5.6);
const TNX = (() => {
  const out = []; let r = 1.95;
  const target = (x) => (x < 3 ? 2.3 : x < 6 ? 2.1 : x < 8 ? 2.6 : x < 8.6 ? 0.8 : x < 10 ? 1.7 : 4.3);
  for (let i = 0; i <= 160; i++) { const x = i / 12.3; r += 0.22 * (target(x) - r) + 0.17 * rnd(); out.push([2012 + x, Math.max(0.45, r)]); }
  return out;
})();

/* Both of these figures claim the two paths were driven by IDENTICAL shocks,
   so the shock sequence is generated once and replayed, rather than drawn
   from a shared stream that each call would advance differently. */
const shocks = (seed, n) => {
  let s = seed;
  return Array.from({ length: n }, () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648 - 0.5) * 2);
};

const pVAS = proj(0, 10, 0.5, 7);
const SH_K = shocks(4242, 150);
const vas = (kappa, sigma = 0.75, r0 = 6.2, rbar = 3.5) => {
  const n = SH_K.length, T = 10; const out = [[0, r0]]; let r = r0;
  for (let i = 0; i < n; i++) { r += kappa * (rbar - r) * (T / n) + sigma * Math.sqrt(T / n) * SH_K[i]; out.push([((i + 1) * T) / n, r]); }
  return out;
};
const V_SLOW = vas(0.19), V_FAST = vas(2.6);

/* tuned so the constant-sigma path genuinely crosses zero while the
   square-root one cannot: min -0.61 against min +0.06 */
const pLOW = proj(0, 8, -0.8, 2.0);
const SH_L = shocks(8080, 170);
const lowpath = (sqrt) => {
  const n = SH_L.length, T = 8; const out = [[0, 0.5]]; let r = 0.5;
  for (let i = 0; i < n; i++) {
    const vol = sqrt ? 0.7 * Math.sqrt(Math.max(r, 0)) : 0.7;
    r += 0.15 * (1.2 - r) * (T / n) + vol * Math.sqrt(T / n) * SH_L[i];
    if (sqrt) r = Math.max(r, 0.0005);
    out.push([((i + 1) * T) / n, r]);
  }
  return out;
};
const VAS_LOW = lowpath(false), CIR_LOW = lowpath(true);

/* ------------------------------------------------------------- Part 15 */
const M1 = 0.14, M2 = 0.08, SG1 = 0.2, SG2 = 0.15, R0 = 0.06;
const TWO = lin(0, 1, 160).map((w) => {
  const m = w * M1 + (1 - w) * M2;
  const sd = Math.sqrt(w * w * SG1 * SG1 + (1 - w) ** 2 * SG2 * SG2);
  return [sd, m];
});
const wMV = (SG2 * SG2) / (SG1 * SG1 + SG2 * SG2);
const MV = [Math.sqrt(wMV * wMV * SG1 * SG1 + (1 - wMV) ** 2 * SG2 * SG2), wMV * M1 + (1 - wMV) * M2];
const FRONT = TWO.filter((p) => p[1] >= MV[1]);
const LOWER = TWO.filter((p) => p[1] < MV[1]);
let TAN = FRONT[0], BEST = -1e9;
for (const [sd, m] of FRONT) { const s = (m - R0) / sd; if (s > BEST) { BEST = s; TAN = [sd, m]; } }
const CML = [[0, R0], [0.235, R0 + BEST * 0.235]];
const pFR = proj(0, 0.235, 0.055, 0.152);

const pSML = proj(0, 1.5, 0, 1.25);
const SML = [[0, 0], [1.5, 1.2]];
const SML_DOTS = [[0.2, 0.15], [0.33, 0.25], [0.48, 0.385], [0.55, 0.44], [0.64, 0.5],
                  [1.0, 0.8], [1.12, 0.87], [1.24, 0.99], [1.35, 1.05]]
  .map(([b, r]) => [b, r + 0.015 * rnd()]);

const pREG = proj(-0.12, 0.1, -0.16, 0.2);
const REG = Array.from({ length: 56 }, (_, i) => {
  const x = -0.105 + 0.19 * (i / 55) + 0.012 * rnd();
  return [x, 0.004 + 1.124 * x + 0.045 * rnd()];
});
const REG_FIT = [[-0.105, 0.004 + 1.124 * -0.105], [0.088, 0.004 + 1.124 * 0.088]];

/* ------------------------------------------------------------- Part 16 */
const pCAGR = proj(0, 5, 60, 285);
const P0 = 72.0;
const NAIVE = lin(0, 5, 70).map((y) => [y, P0 * (1 + 0.2995) ** y]);
const CAGRP = lin(0, 5, 70).map((y) => [y, P0 * (1 + 0.2821) ** y]);

const SE = 0.121, MU = 0.283;
const npdf = (z) => Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
const pSAMP = proj(MU - 3.6 * SE, MU + 3.6 * SE, 0, 3.6);
const SAMP = lin(MU - 3.6 * SE, MU + 3.6 * SE, 110).map((x) => [x, npdf((x - MU) / SE) / SE]);

const pTF = proj(0.05, 0.36, 0.05, 0.42);
const frontOf = (k) => lin(0.08, 0.34, 80).map((sd) => [sd, 0.06 + (0.62 + k) * Math.sqrt(Math.max(sd - 0.07, 0))]);
const TRUE_F = frontOf(0), EST_F = frontOf(0.22);

/* ================================================================ figures */
export const S1E_FIGURES = {
  yc3: {
    caption: "Figure 1: Three yield curves observed on three different days.",
    viewBox: "0 0 420 240",
    series: [
      { points: S(RISING, pYC), stroke: BLUE, width: 2 },
      { points: S(INVERTED, pYC), stroke: RED, width: 2, dash: "6 4" },
      { points: S(FLAT, pYC), stroke: MUTED, width: 1.8, dash: "2 3" },
    ],
    legend: [{ label: "Curve A", stroke: BLUE },
             { label: "Curve B", stroke: RED, dash: "6 4" },
             { label: "Curve C", stroke: MUTED, dash: "2 3" }],
    xlabel: "Maturity (years)", ylabel: "Yield (%)",
  },

  yc2026: {
    caption: "Figure 2: The US treasury yield curve on one day in 2026, plotted at the twelve maturities the market quotes.",
    viewBox: "0 0 420 240",
    series: [{ points: S(MAT.map((t, i) => [t, OBS[i]]), pOBS), stroke: BLUE, width: 1.6, dash: "5 4" }],
    dots: D(MAT.map((t, i) => [t, OBS[i]]), pOBS),
    xlabel: "Maturity (years)", ylabel: "Rate (%)",
  },

  nsfac: {
    caption: "Figure 3: The three functions the Nelson-Siegel model combines, with tau = 2.",
    viewBox: "0 0 420 240",
    series: [
      { points: S(F_LEVEL, pFAC), stroke: BLUE, width: 2 },
      { points: S(F_SLOPE, pFAC), stroke: RED, width: 2, dash: "6 4" },
      { points: S(F_CURVE, pFAC), stroke: GREEN, width: 2, dash: "2 3" },
    ],
    legend: [{ label: "Factor 1", stroke: BLUE },
             { label: "Factor 2", stroke: RED, dash: "6 4" },
             { label: "Factor 3", stroke: GREEN, dash: "2 3" }],
    xlabel: "Maturity (years)", ylabel: "Weight",
  },

  nsfit: {
    caption: "Figure 4: Observed rates (points), a fitted Nelson-Siegel yield curve (solid) and the forward rate function implied by the same fitted parameters (dashed).",
    viewBox: "0 0 420 240",
    series: [
      { points: S(FIT_Y, pFIT), stroke: BLUE, width: 2.2 },
      { points: S(FIT_R, pFIT), stroke: RED, width: 1.8, dash: "6 4" },
    ],
    dots: D(MAT.map((t, i) => [t, OBS[i]]), pFIT),
    legend: [{ label: "Fitted y(t)", stroke: BLUE }, { label: "Forward r(t)", stroke: RED, dash: "6 4" }],
    xlabel: "Maturity (years)", ylabel: "Rate (%)",
  },

  prices: {
    caption: "Figure 5: Price of a $100 zero-coupon bond against its maturity, on today's curve (solid) and after every rate on the curve rises by one percentage point (dashed).",
    viewBox: "0 0 420 240",
    series: [
      { points: S(PR_NOW, pPR), stroke: BLUE, width: 2.2 },
      { points: S(PR_UP, pPR), stroke: RED, width: 2, dash: "6 4" },
    ],
    legend: [{ label: "Today", stroke: BLUE }, { label: "After +1pp", stroke: RED, dash: "6 4" }],
    xlabel: "Maturity (years)", ylabel: "Price ($)",
  },

  scree: {
    caption: "Figure 6: Proportion of variance explained by each component, from a PCA of day-to-day changes in the yield curve.",
    viewBox: "0 0 420 240",
    series: [{ points: S(SCREE, pSCREE), stroke: BLUE, width: 2 }],
    dots: D(SCREE, pSCREE),
    xlabel: "Component number", ylabel: "Proportion explained",
  },

  load1: {
    caption: "Figure 7: The first component vector (loading), plotted against maturity.",
    viewBox: "0 0 420 240",
    paths: [hline(0, pLOAD, "var(--border)", null)],
    series: [{ points: S(LMAT.map((t, i) => [t, L1[i]]), pLOAD), stroke: BLUE, width: 2 }],
    dots: D(LMAT.map((t, i) => [t, L1[i]]), pLOAD),
    xlabel: "Maturity (years)", ylabel: "Weight",
  },

  load23: {
    caption: "Figure 8: The second (solid) and third (dashed) component vectors, plotted against maturity.",
    viewBox: "0 0 420 240",
    paths: [hline(0, pLOAD, "var(--border)", null)],
    series: [
      { points: S(LMAT.map((t, i) => [t, L2[i]]), pLOAD), stroke: BLUE, width: 2 },
      { points: S(LMAT.map((t, i) => [t, L3[i]]), pLOAD), stroke: RED, width: 2, dash: "6 4" },
    ],
    legend: [{ label: "Component 2", stroke: BLUE }, { label: "Component 3", stroke: RED, dash: "6 4" }],
    xlabel: "Maturity (years)", ylabel: "Weight",
  },

  cloud: {
    caption: "Figure 9: A sample of 80 observations on two variables, with two candidate directions drawn through the sample mean.",
    viewBox: "0 0 420 240",
    paths: [
      { d: `M ${pCL.x(AX1[0][0]).toFixed(1)} ${pCL.y(AX1[0][1]).toFixed(1)} L ${pCL.x(AX1[1][0]).toFixed(1)} ${pCL.y(AX1[1][1]).toFixed(1)}`, stroke: RED, dash: "6 4" },
      { d: `M ${pCL.x(AX2[0][0]).toFixed(1)} ${pCL.y(AX2[0][1]).toFixed(1)} L ${pCL.x(AX2[1][0]).toFixed(1)} ${pCL.y(AX2[1][1]).toFixed(1)}`, stroke: GREEN, dash: "6 4" },
    ],
    dots: D(CLOUD, pCL),
    legend: [{ label: "direction P", stroke: RED, dash: "6 4" }, { label: "direction Q", stroke: GREEN, dash: "6 4" }],
    xlabel: "x1", ylabel: "x2",
  },

  tnx: {
    caption: "Figure 10: The 10-year US treasury note rate, 2012 to 2025, with a fitted long-run mean of 3.50% shown dashed.",
    viewBox: "0 0 420 240",
    paths: [hline(3.4985, pTNX, RED, "6 4")],
    series: [{ points: S(TNX, pTNX), stroke: BLUE, width: 1.5 }],
    xlabel: "Year", ylabel: "Rate (%)",
  },

  vaskappa: {
    caption: "Figure 11: Two simulated Vasicek paths. Both start at 6.2%, both revert to 3.5% (dashed), and both were driven by the same sequence of random shocks with the same sigma.",
    viewBox: "0 0 420 240",
    paths: [hline(3.5, pVAS, MUTED, "6 4")],
    series: [
      { points: S(V_SLOW, pVAS), stroke: BLUE, width: 1.7 },
      { points: S(V_FAST, pVAS), stroke: RED, width: 1.7 },
    ],
    legend: [{ label: "Path A", stroke: BLUE }, { label: "Path B", stroke: RED }],
    xlabel: "Years", ylabel: "Rate (%)",
  },

  vascir: {
    caption: "Figure 12: Two models simulated from the same low starting rate with identical shocks, reverting to 1.2%. Zero is marked.",
    viewBox: "0 0 420 240",
    paths: [hline(0, pLOW, RED, "5 4")],
    series: [
      { points: S(VAS_LOW, pLOW), stroke: BLUE, width: 1.7 },
      { points: S(CIR_LOW, pLOW), stroke: GREEN, width: 1.7 },
    ],
    legend: [{ label: "Model X", stroke: BLUE }, { label: "Model Y", stroke: GREEN }],
    xlabel: "Years", ylabel: "Rate (%)",
  },

  frontier: {
    caption: "Figure 13: Portfolios of two risky assets (curve), the risk-free asset F, and a line drawn from F tangent to the curve at T. MV is the leftmost point of the curve.",
    viewBox: "0 0 420 240",
    paths: [{ d: `M ${pFR.x(CML[0][0]).toFixed(1)} ${pFR.y(CML[0][1]).toFixed(1)} L ${pFR.x(CML[1][0]).toFixed(1)} ${pFR.y(CML[1][1]).toFixed(1)}`, stroke: BLUE }],
    series: [
      { points: S(FRONT, pFR), stroke: RED, width: 2.4 },
      { points: S(LOWER, pFR), stroke: MUTED, width: 1.8 },
    ],
    dots: D([[0, R0], MV, TAN, [0.2, 0.14], [0.15, 0.08]], pFR),
    labels: [
      { text: "F", x: pFR.x(0) + 7, y: pFR.y(R0) + 4 },
      { text: "MV", x: pFR.x(MV[0]) - 7, y: pFR.y(MV[1]) + 4, anchor: "end" },
      { text: "T", x: pFR.x(TAN[0]) + 7, y: pFR.y(TAN[1]) - 2 },
      { text: "R1", x: pFR.x(0.2) + 6, y: pFR.y(0.14) + 4 },
      { text: "R2", x: pFR.x(0.15) + 6, y: pFR.y(0.08) + 4 },
      { text: "upper branch", x: pFR.x(0.105), y: pFR.y(0.141), fill: RED, size: 10 },
      { text: "lower branch", x: pFR.x(0.175), y: pFR.y(0.072), fill: MUTED, size: 10 },
    ],
    xlabel: "Standard deviation", ylabel: "Expected return",
  },

  sml: {
    caption: "Figure 14: The security market line, with nine individual stocks plotted on it.",
    viewBox: "0 0 420 240",
    paths: [vline(1, pSML, MUTED, "3 3")],
    series: [{ points: S(SML, pSML), stroke: "var(--foreground)", width: 1.8 }],
    dots: D(SML_DOTS, pSML),
    labels: [{ text: "market portfolio", x: pSML.x(1) + 7, y: pSML.y(0.28), size: 10, fill: MUTED }],
    xlabel: "Beta", ylabel: "Risk premium",
  },

  capm: {
    caption: "Figure 15: Sixty monthly observations of a stock's excess return against the market's, with the least squares line drawn.",
    viewBox: "0 0 420 240",
    paths: [{ d: `M ${pREG.x(REG_FIT[0][0]).toFixed(1)} ${pREG.y(REG_FIT[0][1]).toFixed(1)} L ${pREG.x(REG_FIT[1][0]).toFixed(1)} ${pREG.y(REG_FIT[1][1]).toFixed(1)}`, stroke: RED },
             hline(0, pREG, "var(--border)", null), vline(0, pREG, "var(--border)", null)],
    dots: D(REG, pREG),
    xlabel: "Market excess return", ylabel: "Stock excess return",
  },

  cagr: {
    caption: "Figure 16: A stock's initial price grown for five years at two different estimated annual rates. The point marks the price the stock actually reached.",
    viewBox: "0 0 420 240",
    series: [
      { points: S(NAIVE, pCAGR), stroke: RED, width: 2.2 },
      { points: S(CAGRP, pCAGR), stroke: GREEN, width: 2.2 },
    ],
    dots: D([[5, 250.19]], pCAGR),
    labels: [{ text: "actual", x: pCAGR.x(5) - 6, y: pCAGR.y(250.19) + 14, anchor: "end", size: 10 }],
    legend: [{ label: "Rate 1", stroke: RED }, { label: "Rate 2", stroke: GREEN }],
    xlabel: "Years", ylabel: "Price ($)",
  },

  sampling: {
    caption: "Figure 17: The sampling distribution of an estimated annual rate of return, under the lognormal pricing model with sigma = 0.2 and five years of data. The point estimate is 0.28; the dashed lines are two standard errors either side.",
    viewBox: "0 0 420 240",
    paths: [vline(MU - 2 * SE, pSAMP, RED), vline(MU + 2 * SE, pSAMP, RED),
            vline(MU, pSAMP, "var(--foreground)", null)],
    series: [{ points: S(SAMP, pSAMP), stroke: BLUE, width: 2.2 }],
    xlabel: "Estimated annual return", ylabel: "Density",
  },

  twofront: {
    caption: "Figure 18: Two efficient frontiers for the same ten assets — one computed from the true means, one from the means estimated on five years of data.",
    viewBox: "0 0 420 240",
    series: [
      { points: S(TRUE_F, pTF), stroke: GREEN, width: 2.2 },
      { points: S(EST_F, pTF), stroke: RED, width: 2.2, dash: "6 4" },
    ],
    legend: [{ label: "from true mu", stroke: GREEN }, { label: "from estimated mu", stroke: RED, dash: "6 4" }],
    xlabel: "Standard deviation", ylabel: "Expected return",
  },
};

export const S1E_META = {
  title: "Section 1 · Paper E — figures",
  subtitle: "Final exam · Parts 12-16 · every question reads a plot",
  minutes: 45,
  pointsPer: 3,
  rules: [
    "22 questions, 3 points each. Exactly one correct response each.",
    "Covers Parts 12 through 16 — the material neither midterm covered.",
    "Every question prints a figure of the kind the notebooks produce, and asks what it shows or what follows from it.",
    "Some figures carry two questions, as on a real paper.",
    "No notes, books, calculator, laptop or phone.",
    "On the real paper this section is handed to you together with Section 2, and the 180 minutes covers both.",
  ],
};

export const S1E = [
/* ----------------------------------------------- Part 12: yield curves */
{ id: "e1", ref: "f19", topic: "Yield curve shapes", fig: "yc3",
  q: "Which curve in Figure 1 is the one usually described as **inverted**, and what is it normally taken to signal?",
  choices: [
    "Curve C, because it is flat, which indicates that the market expects no change at all in rates",
    "Curve A, because it rises with maturity, which indicates that investors expect rates to keep rising",
    "Curve B, because short rates sit above long rates, which is read as an expectation that rates will fall",
    "None of them — an inverted curve would have to take negative values somewhere along its length",
  ], answer: 2,
  why: "The typical shape is rising, because risks grow with maturity and investors demand better return for bearing them; Curve A is that normal case. Curve B starts high and falls, so short rates exceed long rates — the inverted case, read as the market pricing in lower rates ahead, usually because it expects a slowdown. \"Inverted\" refers to the slope relative to the usual one, not to the sign of the rates, which stay positive throughout." },

{ id: "e2", ref: "f19", topic: "Reading a real curve", fig: "yc2026",
  q: "The points in Figure 2 are unevenly spaced along the horizontal axis, bunched up near zero. Why?",
  choices: [
    "Because the shortest maturities are quoted far more frequently than the long ones, so many more of them end up observed and plotted",
    "Because the market quotes months as well as years, and the axis is in years, so 1, 2, 3 and 6 months all fall below 0.5",
    "Because the rates have been plotted against a logarithmic horizontal scale rather than a linear one",
    "Because the shortest maturities are the least reliable and have been deliberately compressed",
  ], answer: 1,
  why: "The quoted maturities run 1, 2, 3 and 6 months, then 1, 2, 3, 5, 7, 10, 20 and 30 years, and the axis measures time in years — so the four sub-year points all land between 0 and 0.5 while the long end spreads out over decades. That is why the code writes them as $1/12$, $2/12$ and so on. The axis is linear; plotting them at equal spacing instead would badly distort the shape of the curve." },

{ id: "e3", ref: "f19", topic: "The Nelson-Siegel factors", fig: "nsfac",
  q: "In Figure 3, which function is the **curvature** factor, and which coefficient multiplies it?",
  choices: [
    "Factor 1, multiplied by $\\beta_0$, since it is constant and therefore shifts the middle of the curve",
    "Factor 2, multiplied by $\\beta_1$, since it decays and so has most of its effect at medium maturities",
    "Factor 3, multiplied by $\\beta_2$, since it is zero at both ends and humped in the middle",
    "Factor 3, multiplied by $\\tau$, since $\\tau$ is what controls where the hump is located",
  ], answer: 2,
  why: "Curvature has to affect the middle of the curve while leaving both ends alone, and Factor 3 is the only one that starts at zero, rises to a hump and decays again. Factor 1 is flat at one — the level factor, $\\beta_0$. Factor 2 starts at one and decays, so it changes the short end relative to the long end: the slope factor, $\\beta_1$. $\\tau$ is a parameter too, but it stretches the shapes along the axis rather than weighting them." },

{ id: "e4", ref: "f19", topic: "Yield against forward", fig: "nsfit",
  q: "Over the region where the fitted yield curve is rising, the dashed forward rate function lies **above** it. Is this a coincidence of this particular fit?",
  choices: [
    "No — $y(T)$ is the average of $r(t)$ over $[0,T]$, and an average only rises where the thing averaged exceeds it",
    "No — the forward curve is the yield curve shifted up by the risk premium, which is positive",
    "Yes — it happens here because $\\beta_1$ came out negative; with a positive $\\beta_1$ the dashed curve would sit below",
    "Yes — the two curves are fitted separately, so their relative position depends on the data",
  ], answer: 0,
  why: "The two are tied together by $y(T)=\\frac1T\\int_0^T r(t)dt$: the yield is the running average of the forward rate. A running average can only be increasing where the current value exceeds the average so far, so a rising yield curve forces the forward curve above it. The two are not fitted separately either — the same four parameters produce both, which is why fitting one gives the other for free." },

{ id: "e5", ref: "f19", topic: "Rate sensitivity by maturity", fig: "prices",
  q: "Figure 5 shows every price falling after the parallel rise, but by very different amounts. Why does the thirty-year bond lose so much more than the one-year bond?",
  choices: [
    "Because long-dated bonds are far less liquid than short ones, so their prices react more to any news at all",
    "Because the exponent in $P=\\text{Par}\\times e^{-Ty(T)}$ is maturity times yield, so a change in $y$ is multiplied by $T$",
    "Because the thirty-year bond pays out far more coupons over its life, every one of which has to be rediscounted at the new rate",
    "Because the long end of the curve rose by more than one percentage point while the short end rose by less",
  ], answer: 1,
  why: "The whole curve shifted by the same amount — that is what \"parallel\" means, so the last choice is ruled out by the setup. The price depends on $e^{-Ty(T)}$, so the change in the yield enters multiplied by the maturity: at $T=1$ a one-point move barely registers, at $T=30$ it is thirty times as large in the exponent. These are zero-coupon bonds, so there are no coupons to rediscount, and the effect is mechanical rather than about liquidity." },

/* ------------------------------------------------------ Part 13: PCA */
{ id: "e6", ref: "f20", topic: "Reading a scree plot", fig: "scree",
  q: "Roughly what fraction of the variability do the first **three** components in Figure 6 account for together?",
  choices: [
    "About 68%, since the first component dominates and the rest add very little",
    "About 84%",
    "About 90%",
    "About 55%, since the entries have to be squared before they are added",
  ], answer: 2,
  why: "The entries are already proportions of variance and simply add: $0.68+0.16+0.05\\approx 0.90$. The first alone is about 68% and the first two about 84%, which is why the professor's note says to focus on the first three factors — the fourth onward contribute a percent or two each. No squaring is involved; these ratios come from the eigenvalues, which are variances already." },

{ id: "e7", ref: "f20", topic: "What a scree plot is for", fig: "scree",
  q: "What decision is Figure 6 drawn in order to inform?",
  choices: [
    "How many components $q$ to keep, by showing where the explained variance stops dropping appreciably",
    "Whether the variables ought to have been scaled to sample variance one before the decomposition was run",
    "Whether PCA was run on the yield curves or on their day-to-day changes",
    "Which of the eleven maturities contributes most heavily to the first component of the decomposition",
  ], answer: 0,
  why: "The plot shows each component's share in decreasing order, so the point where it flattens into scree is where further components stop buying anything — which is exactly the cutoff $q\\ll p$ decision. Note the ordering constraint this creates in practice: `n_components` must be chosen before fitting, so you compute generously and truncate after looking at this. Which maturities load on a component is read from `components_`, a different plot, and nothing here reveals the scaling choice or what was fed in." },

{ id: "e8", ref: "f20", topic: "Identifying a component", fig: "load1",
  q: "Figure 7 is near zero at the shortest maturity and roughly flat and positive from a few years out. Which component is this, and what is it conventionally called?",
  choices: [
    "The second component, conventionally called the twist",
    "The third component, conventionally called the butterfly",
    "It is not a component at all; it is the Nelson-Siegel level factor",
    "The first component, conventionally called the parallel shift",
  ], answer: 3,
  why: "All the weights share a sign and are nearly equal across the medium and long maturities, so applying this component moves that whole stretch of the curve up or down together — a parallel shift, which is the conventional name for the first component. A twist would need opposite signs at the two ends, and a butterfly opposite signs at the ends versus the middle. The Nelson-Siegel level factor is flat at exactly one and is imposed rather than learned from data." },

{ id: "e9", ref: "f20", topic: "Twist and butterfly", fig: "load23",
  q: "Which description matches the two components in Figure 8?",
  choices: [
    "Both of them pivot the curve, and they differ only in how quickly that pivot decays with maturity",
    "The solid one bends the curve while the dashed one shifts it, so between them they reproduce level and curvature",
    "Neither of them can change the shape of the curve at all, since both of them integrate to approximately zero across maturities",
    "The solid one pivots the curve (short end down, long end up); the dashed one bends it, moving the ends against the middle",
  ], answer: 3,
  why: "The solid component is negative at the short end and positive at the long end, so it pushes one end up while pulling the other down — a pivot, conventionally the twist. The dashed component is positive at both ends and negative in the middle, so it bends the curve without tilting it — the butterfly. Summing to roughly zero means they do not shift the overall level, which is precisely what leaves them free to change the shape." },

{ id: "e10", ref: "f20", topic: "The direction PCA chooses", fig: "cloud",
  q: "Which of the two directions drawn in Figure 9 would PCA choose as the first principal component, and on what criterion?",
  choices: [
    "P, because projecting the observations onto it gives them the largest sample variance",
    "Q, because it is orthogonal to the direction in which the data are most spread out",
    "P, because it passes closest to the largest number of individual observations",
    "Neither can be chosen without first scaling both variables to have variance one",
  ], answer: 0,
  why: "PCA picks the unit-length direction maximising the sample variance of the projections, and direction P runs along the long axis of the cloud, so projections onto it are spread out while projections onto Q bunch together. Q is the second component, orthogonal to the first but chosen afterwards. Scaling matters when variables are on different scales; it is not a precondition for the criterion, and here both axes already share a scale." },

/* ------------------------------------------- Part 14: interest rates */
{ id: "e11", ref: "f21", topic: "Speed of mean reversion", fig: "tnx",
  q: "The series in Figure 10 spends years at a time well away from its fitted long-run mean. Which fitted parameter does this most directly say something about, and what?",
  choices: [
    "$\\sigma^2$, which must be large, since only volatility can carry the series so far from the mean",
    "$\\bar r$, which must have been estimated badly, since a correct value would be crossed far more often",
    "$\\kappa$, which must be small, since the drift pulls the rate back only weakly",
    "$\\kappa$, which must be large, since the rate reaches the extremes of its range quickly",
  ], answer: 2,
  why: "$\\kappa$ is the speed of mean reversion and it scales the drift $\\kappa(\\bar r - r_t)$, so a small $\\kappa$ means a weak pull and long excursions — the fitted value here is about 0.19 on an annual time scale, which is slow. A large $\\kappa$ would pin the series near $\\bar r$. $\\bar r$ is a long-run level, not a median the path must keep crossing, and volatility alone would produce rapid wandering rather than years spent on one side." },

{ id: "e12", ref: "f21", topic: "Comparing two kappas", fig: "vaskappa",
  q: "Both paths in Figure 11 share a starting value, a long-run mean and a volatility, and were driven by the same shocks. What distinguishes Path B from Path A?",
  choices: [
    "Path B has the larger $\\kappa$, since it returns to the mean quickly and then stays near it",
    "Path B must have the smaller $\\sigma$, since it visibly fluctuates over a much narrower range than Path A",
    "Path B has the larger $\\bar r$, since it settles at a higher level than Path A does",
    "Path B was simulated with a finer time step, which is why it appears less smooth",
  ], answer: 0,
  why: "The setup fixes everything except $\\kappa$, so the difference has to be that parameter. Path B drops to 3.5% almost at once and then stays pinned there, which is a strong restoring drift — a large $\\kappa$. Path A drifts down slowly and wanders far away, which is a small one. Note what the narrow range of Path B is really telling you: it is not low volatility, since $\\sigma$ is identical; it is that a strong pull keeps undoing each shock." },

{ id: "e13", ref: "f21", topic: "Vasicek against CIR", fig: "vascir",
  q: "In Figure 12, Model X crosses below zero and Model Y does not. Which is which?",
  choices: [
    "X is CIR and Y is Vasicek; the extra drift term CIR carries is precisely what allows its path to cross below zero",
    "X is Vasicek and Y is CIR, whose $\\sigma\\sqrt{r_t}$ diffusion shrinks the shocks to nothing as the rate approaches zero",
    "X is Vasicek and Y is CIR, whose considerably stronger mean reversion pulls the rate back up before it can ever reach zero",
    "Both are Vasicek; the difference is that Y was simulated with a smaller $\\sigma$",
  ], answer: 1,
  why: "Vasicek's diffusion is a constant $\\sigma$, so the size of the random kick is the same however low the rate is and a large enough negative shock takes it straight through zero — the standing criticism of the model. CIR multiplies that diffusion by $\\sqrt{r_t}$, so near zero there is almost no noise left and only the upward drift remains. The drift terms are identical in the two models, so the difference cannot be stronger mean reversion, and the setup fixes the shocks." },

{ id: "e14", ref: "f21", topic: "What the figure does not settle", fig: "vascir",
  q: "A student concludes from Figure 12 that Model Y must be the better model for interest rates. What is the strongest objection?",
  choices: [
    "That Model Y's non-negativity holds only under a parameter condition, and the figure does not establish that it holds",
    "That negative rates have in fact occurred in Switzerland and Europe, so the property being admired is not obviously desirable",
    "That Model Y's transition density is non-central chi-square, so it has no closed-form MLEs",
    "That the figure shows one simulated path of each, so it illustrates a property of the models but is not evidence about data",
  ], answer: 3,
  why: "The figure is a simulation from the models, not a fit to anything, so it can illustrate what each model is capable of producing but says nothing about which describes real rates better. The other three are all true and all relevant — strict positivity does need $\\kappa\\bar r>\\sigma^2/2$, slightly negative rates have genuinely occurred, and CIR costs you the closed-form estimators — but they qualify the claim rather than addressing the basic error of reading evidence off a simulation." },

/* ------------------------------------------------------ Part 15: CAPM */
{ id: "e15", ref: "f22", topic: "The efficient frontier", fig: "frontier",
  q: "Why is only the upper branch of the curve in Figure 13 called the efficient frontier?",
  choices: [
    "Because every portfolio on the lower branch would require short selling, which this problem does not permit at all",
    "Because the whole lower branch lies below the line drawn from F, and nothing underneath that line is attainable at all",
    "Because for every point on the lower branch there is one directly above it with the same risk and a higher expected return",
    "Because the lower branch has higher standard deviation than any point on the upper branch",
  ], answer: 2,
  why: "The curve bends back on itself at MV, so every lower-branch portfolio is dominated: take the same standard deviation, read upward, and there is an upper-branch portfolio with strictly more expected return. No investor would choose the dominated one, which is what makes it inadmissible. The weights on both branches are between 0 and 1, and the two branches cover the same range of standard deviations — it is the expected return that differs." },

{ id: "e16", ref: "f22", topic: "The tangency portfolio", fig: "frontier",
  q: "Why is the line drawn from F chosen to be **tangent** to the curve, rather than meeting it somewhere else?",
  choices: [
    "Because the tangent is the steepest line from F that still touches the curve, and its slope is the Sharpe ratio",
    "Because any line crossing the curve twice would imply two distinct portfolios with identical risk and identical return",
    "Because the tangent point is where the curve's own slope equals the risk-free rate",
    "Because only at the point of tangency is the portfolio's covariance with the risk-free asset zero",
  ], answer: 0,
  why: "Mixing F with any portfolio on the curve traces the straight line joining them, so every such line is attainable. The slope of that line is $(E(R_P)-r_0)/SD(R_P)$, the Sharpe ratio, and a steeper line gives more expected return at every level of risk. The steepest line from F that still reaches the curve is the tangent, so T maximises the Sharpe ratio. The risk-free asset has zero covariance with everything, not only at T." },

{ id: "e17", ref: "f22", topic: "Reading the security market line", fig: "sml",
  q: "A tenth stock is found to have $\\beta = 1.3$. Where does CAPM predict it sits in Figure 14, and what does that $\\beta$ mean?",
  choices: [
    "Above the line and to the right of the dotted vertical, since an aggressive stock earns more than the model allows",
    "On the line and to the right of the dotted vertical; its fluctuations are larger than the market's",
    "On the line and to the left of the dotted vertical; its fluctuations are smaller than the market's",
    "On the dotted vertical itself, since CAPM requires the weighted average of all betas to equal one",
  ], answer: 1,
  why: "CAPM predicts every stock lies **on** the security market line, with its risk premium equal to $\\beta$ times the market's — so a stock sitting above the line is unexplained excess return, not a prediction. The dotted vertical marks $\\beta=1$, the market portfolio, and 1.3 is to its right: fluctuations larger than the market's, the \"aggressive\" region. It is the weighted average $\\sum_j w_j\\beta_j$ that equals one, not each individual $\\beta$." },

{ id: "e18", ref: "f22", topic: "Reading the CAPM regression", fig: "capm",
  q: "What do the slope of the fitted line in Figure 15, and the scatter of the points about it, respectively represent?",
  choices: [
    "The slope is the stock's $\\beta$; the scatter is the part CAPM does not model, since it specifies only the mean relationship",
    "The slope is the stock's Sharpe ratio; the scatter is the estimation error in that ratio",
    "The slope is the stock's $\\beta$, and the scatter about it is evidence that this estimate of $\\beta$ is biased",
    "The slope is the market's own risk premium, and the scatter is the stock's idiosyncratic volatility, which CAPM does predict",
  ], answer: 0,
  why: "Since $\\beta_j=\\operatorname{Cov}(R_M,R_j)/V(R_M)$ has the form of a least squares slope with the market on the horizontal axis, the slope of this regression estimates $\\beta$. The scatter is where CAPM's status as a **mean model** shows: it pins down the expected excess return given the market's and says nothing about how observations fall around that line — so the spread is unmodelled, not predicted, and not evidence of bias in the slope." },

{ id: "e19", ref: "f22", topic: "The minimum variance portfolio", fig: "frontier",
  q: "An investor says they will hold MV because it carries the least risk available. What should they be told?",
  choices: [
    "That MV is not actually attainable in practice, since locating it requires exact knowledge of the covariance matrix, which nobody has",
    "That MV is strictly dominated by every other point on the curve, so there is no situation in which it should be held",
    "That MV and T coincide whenever the two underlying assets are uncorrelated, so the choice between them does not matter here",
    "That MV has the lowest risk among the **risky** portfolios, but mixing F with T gives less risk at the same return, or more return at the same risk",
  ], answer: 3,
  why: "MV is genuinely the minimum-variance portfolio of risky assets, so the premise is not wrong — but the comparison set is too narrow. Once F is available, the line from F to T sits above the curve almost everywhere, so some mixture of F and T beats MV on both counts. The notes make the related point that choosing MV means accepting lower expected returns than other options. MV is on the curve and so not dominated by every point on it, and it does not coincide with T." },

/* ------------------------------------- Part 16: portfolio optimization */
{ id: "e20", ref: "f23", topic: "CAGR against the simple mean", fig: "cagr",
  q: "In Figure 16, Rate 1 ends above the price the stock actually reached and Rate 2 lands on it. Which is which, and why?",
  choices: [
    "Rate 1 is the CAGR and Rate 2 is the simple mean; the CAGR ends up double-counting the first year's growth",
    "Rate 1 is the simple mean of daily returns scaled by 252, which ignores compounding and so overstates the growth rate",
    "Rate 1 was computed over entirely the wrong horizon — 252 trading days rather than 1256 — and that alone is the whole discrepancy",
    "Rate 2 is the simple mean; it lands on the true value because averaging is unbiased for the growth rate",
  ], answer: 1,
  why: "Averaging daily returns and multiplying by 252 treats every period's return as earned on the original capital, when in reality each period's gain earns a return thereafter — so the rate needed to reach the observed final price is smaller than the naive average suggests. Here 0.2995 reaches 267.67 against an actual 250.19, while the CAGR of 0.2821 reproduces it exactly, since it is defined as the rate that does. The trading-day count is a minor separate refinement." },

{ id: "e21", ref: "f23", topic: "Uncertainty in an estimated return", fig: "sampling",
  q: "What is the practical implication of Figure 17 for mean/variance optimisation?",
  choices: [
    "That the estimate is unbiased, so the optimizer should come out right on average once it is applied across many assets",
    "That five years of data is plainly sufficient, since the distribution is tightly concentrated about 0.28",
    "That the distribution is visibly skewed, so the point estimate ought to be replaced by the median instead",
    "That a return anywhere from roughly 4% to 52% is consistent with the data, yet the optimizer treats 0.28 as exact",
  ], answer: 3,
  why: "A standard error of about 0.121 on an estimate of 0.28 puts two standard errors either side at roughly 0.04 and 0.52 — the estimate barely distinguishes a mediocre stock from a spectacular one. The optimizer receives the single number with no error bars attached and allocates against it as though it were known, which is the professor's point that this makes practical use of these approaches challenging. Unbiasedness does not rescue it, because the weights depend nonlinearly on $\\boldsymbol\\mu$." },

{ id: "e22", ref: "f23", topic: "Noise in, confidence out", fig: "twofront",
  q: "Figure 18 shows the estimated frontier sitting above the true one at every level of risk. What is the most important thing this illustrates?",
  choices: [
    "That five years of data will systematically bias every one of the estimated means upward, without exception",
    "That the optimizer will report an achievable return it cannot in fact deliver, and will do so with no indication of error",
    "That the true frontier should be used instead, since it is the one the assets actually offer",
    "That the estimated frontier is far too smooth, which shows that the covariance matrix is the thing needing shrinkage",
  ], answer: 1,
  why: "The optimizer receives one set of estimates and returns a frontier with complete confidence, and nothing in its output signals that the inputs carried standard errors of the size in the previous figure. Worse, maximising $\\mathbf{w}^T\\boldsymbol\\mu$ actively loads on whichever asset's mean is most overstated, so the error is sought out rather than averaged away. The true frontier is of course unavailable — that is the whole problem — and nothing here shows a systematic upward bias in estimation generally." },
];
