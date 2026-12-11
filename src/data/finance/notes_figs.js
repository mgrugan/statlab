/* 36-466/666 — the figures that belong on the Section 2 notes pages.
 *
 * Section 2 hands you a page or two from the post-lecture notes and asks
 * what you conclude FROM THE FIGURES ON IT. A prose description of a plot
 * is not the same exercise, so each notes page that carries a figure gets
 * the figure drawn here, reproducing what the original shows.
 *
 * Everything is projected into the viewBox at module load; the renderer
 * (components/NotesFigure.jsx) only draws primitives. Colour names there:
 * ink, mut, bd, blue, red, grn, amb.
 */

/* ------------------------------------------------------------------ tools */
const lin = (n, a, b) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));
const mapv = (v, lo, hi, a, b) => a + ((v - lo) / (hi - lo)) * (b - a);
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const P = (arr) => arr.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
function gauss(r) {
  let u = 0, v = 0;
  while (u === 0) u = r();
  while (v === 0) v = r();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

/* standardise an unnormalised shape g into a mean-0, variance-1 density */
function dens(g) {
  const h = 0.02, lo = -40;
  let m0 = 0, m1 = 0, m2 = 0;
  for (let i = 0; i <= 4000; i++) {
    const x = lo + i * h, p = g(x);
    m0 += p * h; m1 += p * x * h; m2 += p * x * x * h;
  }
  const mu = m1 / m0, sd = Math.sqrt(m2 / m0 - mu * mu);
  return (y) => (g(mu + sd * y) * sd) / m0;
}

/* inverse standard normal CDF (Acklam's rational approximation) */
function qnorm(p) {
  const a = [-3.969683028665376e1, 2.209460984245205e2, -2.759285104469687e2,
    1.383577518672690e2, -3.066479806614716e1, 2.506628277459239];
  const b = [-5.447609879822406e1, 1.615858368580409e2, -1.556989798598866e2,
    6.680131188771972e1, -1.328068155288572e1];
  const c = [-7.784894002430293e-3, -3.223964580411365e-1, -2.400758277161838,
    -2.549732539343734, 4.374664141464968, 2.938163982698783];
  const d = [7.784695709041462e-3, 3.224671290700398e-1, 2.445134137142996,
    3.754408661907416];
  const pl = 0.02425;
  let q, r;
  if (p < pl) {
    q = Math.sqrt(-2 * Math.log(p));
    return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
           ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }
  if (p > 1 - pl) return -qnorm(1 - p);
  q = p - 0.5; r = q * q;
  return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q /
         (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
}

/* a plain framed panel: axes plus an optional title */
function frame(x, y, w, h, title) {
  const el = [
    { t: "line", x1: x, y1: y + h, x2: x + w, y2: y + h, c: "bd", sw: 1.4 },
    { t: "line", x1: x, y1: y, x2: x, y2: y + h, c: "bd", sw: 1.4 },
  ];
  if (title) el.push({ t: "text", x: x + w / 2, y: y - 7, s: title, size: 12, fw: 600, c: "ink", anchor: "middle" });
  return el;
}

/* ================================================= 1. four fitted densities */
const fDensity4 = (() => {
  const normal = dens((x) => Math.exp(-(x * x) / 2));
  const ged = dens((x) => Math.exp(-Math.pow(Math.abs(x), 1.25)));
  const tD = (nu) => dens((x) => Math.pow(1 + (x * x) / nu, -(nu + 1) / 2));
  const skewT = dens((x) => {
    const s = x < 0 ? 1.22 : 0.86;
    return Math.pow(1 + (x / s) ** 2 / 4.5, -(4.5 + 1) / 2);
  });
  /* the data: standardised t(4) with a little sampling raggedness */
  const base = tD(4);
  const emp = (x) =>
    base(x) * Math.exp(0.13 * Math.sin(3.1 * x) * clamp(Math.abs(x) / 2, 0, 1));

  const panels = [
    ["Normal", normal, 30, 36],
    ["GED", ged, 350, 36],
    ["Nonstandard t", tD(4.5), 30, 248],
    ["Skewed t", skewT, 350, 248],
  ];
  const W = 248, H = 136, XLO = -5.5, XHI = 5.5, YLO = -6, YHI = -0.2;
  const el = [];
  const curve = (f, x0, y0) =>
    P(lin(170, XLO, XHI).map((x) => [
      mapv(x, XLO, XHI, x0, x0 + W),
      mapv(clamp(Math.log10(Math.max(f(x), 1e-12)), YLO, YHI), YHI, YLO, y0, y0 + H),
    ]));

  for (const [title, f, x0, y0] of panels) {
    el.push(...frame(x0, y0, W, H, title));
    for (const g of [-5, -3, -1])
      el.push({ t: "line", x1: x0, y1: mapv(g, YHI, YLO, y0, y0 + H), x2: x0 + W,
                y2: mapv(g, YHI, YLO, y0, y0 + H), c: "bd", sw: 0.7, dash: "3 4" });
    el.push({ t: "poly", pts: curve(emp, x0, y0), c: "red", sw: 1.9 });
    el.push({ t: "poly", pts: curve(f, x0, y0), c: "blue", sw: 1.9 });
    for (const xt of [-4, 0, 4])
      el.push({ t: "text", x: mapv(xt, XLO, XHI, x0, x0 + W), y: y0 + H + 14,
                s: String(xt), size: 10, anchor: "middle" });
    for (const g of [-5, -3, -1])
      el.push({ t: "text", x: x0 - 5, y: mapv(g, YHI, YLO, y0, y0 + H) + 3.5,
                s: `10${g === -5 ? "⁻⁵" : g === -3 ? "⁻³" : "⁻¹"}`, size: 9, anchor: "end" });
  }
  /* the normal panel's tail gap is the whole point — mark it */

  el.push({ t: "line", x1: 150, y1: 414, x2: 178, y2: 414, c: "red", sw: 2.4 });
  el.push({ t: "text", x: 184, y: 418, s: "empirical density of the data", size: 11, c: "ink" });
  el.push({ t: "line", x1: 368, y1: 414, x2: 396, y2: 414, c: "blue", sw: 2.4 });
  el.push({ t: "text", x: 402, y: 418, s: "fitted model", size: 11, c: "ink" });
  el.push({ t: "text", x: 320, y: 433, s: "only in the Normal panel does the blue curve fall away from the red — and it does so in BOTH tails", size: 11, fw: 700, c: "blue", anchor: "middle" });
  el.push({ t: "text", x: 320, y: 13, s: "density on a log scale, against standardised return", size: 11, c: "mut", anchor: "middle" });
  return { vb: "0 0 640 442", max: 580, el,
    alt: "Four panels of fitted density against empirical density on a log scale" };
})();

/* =================================================== 2. the Poisson process */
const fPoissonLine = (() => {
  const el = [];
  const X0 = 46, X1 = 596, Y = 74, n = 28;
  el.push({ t: "line", x1: X0, y1: Y, x2: X1, y2: Y, c: "ink", sw: 1.8 });
  for (let i = 0; i <= n; i++) {
    const x = X0 + ((X1 - X0) * i) / n;
    const big = i === 0 || i === n;
    el.push({ t: "line", x1: x, y1: Y - (big ? 10 : 5), x2: x, y2: Y + (big ? 10 : 5),
              c: big ? "ink" : "bd", sw: big ? 1.8 : 1.1 });
  }
  el.push({ t: "text", x: X0, y: Y + 26, s: "0", size: 12, fw: 600, c: "ink", anchor: "middle" });
  el.push({ t: "text", x: X1, y: Y + 26, s: "1", size: 12, fw: 600, c: "ink", anchor: "middle" });
  el.push({ t: "text", x: (X0 + X1) / 2, y: Y + 44, s: "n subintervals, each of length 1/n", size: 11.5, c: "mut", anchor: "middle" });
  el.push({ t: "text", x: (X0 + X1) / 2, y: Y + 60, s: "an event in a subinterval with probability λ/n, independently", size: 11.5, c: "mut", anchor: "middle" });
  /* events landing in a few of the subintervals */
  for (const k of [2, 6, 7, 14, 20, 25]) {
    const x = X0 + ((X1 - X0) * (k + 0.5)) / n;
    el.push({ t: "line", x1: x, y1: Y, x2: x, y2: Y - 26, c: "blue", sw: 2 });
    el.push({ t: "dot", x, y: Y - 29, r: 3.4, fill: "blue" });
  }
  el.push({ t: "text", x: X0, y: 24, s: "events", size: 11.5, fw: 600, c: "blue" });
  el.push({ t: "text", x: (X0 + X1) / 2, y: 150, s: "n → ∞ : binomial(n, λ/n) → Poisson(λ), and extending the line to ∞ gives the Poisson process", size: 11.5, fw: 600, c: "ink", anchor: "middle" });
  return { vb: "0 0 640 166", max: 580, el, alt: "The unit interval cut into n subintervals with events in a few of them" };
})();

/* ===================================================== 3. the call payoff */
const fPayoff = (() => {
  const X0 = 58, Y0 = 26, W = 440, H = 200;
  const XLO = 0, XHI = 200, YLO = -28, YHI = 92;
  const px = (v) => mapv(v, XLO, XHI, X0, X0 + W);
  const py = (v) => mapv(v, YHI, YLO, Y0, Y0 + H);
  const K = 100, prem = 18;
  const el = [
    { t: "line", x1: X0, y1: Y0, x2: X0, y2: Y0 + H, c: "bd", sw: 1.4 },
    { t: "line", x1: X0, y1: py(0), x2: X0 + W, y2: py(0), c: "bd", sw: 1.4 },
    /* payoff */
    { t: "poly", pts: P([[px(0), py(0)], [px(K), py(0)], [px(XHI), py(XHI - K)]]), c: "blue", sw: 2.6 },
    /* profit = payoff − premium */
    { t: "poly", pts: P([[px(0), py(-prem)], [px(K), py(-prem)], [px(XHI), py(XHI - K - prem)]]),
      c: "amb", sw: 2.2, dash: "7 5" },
    /* strike and break-even */
    { t: "line", x1: px(K), y1: py(0), x2: px(K), y2: Y0 + H, c: "bd", sw: 1, dash: "3 4" },
    { t: "line", x1: px(K + prem), y1: py(0), x2: px(K + prem), y2: py(-prem), c: "bd", sw: 1, dash: "3 4" },
    { t: "dot", x: px(K + prem), y: py(0), r: 3.6, fill: "amb" },
    { t: "text", x: px(K), y: Y0 + H + 16, s: "K", size: 12.5, fw: 700, c: "ink", anchor: "middle" },
    { t: "text", x: px(K + prem) + 4, y: Y0 + H + 16, s: "K + premium", size: 10.5, c: "mut" },
    { t: "text", x: X0 + W, y: Y0 + H + 34, s: "price at expiration  Pᴛ", size: 11.5, c: "ink", anchor: "end" },
    { t: "text", x: X0 - 8, y: py(0) + 4, s: "0", size: 11, anchor: "end" },
    { t: "text", x: X0 - 8, y: py(-prem) + 4, s: "−premium", size: 10, anchor: "end" },
    { t: "line", x1: X0 - 2, y1: py(-prem), x2: X0 + 2, y2: py(-prem), c: "bd", sw: 1.4 },
    { t: "text", x: px(168), y: py(74), s: "payoff  (Pᴛ − K)⁺", size: 12, fw: 700, c: "blue", anchor: "end" },
    { t: "text", x: px(196), y: py(44), s: "profit", size: 12, fw: 700, c: "amb", anchor: "end" },
    { t: "text", x: px(28), y: py(16), s: "never below zero —", size: 11, fw: 600, c: "blue" },
    { t: "text", x: px(28), y: py(7), s: "you can always walk away", size: 11, fw: 600, c: "blue" },
  ];
  return { vb: "0 0 560 290", max: 500, el, alt: "Call option payoff and profit against the price at expiration" };
})();

/* ============================================= 4. two normal probability plots */
const fQQ2 = (() => {
  const n = 44, r = rng(20251211);
  const z = lin(n, 0, 1).map((_, i) => qnorm((i + 0.5) / n));
  const W = 232, H = 196, LO = -3.4, HI = 3.4;
  const el = [];
  const panel = (x0, y0, title, f, note) => {
    const px = (v) => mapv(v, LO, HI, x0, x0 + W);
    const py = (v) => mapv(v, HI, LO, y0, y0 + H);
    el.push(...frame(x0, y0, W, H, title));
    el.push({ t: "line", x1: px(LO), y1: py(LO), x2: px(HI), y2: py(HI), c: "red", sw: 1.6, dash: "6 4" });
    for (let i = 0; i < n; i++)
      el.push({ t: "dot", x: px(z[i]), y: py(f(z[i], i)), r: 2.6, fill: "blue" });
    for (const v of [-2, 0, 2]) {
      el.push({ t: "text", x: px(v), y: y0 + H + 14, s: String(v), size: 10, anchor: "middle" });
      el.push({ t: "text", x: x0 - 5, y: py(v) + 3.5, s: String(v), size: 10, anchor: "end" });
    }
    el.push({ t: "text", x: x0 + W / 2, y: y0 + H + 30, s: "theoretical normal quantile", size: 10.5, c: "mut", anchor: "middle" });
    el.push({ t: "text", x: x0 + W / 2, y: y0 - 24, s: note, size: 10.5, c: "mut", anchor: "middle" });
  };
  panel(44, 76, "normal sample", (v) => v + 0.09 * gauss(r), "points hug the line");
  panel(344, 76, "heavy-tailed sample",
    (v) => Math.sinh(0.70 * v) / 0.8 + 0.06 * gauss(r), "ends bend away from it");
  el.push({ t: "text", x: 25, y: 174, s: "sample quantile", size: 10.5, c: "mut", anchor: "middle", rot: -90 });
  el.push({ t: "text", x: 398, y: 268, s: "below the line", size: 10, fw: 700, c: "blue" });
  el.push({ t: "text", x: 526, y: 96, s: "above the line", size: 10, fw: 700, c: "blue", anchor: "end" });
  el.push({ t: "text", x: 320, y: 318, s: "both ends off the line in opposite directions = heavy tails", size: 11.5, fw: 600, c: "ink", anchor: "middle" });
  return { vb: "0 0 640 330", max: 580, el, alt: "Two normal probability plots, one straight and one with both tails bending away" };
})();

/* ================================================ 5. sharp vs flat likelihood */
const fLoglik = (() => {
  const X0 = 58, Y0 = 30, W = 430, H = 190;
  const XLO = 0, XHI = 1, YLO = -26, YHI = 1.5;
  const px = (v) => mapv(v, XLO, XHI, X0, X0 + W);
  const py = (v) => mapv(v, YHI, YLO, Y0, Y0 + H);
  const el = [
    { t: "line", x1: X0, y1: Y0, x2: X0, y2: Y0 + H, c: "bd", sw: 1.4 },
    { t: "line", x1: X0, y1: Y0 + H, x2: X0 + W, y2: Y0 + H, c: "bd", sw: 1.4 },
    { t: "line", x1: px(0.5), y1: Y0, x2: px(0.5), y2: Y0 + H, c: "bd", sw: 1.2, dash: "4 4" },
  ];
  const curve = (a, c, sw) => ({
    t: "poly",
    pts: P(lin(140, XLO, XHI).map((x) => [px(x), py(clamp(-a * (x - 0.5) ** 2, YLO, 0))])),
    c, sw,
  });
  el.push(curve(22, "mut", 2.4));
  el.push(curve(104, "blue", 2.6));
  el.push({ t: "dot", x: px(0.5), y: py(0), r: 4.2, fill: "ink" });
  el.push({ t: "text", x: px(0.5), y: Y0 + H + 17, s: "the MLE — the same for both", size: 11, fw: 600, c: "ink", anchor: "middle" });
  el.push({ t: "text", x: X0 + W, y: Y0 + H + 17, s: "θ", size: 12.5, fw: 600, c: "ink", anchor: "end" });
  el.push({ t: "text", x: 22, y: Y0 + H / 2, s: "log likelihood  ℓ(θ)", size: 11, c: "mut", anchor: "middle", rot: -90 });
  /* legend under the axis, so no label sits on a curve */
  el.push({ t: "line", x1: 72, y1: 252, x2: 100, y2: 252, c: "blue", sw: 2.6 });
  el.push({ t: "text", x: 106, y: 256, s: "sharply peaked — much information, small SE", size: 11, c: "ink" });
  el.push({ t: "line", x1: 72, y1: 272, x2: 100, y2: 272, c: "mut", sw: 2.4 });
  el.push({ t: "text", x: 106, y: 276, s: "broad and flat — little information, large SE", size: 11, c: "ink" });
  el.push({ t: "text", x: 280, y: 298, s: "same maximum, different curvature — and curvature is the Fisher information", size: 11.5, fw: 600, c: "ink", anchor: "middle" });
  return { vb: "0 0 560 310", max: 520, el, alt: "Two log likelihood curves with the same maximum, one sharp and one flat" };
})();

/* ===================================================== 6. the Pareto density */
const fPareto = (() => {
  const X0 = 58, Y0 = 26, W = 430, H = 180;
  const XLO = 0, XHI = 6, YLO = 0, YHI = 2.6;
  const px = (v) => mapv(v, XLO, XHI, X0, X0 + W);
  const py = (v) => mapv(v, YHI, YLO, Y0, Y0 + H);
  const c = 1, a = 2.1;
  const tail = lin(150, c, XHI).map((x) => [px(x), py((a / c) * Math.pow(c / x, a + 1))]);
  const el = [
    { t: "line", x1: X0, y1: Y0, x2: X0, y2: Y0 + H, c: "bd", sw: 1.4 },
    { t: "line", x1: X0, y1: py(0), x2: X0 + W, y2: py(0), c: "bd", sw: 1.4 },
    /* the density is exactly zero to the left of c */
    { t: "poly", pts: P([[px(0), py(0)], [px(c), py(0)]]), c: "blue", sw: 2.6 },
    { t: "poly", pts: P([[px(c), py(0)], [px(c), py(a / c)]]), c: "blue", sw: 2.6 },
    { t: "poly", pts: P(tail), c: "blue", sw: 2.6 },
    { t: "path", d: `M ${px(c)} ${py(0)} ${tail.map(([x, y]) => `L ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ")} L ${px(XHI)} ${py(0)} Z`,
      fill: "blue", op: 0.1 },
    { t: "line", x1: px(c), y1: py(0), x2: px(c), y2: py(0) + 7, c: "ink", sw: 1.6 },
    { t: "text", x: px(c), y: py(0) + 22, s: "c", size: 13, fw: 700, c: "ink", anchor: "middle" },
    { t: "text", x: px(0.86), y: py(0) + 22, s: "support starts at c", size: 10.5, c: "mut", anchor: "end" },
    { t: "text", x: px(0.08), y: py(1.9), s: "density = 0", size: 11, fw: 600, c: "mut" },
    { t: "text", x: px(0.08), y: py(1.6), s: "for x < c", size: 11, fw: 600, c: "mut" },
    { t: "text", x: px(3.1), y: py(0.72), s: "long, slowly decaying right tail", size: 11, fw: 600, c: "blue" },
    { t: "text", x: X0 + W, y: py(0) + 22, s: "x", size: 12, fw: 600, c: "ink", anchor: "end" },
    { t: "text", x: 320, y: 246, s: "take c = 1 and multiplying a price by this variable can only increase it", size: 11.5, fw: 600, c: "ink", anchor: "middle" },
  ];
  return { vb: "0 0 560 258", max: 500, el, alt: "A Pareto density: zero below c, a jump at c, then a decaying tail" };
})();

/* ============================================== 7. volatility clustering */
const fClustering = (() => {
  const X0 = 52, Y0 = 26, W = 548, H = 180;
  const n = 560, r = rng(466666);
  const py = (v) => mapv(v, 0.085, -0.085, Y0, Y0 + H);
  /* a slow-moving volatility with one violent episode in early 2020 */
  const bump = (t, c, w, h) => h * Math.exp(-(((t - c) / w) ** 2));
  const path = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const sig = 0.0045 + bump(t, 0.50, 0.022, 0.030) + bump(t, 0.12, 0.030, 0.006)
      + bump(t, 0.74, 0.028, 0.008) + bump(t, 0.90, 0.030, 0.007);
    path.push([X0 + (W * i) / (n - 1), py(clamp(sig * gauss(r), -0.085, 0.085))]);
  }
  const el = [
    { t: "line", x1: X0, y1: Y0, x2: X0, y2: Y0 + H, c: "bd", sw: 1.4 },
    { t: "line", x1: X0, y1: py(0), x2: X0 + W, y2: py(0), c: "bd", sw: 1.2 },
  ];
  for (const v of [0.05, -0.05]) {
    el.push({ t: "line", x1: X0, y1: py(v), x2: X0 + W, y2: py(v), c: "bd", sw: 0.8, dash: "3 4" });
    el.push({ t: "text", x: X0 - 6, y: py(v) + 3.5, s: `${v > 0 ? "+" : "−"}5%`, size: 10, anchor: "end" });
  }
  el.push({ t: "text", x: X0 - 6, y: py(0) + 3.5, s: "0", size: 10, anchor: "end" });
  el.push({ t: "poly", pts: P(path), c: "blue", sw: 0.8 });
  for (const [y, lab] of [[0.03, "2015"], [0.5, "2020"], [0.97, "2025"]]) {
    const x = X0 + W * y;
    el.push({ t: "line", x1: x, y1: Y0 + H, x2: x, y2: Y0 + H + 5, c: "bd", sw: 1.2 });
    el.push({ t: "text", x, y: Y0 + H + 18, s: lab, size: 10.5, anchor: "middle" });
  }
  el.push({ t: "text", x: X0 + W * 0.5, y: Y0 - 8, s: "a cluster of ±5% days", size: 11, fw: 700, c: "red", anchor: "middle" });
  el.push({ t: "text", x: X0 + W * 0.26, y: Y0 + 22, s: "calm", size: 11, fw: 600, c: "mut", anchor: "middle" });
  el.push({ t: "text", x: X0 + W * 0.26, y: Y0 + 34, s: "stretch", size: 11, fw: 600, c: "mut", anchor: "middle" });
  el.push({ t: "text", x: X0, y: 248, s: "big days arrive next to other big days — so the magnitude is predictable even though the sign is not", size: 11.5, fw: 600, c: "ink" });
  return { vb: "0 0 640 258", max: 600, el, alt: "Daily log returns showing long calm stretches broken by clusters of large moves" };
})();

/* ================================================ 8. the VIX and the index */
const fVix = (() => {
  const X0 = 56, W = 544, H = 112;
  const TOP = 30, BOT = 186;
  const n = 420;
  /* an index path with two sharp falls and one long steady rally */
  const level = (t) => {
    let v = 100 + 46 * t;                                  /* the drift */
    v -= 34 * Math.exp(-(((t - 0.30) / 0.030) ** 2));      /* sharp fall 1 */
    v -= 26 * Math.exp(-(((t - 0.68) / 0.026) ** 2));      /* sharp fall 2 */
    return v;
  };
  const r = rng(77777);
  const noise = lin(n, 0, 1).map(() => gauss(r));
  const idx = [], vix = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    idx.push(level(t) + 1.4 * noise[i]);
    /* the VIX: a calm floor, a modest fall as the market grinds up,
       and a violent spike at each market fall — bigger than any decline */
    const v = 15 - 3.2 * t
      + 40 * Math.exp(-(((t - 0.305) / 0.034) ** 2))
      + 30 * Math.exp(-(((t - 0.685) / 0.030) ** 2))
      + 0.9 * noise[(i + 97) % n];
    vix.push(v);
  }
  const pxs = (i) => X0 + (W * i) / (n - 1);
  const pyT = (v) => mapv(v, 165, 55, TOP, TOP + H);
  const pyB = (v) => mapv(v, 62, 6, BOT, BOT + H);
  const el = [
    ...frame(X0, TOP, W, H, null),
    ...frame(X0, BOT, W, H, null),
    { t: "poly", pts: P(idx.map((v, i) => [pxs(i), pyT(v)])), c: "blue", sw: 1.5 },
    { t: "poly", pts: P(vix.map((v, i) => [pxs(i), pyB(v)])), c: "red", sw: 1.5 },
    { t: "text", x: X0 + 6, y: TOP + 15, s: "S&P 500", size: 12, fw: 700, c: "blue" },
    { t: "text", x: X0 + 6, y: BOT + 15, s: "VIX", size: 12, fw: 700, c: "red" },
  ];
  /* line up each event in the two panels */
  for (const [t, lab] of [[0.305, "sharp fall → huge spike"], [0.685, "sharp fall → huge spike"]]) {
    const x = X0 + W * t;
    el.push({ t: "line", x1: x, y1: TOP, x2: x, y2: BOT + H, c: "bd", sw: 1, dash: "3 4" });
    el.push({ t: "text", x: x + 6, y: BOT + 20, s: lab, size: 10, fw: 600, c: "ink" });
  }
  const xr = X0 + W * 0.88;
  el.push({ t: "line", x1: xr, y1: TOP, x2: xr, y2: BOT + H, c: "bd", sw: 1, dash: "3 4" });
  el.push({ t: "text", x: xr - 6, y: TOP + H - 10, s: "steady rally…", size: 10, fw: 600, c: "ink", anchor: "end" });
  el.push({ t: "text", x: xr - 6, y: BOT + H - 40, s: "…only a mild decline", size: 10, fw: 600, c: "ink", anchor: "end" });
  for (const [t, lab] of [[0.02, "2015"], [0.5, "2020"], [0.98, "2025"]])
    el.push({ t: "text", x: X0 + W * t, y: BOT + H + 16, s: lab, size: 10.5, anchor: "middle" });
  el.push({ t: "text", x: X0, y: 20, s: "same period, same x-axis — read the two panels together", size: 11, c: "mut" });
  el.push({ t: "text", x: X0, y: 338, s: "negatively related, and asymmetrically so: that asymmetry is the leverage effect", size: 11.5, fw: 600, c: "ink" });
  return { vb: "0 0 640 348", max: 600, el, alt: "The S&P 500 above the VIX, showing large VIX spikes at market falls and only mild declines during rallies" };
})();

export const NOTES_FIGS = {
  density4: fDensity4,
  poissonLine: fPoissonLine,
  payoff: fPayoff,
  qq2: fQQ2,
  loglik: fLoglik,
  pareto: fPareto,
  clustering: fClustering,
  vix: fVix,
};
