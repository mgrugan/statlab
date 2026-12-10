/* f20 — Part 13: PCA on Yield Curves (full lecture) */

import { PALETTE as P, linspace, normals, rng, clamp01, easeOut } from "@/lib/anim";
import { compile, title, jargon, points, formula, derive, plot, code, recap } from "@/lib/scenes";

const D = (() => {
  const nrm = normals(404), u = rng(99);

  /* a correlated 2-D cloud, the toy example from the notes */
  const cloud = [];
  for (let i = 0; i < 110; i++) {
    const a = nrm() * 1.0, b = nrm() * 0.22;
    cloud.push([a * 0.92 - b * 0.39, a * 0.39 + b * 0.92]);
  }
  const mx = cloud.reduce((s, p) => s + p[0], 0) / cloud.length;
  const my = cloud.reduce((s, p) => s + p[1], 0) / cloud.length;
  /* the principal axes of that cloud, drawn through the sample mean */
  const u1 = [0.92, 0.39], u2 = [-0.39, 0.92];
  const ray = (v, L) => [[mx - v[0] * L, my - v[1] * L], [mx + v[0] * L, my + v[1] * L]];

  /* projections of each point onto u1, shown collapsing onto the axis */
  const proj = cloud.map(([x, y]) => {
    const s = (x - mx) * u1[0] + (y - my) * u1[1];
    return [mx + u1[0] * s, my + u1[1] * s];
  });

  /* a family of yield curves sharing one shape */
  const MAT = [1 / 12, 1 / 4, 1 / 2, 1, 2, 3, 5, 7, 10, 20, 30];
  const curves = [];
  for (let c = 0; c < 10; c++) {
    const lvl = 0.9 + 0.55 * u(), slp = 1.6 + 0.5 * u();
    curves.push(MAT.map((t) => [t, lvl + slp * (1 - Math.exp(-t / 2.6)) + 0.04 * nrm()]));
  }

  /* the published scree values from the notes */
  const evr = [0.6787, 0.1635, 0.0545, 0.0416, 0.0208, 0.0164, 0.011, 0.0047, 0.0036, 0.0028];
  const scree = evr.map((v, i) => [i + 1, v]);
  const cum = evr.map((_, i) => [i + 1, evr.slice(0, i + 1).reduce((a, b) => a + b, 0)]);

  /* the published first loading, and plausible 2nd/3rd shapes */
  const L1 = [-0.021, 0.048, 0.096, 0.12, 0.252, 0.327, 0.4, 0.429, 0.414, 0.389, 0.37];
  const L2 = [-0.52, -0.46, -0.39, -0.3, -0.12, 0.02, 0.17, 0.25, 0.3, 0.33, 0.33];
  const L3 = [0.44, 0.33, 0.18, 0.02, -0.26, -0.36, -0.3, -0.16, 0.04, 0.3, 0.42];
  const load1 = MAT.map((t, i) => [t, L1[i]]);
  const load2 = MAT.map((t, i) => [t, L2[i]]);
  const load3 = MAT.map((t, i) => [t, L3[i]]);

  /* the failure case: a narrow spike whose POSITION moves between curves */
  const spike = (c) => linspace(0, 10, 120).map((x) => [x, Math.exp(-((x - c) ** 2) / 0.09)]);
  const spikes = [2.0, 4.2, 6.5, 8.1].map(spike);

  return { cloud, mx, my, ray, u1, u2, proj, curves, scree, cum, evr, load1, load2, load3, spikes, MAT };
})();

export default compile({
  id: "f20",
  title: "PCA on Yield Curves",
  blurb: "Principal components from the ground up: why Nelson-Siegel is already a three-factor model, what direction maximises projected variance, why that direction is an eigenvector, what 'variance explained' means mathematically, and what parallel shift, twist and butterfly actually are.",
  takeaway: "PCA asks the data which shapes matter instead of assuming them. It finds linear structure only — and in yield curve changes, three learned shapes capture about 90% of everything that happens.",
  data: D,
  scenes: [

    /* ================================================ 1. the setup */
    title({ n: 1, title: "Nelson-Siegel, re-read as factors", tone: "slate", chapter: "Motivation",
      sub: "Three shapes with names, and a question they raise.",
      say: "Chapter one. We start by re-reading the model from the last Part, because it already contains the idea this Part generalises.", dur: 11 }),

    points({ dur: 36, heading: "The model builds a curve from three factors", tone: "slate", chapter: "Motivation",
      items: [
        "The **level factor** has coefficient $\\beta_0$ and represents the **baseline yield across all maturities**.",
        "The **slope factor** has coefficient $\\beta_1$ and quantifies the **difference between short-term and long-term rates**.",
        "The **curvature factor** has coefficient $\\beta_2$ and models **shifts in the medium-term rates**.",
        "The weights **vary over time**, but the model **posits that these three factors account for most of the variability** in yield curves.",
      ],
      say: "Recall the Nelson Siegel model. This model builds a yield curve as a linear combination of three factors, and they are even given names. The level factor has coefficient beta nought and represents the baseline yield across all maturities — it lifts the whole curve. The slope factor has coefficient beta one and quantifies the difference between short term and long term rates. And the curvature factor has coefficient beta two and models shifts in the medium term rates. The weights placed on these factors will vary over time, from one day's curve to the next. But the Nelson Siegel model posits that these three factors account for most of the variability in yield curves. Hold on to that word posits. It is an assumption, imposed by whoever wrote the model down." }),

    plot({ dur: 32, chapter: "Motivation",
      caption: "**Yield curves share a common shape.** Ten different days from the same year — they differ in level and in slope, not in kind.",
      note: "ten sampled yield curves, rate (%) against maturity",
      say: "And here is the empirical fact that makes the whole Part work. These are ten yield curves from different days of the same year. Look at how similar they are. Every one rises steeply over the first two or three years then flattens. They differ from each other mainly in two ways: how high the whole thing sits, and how steeply it rises. They do not differ in kind. As the notes put it: yield curves typically share a common shape, and it does not seem that eleven numbers are needed to describe changes in the yield curve from day to day. That is an invitation to dimension reduction, and the simplicity of these shapes suggests PCA is worth trying.",
      draw({ ctx, W, H, t, dur, data, axes }) {
        const a = axes(ctx, { x: [0, 30], y: [0.6, 3.4], W, H, pad: { l: 56, r: 26, t: 52, b: 46 } });
        a.grid(5, 4).frame();
        a.ticks({ xs: [0, 5, 10, 15, 20, 25, 30], ys: [1, 1.5, 2, 2.5, 3], yfmt: (v) => v.toFixed(1) });
        const k = clamp01((t - 1) / (dur * 0.6));
        const show = Math.max(1, Math.round(data.curves.length * easeOut(k)));
        data.curves.slice(0, show).forEach((c, i) => {
          a.line(c, { color: i % 2 ? P.blue : P.emerald, width: 1.6, alpha: 0.75 });
        });
        a.note("maturity (years)", (a.L + a.R) / 2, a.B + 30, { align: "center" });
      },
    }),

    points({ dur: 32, heading: "Two ways to read what the model does", tone: "blue", chapter: "Motivation",
      items: [
        "**Smoothing.** The original, noisy data is used to fit a **simpler form**, separating the important **signal or trend** from the unimportant **scatter**.",
        "**Compression.** Instead of storing each curve as about **ten** values, we capture most of the variability by tracking **three numbers**.",
        "Compression also **aids communication**: one can, and people do, talk about how the **“slope component” has changed** over time.",
        "The natural question: **are there better factors?** Can a training set of real curves tell us the **optimal** shapes, instead of us assuming them?",
      ],
      say: "There are different ways to view what this model is doing. First, one could say the yield curves are being smoothed: the original, noisy data is being used to fit a simpler form to the curve, and the hope is that this separates the important signal or trend from the unimportant scatter around that curve. Second, you could also look at this as a compression operation. Instead of storing each yield curve as approximately ten values, we find that we can capture most of the variability by just tracking three numbers — the coefficients on these factors. This also aids in communicating shifts in the yield curve: one can, and people do, talk about how the slope component has changed over time. And now the question that drives this Part. A natural question becomes: are there better factors to use for this purpose? Instead of assuming the functional forms above, can we use a training set of real yield curves to determine data driven factors which are optimal for smoothing and compressing all yield curves? Principal components analysis is well suited for this task, and is commonly used in this specific application." }),

    /* ================================================ 2. PCA idea */
    title({ n: 2, title: "What PCA is", tone: "blue", chapter: "PCA",
      sub: "A classic tool for dimension reduction — and one specific weakness.",
      say: "Chapter two. What principal components analysis actually is. We build it from a picture before we touch any algebra.", dur: 10 }),

    jargon({ dur: 24, chapter: "PCA", term: "Principal components analysis (PCA)",
      plain: "A standard, classic tool for dimension reduction: re-describing high-dimensional data in fewer numbers with as little loss as possible.",
      formal: "It has some drawbacks, mostly in that it is best suited to find LINEAR structure in data — but in the right situation it is a very effective tool.",
      say: "A standard, classic tool for dimension reduction is principal components analysis, PCA. Dimension reduction means re-describing data that lives in many dimensions using fewer numbers, while losing as little as possible. And the notes give the caveat immediately, so I will too: it has some drawbacks, mostly in that it is best suited to find linear structure in data. But in the right situation it can be a very effective tool. Remember that word linear. We come back to it at the end of this chapter with a concrete example of PCA failing, and that example is examinable." }),

    plot({ dur: 36, chapter: "PCA",
      caption: "**The toy example.** A clear linear relationship between $x_1$ and $x_2$ — so is the original pair of axes the most natural way to represent this?",
      note: "synthetic data; the axes shown are the original $x_1$, $x_2$",
      say: "Here is the synthetic data from the notes. Two variables, x one and x two, and a hundred or so observations. His comment on it is this. There is a clear, linear relationship between x one and x two. It seems that it is quite possible that a one dimensional projection would retain the important information. Look at the cloud and you can see what he means. The points stretch a long way along one diagonal direction, and hardly at all across it. If somebody told you only where a point sits along the long direction, you would know almost everything about it. The across direction is nearly all noise. But neither x one nor x two is that long direction. So the question he asks is: would you say that the current pair of axes is the most natural way to represent the data?",
      draw({ ctx, W, H, t, dur, data, axes }) {
        const a = axes(ctx, { x: [-3, 3], y: [-3, 3], W, H, pad: { l: 50, r: 26, t: 52, b: 46 } });
        a.grid(6, 6).frame();
        a.ticks({ xs: [-3, -1.5, 0, 1.5, 3], ys: [-3, -1.5, 0, 1.5, 3] });
        a.hline(0, { color: P.ink, width: 1.4, dash: null });
        a.vline(0, { color: P.ink, width: 1.4, dash: null });
        const k = clamp01((t - 0.8) / (dur * 0.4));
        a.dots(data.cloud.slice(0, Math.max(1, Math.round(data.cloud.length * easeOut(k)))), { color: P.ink, r: 2.8 });
        a.label("x₁", { x: 2.8, y: -0.3, color: P.muted, size: 13 });
        a.label("x₂", { x: 0.22, y: 2.8, color: P.muted, size: 13 });
      },
    }),

    plot({ dur: 38, chapter: "PCA",
      caption: "**New axes, centred on the sample mean.** $u_1$ captures the major source of variability; $u_2$ is what is left. These axes are the **principal components**.",
      note: "red dashed: the principal axes. The blue dot is $(\\bar x_1, \\bar x_2)$",
      say: "Here is the same data with a new coordinate system drawn on it, shown as the dashed red lines. Two things to notice. First, where it is centred. Not at the origin — at the sample mean of the data, marked with the blue dot. PCA always re-centres on the mean. Second, where it points. The u one axis runs straight along the long direction of the cloud, and the u two axis across it. These axes seem a far more natural representation of the data. In particular, the u one axis captures the major source of variability in the data. These axes are formed from the principal components of the data. So that is the goal, stated as a picture: find the direction along which the data varies most, call it the first principal component, and use it as the new first axis.",
      draw({ ctx, W, H, t, dur, data, axes }) {
        const a = axes(ctx, { x: [-3, 3], y: [-3, 3], W, H, pad: { l: 50, r: 26, t: 52, b: 46 } });
        a.grid(6, 6).frame();
        a.ticks({ xs: [-3, -1.5, 0, 1.5, 3], ys: [-3, -1.5, 0, 1.5, 3] });
        a.hline(0, { color: P.grid, width: 1.2, dash: null });
        a.vline(0, { color: P.grid, width: 1.2, dash: null });
        a.dots(data.cloud, { color: P.ink, r: 2.8, alpha: 0.75 });
        const k1 = clamp01((t - 2) / 5), k2 = clamp01((t - 7) / 5);
        if (k1 > 0) a.line(data.ray(data.u1, 3.1 * k1), { color: P.red, width: 2, dash: [7, 5] });
        if (k2 > 0) a.line(data.ray(data.u2, 2.3 * k2), { color: P.red, width: 2, dash: [7, 5] });
        a.dots([[data.mx, data.my]], { color: P.blue, r: 5 });
        if (k1 > 0.9) a.label("u₁", { x: data.mx + data.u1[0] * 2.9, y: data.my + data.u1[1] * 2.9 + 0.22, color: P.red, size: 13 });
        if (k2 > 0.9) a.label("u₂", { x: data.mx + data.u2[0] * 2.1, y: data.my + data.u2[1] * 2.1 + 0.22, color: P.red, size: 13 });
        if (k1 > 0.5) a.chip("(x̄₁, x̄₂)", a.sx(data.mx) + 10, a.sy(data.my) + 18, { color: P.blue });
      },
    }),

    /* ================================================ 3. formal */
    title({ n: 3, title: "Making it precise", tone: "emerald", chapter: "The setup",
      sub: "Directions, projections, and the question to maximise.",
      say: "Chapter three. Turning that picture into something we can actually compute.", dur: 9 }),

    formula({ dur: 36, chapter: "The setup", heading: "The formal setup", tone: "emerald",
      tex: "v_i = \\sum_{j=1}^{p} u_j\\,(x_{ij} - \\bar x_j), \\qquad \\text{subject to} \\quad \\sum_{j=1}^{p} u_j^2 = 1",
      notes: [
        "We have observed $n$ vectors $\\mathbf{x}_i$, each of dimension $p$. **For example, $\\mathbf{x}_i$ could be a single yield curve.**",
        "Each choice of $\\mathbf{u}$ is a **direction** centred on the sample mean; the $v_i$ are the **projections** of the observations onto it.",
        "The constraint fixes $\\mathbf{u}$ to **unit length** — without it you could inflate the variance just by scaling $\\mathbf{u}$ up.",
      ],
      say: "Suppose we have observed n vectors x i, each of which is of dimension p. For example, x i could be a single yield curve — eleven rates, so p is eleven, and n is the number of days. Now consider the collection of all possible linear combinations of the original variables formed by different choices of u. v i equals the sum over j of u j times x i j minus x bar j, where x bar j is the mean of the j th variable. And crucially, subject to the sum of u j squared equalling one. Read it in pieces. Subtracting the mean re-centres, exactly as in the picture. The weighted sum is the coordinate of observation i along the direction u. So each choice of u is a direction centred on the sample mean, and the new measurements v one through v n are the projections of the original observations onto this new direction. Why the constraint? Because without it the problem has no answer. Multiply u by ten and every projection multiplies by ten, so the variance multiplies by a hundred, with no change of direction at all. Fixing the length to one means we are choosing a direction and nothing else." }),

    points({ dur: 20, heading: "And now the question", tone: "emerald", chapter: "The setup",
      items: [
        "**We now ask:** what choice of $\\mathbf{u}$ **maximizes the sample variance** of the resulting numbers $v_1, v_2, \\ldots, v_n$?",
        "That is the entire optimisation problem PCA solves. Everything else is the answer to it.",
      ],
      say: "And now the question, which is the whole of PCA in one line. We now ask: what choice of u maximizes the sample variance of the resulting numbers v one, v two, through v n? Think about why variance is the right thing to maximise. In the picture, the long direction of the cloud is exactly the direction in which the projected points are most spread out. Spread is information. A direction in which all the projections pile up on top of each other tells you nothing about which observation is which. So: find the direction of maximum projected variance." }),

    derive({ dur: 40, chapter: "The setup", heading: "The math",
      lines: [
        ["V(\\mathbf{u}^T\\mathbf{x}) = \\mathbf{u}^T\\Sigma\\,\\mathbf{u}", "the variance of a projection, where $V(\\mathbf{x}) = \\Sigma$"],
        ["\\hat\\Sigma \\approx \\Sigma", "we approximate $\\Sigma$ by the sample covariance matrix"],
        ["\\max_{\\mathbf{u}} \\ \\mathbf{u}^T\\mathbf{A}\\mathbf{u} \\ \\text{ s.t. } \\ \\mathbf{u}^T\\mathbf{u}=1", "for $\\mathbf{A}$ symmetric positive definite, this is a standard problem"],
        ["\\Rightarrow\\ \\mathbf{u} = \\text{first eigenvector of } \\mathbf{A}", "so the first principal component is the leading eigenvector of $\\hat\\Sigma$"],
        ["\\mathbf{u}_2, \\mathbf{u}_3, \\ldots, \\mathbf{u}_p", "the rest are the successive eigenvectors of $\\hat\\Sigma$"],
      ],
      say: "Here is the mathematics, in five steps. Step one: recall that the variance of a projection u transpose x is u transpose sigma u, where sigma is the covariance matrix of x. So the quantity we want to maximise is a quadratic form in u. Step two: we do not know sigma, so we approximate it using the sample covariance matrix, sigma hat. Step three: there is a standard result. If A is a symmetric, positive definite matrix, then the choice of u that maximizes u transpose A u subject to u transpose u equals one is the first eigenvector of A. Step four: apply it. The leading eigenvector of sigma hat is the first principal component. And step five: the additional principal components, u two, u three, through u p, are found by finding successive eigenvectors of sigma hat. That is why PCA is an eigen-decomposition. The eigenvectors are the directions; and as we are about to see, the eigenvalues are the variances." }),

    points({ dur: 36, heading: "Four properties of the new coordinate system", tone: "blue", chapter: "The setup",
      items: [
        "A new coordinate system is constructed whose **centre is the sample mean** and whose **axes are the principal components**.",
        "In this new system, each of the dimensions has **sample correlation of zero**.",
        "The variance explained by each component is **less than** each of the previous ones.",
        "We choose a cutoff $q \\ll p$ and keep only the first $q$ axes, because those capture most of the variability.",
      ],
      say: "Four properties, and they are all directly examinable. One. A new coordinate system is being constructed in which the p dimensional data are represented. The center of this coordinate system is the sample mean of the data, but the axes are the principal components u one through u p. Two. When expressed in this new coordinate system, each of the dimensions has sample correlation of zero. That follows from the eigenvectors of a symmetric matrix being orthogonal, and it is a genuine attraction of the representation: the new coordinates carry non-overlapping information. Three. The amount of variance explained by each principal component is less than each of the previous principal components. They come out in decreasing order, by construction. Four. In many situations we will choose some cutoff q, much smaller than p, such that we only retain the first q axes, because these first q components capture most of the variability in the data. In typical applications p will be very large, and a low dimensional representation will be of great value." }),

    /* ================================================ 4. variance explained */
    title({ n: 4, title: "What “variance explained” means", tone: "amber", chapter: "Variance",
      sub: "The eigenvalues are the variances.",
      say: "Chapter four. We have been saying variance explained. Here is what it means mathematically — this is his own derivation.", dur: 10 }),

    derive({ dur: 46, chapter: "Variance", heading: "His own worked derivation",
      lines: [
        ["\\hat\\Sigma = \\tfrac{1}{n-1}\\mathbf{X}^T\\mathbf{X}", "with the columns of $\\mathbf{X}$ mean-corrected"],
        ["\\text{total variance} = \\sum_{i=1}^p \\hat V(X_i) = \\operatorname{tr}(\\hat\\Sigma)", "total variance is the sum of the diagonal — the trace"],
        ["\\operatorname{tr}(\\hat\\Sigma) = \\sum_{i=1}^p \\lambda_i", "by matrix algebra, the trace is the sum of the eigenvalues"],
        ["\\lambda_1 \\ge \\lambda_2 \\ge \\cdots \\ge \\lambda_p", "ordered, which is where 'decreasing' came from"],
        ["\\mathbf{v}_j = \\mathbf{X}\\mathbf{u}_j, \\quad \\tfrac{1}{n-1}\\mathbf{v}_j^T\\mathbf{v}_j = \\mathbf{u}_j^T\\hat\\Sigma\\,\\mathbf{u}_j = \\lambda_j", "the sample variance of the $j$th projections IS $\\lambda_j$"],
      ],
      say: "Follow this through, because it ties the eigenvalues to the thing we actually care about. Sigma hat is the sample covariance matrix; assuming the variables are mean corrected, so the columns of X each have mean zero, sigma hat is one over n minus one times X transpose X. Now, the total variance in the data is the sum over i of the estimated variance of X i, which is the sum of the diagonal entries of sigma hat — in other words the trace. Using facts from matrix algebra, the trace equals the sum of the eigenvalues, lambda one through lambda p, ordered from largest to smallest. That ordering is where decreasing variance came from two slides ago. Now write v j for the n by one vector of projections onto the j th principal component, which is X times u j. Those projections sum to zero, because the data was mean corrected. So their sample variance is one over n minus one times v j transpose v j, which works out to u j transpose sigma hat u j, which is exactly lambda j. The sample variance of the j th set of projections is the j th eigenvalue. The eigenvalues are the variances." }),

    formula({ dur: 22, chapter: "Variance", heading: "Proportion of variance explained", tone: "amber",
      tex: "\\frac{\\lambda_j}{\\sum_{k=1}^{p}\\lambda_k}",
      notes: [
        "Variance of component $j$, over the total variance in the data.",
        "This is exactly what `explained_variance_ratio_` reports, and it is what a **scree plot** plots.",
      ],
      say: "And therefore the proportion of original variance in the data explained by the j th component is lambda j divided by the sum of all the lambdas. Numerator: the variance along that one component. Denominator: the total variance in the data. It is a proportion, so the entries add to one across all p components. This is precisely the quantity that scikit learn reports as explained underscore variance underscore ratio, and it is what gets plotted in a scree plot." }),

    /* ================================================ 5. applying it */
    title({ n: 5, title: "Running it on yield curves", tone: "emerald", chapter: "Application",
      sub: "On the changes, not the curves.",
      say: "Chapter five. Applying this to yield curves — with one setup decision that is very commonly asked about.", dur: 9 }),

    code({ dur: 34, chapter: "Application", heading: "The setup, and the one detail that matters", file: "pca_yields.py",
      body: `# PCA is typically run on the day-to-day CHANGES of the yield
# curves, NOT on the yield curves themselves.
YCdelta = YCdata.diff()[1:]        # [1:] drops the NaN first row

from sklearn.decomposition import PCA
pcaout = PCA(n_components=10)      # start large; truncate later
pcaout.fit(YCdelta)

np.round(pcaout.explained_variance_ratio_, 4)
# array([0.6787, 0.1635, 0.0545, 0.0416, 0.0208,
#        0.0164, 0.011 , 0.0047, 0.0036, 0.0028])`,
      caption: "**`YCdata.diff()` is the examinable line.** PCA here is applied to day-to-day *changes*, and `n_components` must be chosen before you can see the scree plot.",
      say: "Read this carefully. The first line is the one that gets asked about. PCA is typically run on the day to day changes of the yield curves, not on the yield curves themselves. So we difference: Y C delta equals Y C data dot diff, and the square bracket one colon drops the first row, which is not a number after differencing. Why differences? Because over a year, the level of rates drifts by far more than it moves on any single day. Run PCA on the levels and the first component just tracks where rates happened to be. Run it on the changes and you learn how the curve moves, which is the actual question. Then: from sklearn dot decomposition import PCA. Note that you need to specify the number of components desired, and at this point this choice should be relatively large — you decide where to truncate after looking at the scree plot, not before. Then fit. And the explained variance ratios come out as shown." }),

    plot({ dur: 40, chapter: "Application",
      caption: "**The scree plot.** It falls off a cliff after the first component and is nearly flat from the fourth. The amber line is the cumulative total.",
      note: "proportion of variance explained, by component number",
      say: "Here is that array plotted, and this plot is commonly referred to as the scree plot — the name comes from the loose rubble at the base of a cliff, which is exactly what the tail looks like. The blue bars are each component's share. Component one takes sixty eight percent on its own. Component two takes sixteen. Component three, five and a half. And from component four onwards it is essentially flat scree. The amber line is the running cumulative total, and those are the numbers to carry into the exam. One component: about sixty eight percent. Two components: about eighty four percent. Three components: about ninety percent. His own margin note says focus on the first three loadings, or factors, since these explain over ninety five percent of the variability. So eleven numbers per day have become three, and almost nothing has been lost.",
      draw({ ctx, W, H, t, dur, data, axes }) {
        const a = axes(ctx, { x: [0.4, 10.6], y: [0, 1.02], W, H, pad: { l: 56, r: 28, t: 52, b: 46 } });
        a.grid(5, 4).frame();
        a.ticks({ xs: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], ys: [0, 0.25, 0.5, 0.75, 1], yfmt: (v) => v.toFixed(2) });
        const k = clamp01((t - 1) / (dur * 0.4));
        const n = Math.max(1, Math.round(10 * easeOut(k)));
        a.bars(data.scree.slice(0, n), { color: P.blue, width: 14, from: 0, alpha: 0.8 });
        const k2 = clamp01((t - 9) / (dur * 0.4));
        if (k2 > 0) {
          const m = Math.max(2, Math.round(10 * easeOut(k2)));
          a.line(data.cum.slice(0, m), { color: P.amber, width: 2.2 });
          a.dots(data.cum.slice(0, m), { color: P.amber, r: 3 });
        }
        if (k2 > 0.5) {
          a.chip("2 comps: 84%", a.sx(3.1), a.sy(0.845), { color: P.amber, bg: "rgba(194,129,10,0.12)" });
          a.chip("3 comps: 90%", a.sx(4.3), a.sy(0.90) - 22, { color: P.amber, bg: "rgba(194,129,10,0.12)" });
        }
        a.note("component number", (a.L + a.R) / 2, a.B + 30, { align: "center" });
      },
    }),

    plot({ dur: 44, chapter: "Application",
      caption: "**The loadings** — the component vectors themselves. Flat and positive; a contrast between the ends; a hump in the middle. Hence **parallel shift, twist, butterfly**.",
      note: "`pcaout.components_` plotted against maturity",
      say: "Now the shapes themselves. The actual component vectors are sometimes called the loadings, and they live in p c a out dot components underscore. Here are the first three plotted against maturity. The blue one is the published first loading: minus nought point nought two one at one month, rising to about nought point four from five years out, and staying there. Essentially flat and positive across everything but the very short end. So this component moves all the medium and long maturities up or down together. The amber one is negative at the short end and positive at the long end — it pushes one end up while pulling the other down, pivoting the curve. And the green one is positive at both ends and negative in the middle, bending the curve without tilting it. The loadings give a representation of the yield curves, and in fact this is related to a common way to characterize how the yield curve has changed. The first three components are commonly given the names parallel shift, twist, and butterfly. Look at the shapes and the names explain themselves.",
      draw({ ctx, W, H, t, dur, data, axes }) {
        const a = axes(ctx, { x: [0, 30], y: [-0.62, 0.55], W, H, pad: { l: 56, r: 28, t: 52, b: 46 } });
        a.grid(5, 4).frame();
        a.ticks({ xs: [0, 5, 10, 15, 20, 25, 30], ys: [-0.5, -0.25, 0, 0.25, 0.5], yfmt: (v) => v.toFixed(2) });
        a.hline(0, { color: P.grid, width: 1.4, dash: null });
        const show = (pts, col, from, lbl, ly) => {
          const k = clamp01((t - from) / (dur * 0.2));
          if (k <= 0) return;
          const n = Math.max(2, Math.round(pts.length * easeOut(k)));
          a.line(pts.slice(0, n), { color: col, width: 2.4 });
          a.dots(pts.slice(0, n), { color: col, r: 2.6 });
          if (k > 0.85) a.label(lbl, { x: 29.4, y: ly, color: col, align: "right", size: 12 });
        };
        show(data.load1, P.blue, 2, "1 — parallel shift", 0.46);
        show(data.load2, P.amber, 13, "2 — twist", 0.27);
        show(data.load3, P.emerald, 24, "3 — butterfly", 0.46 - 0.05);
        a.note("maturity (years)", (a.L + a.R) / 2, a.B + 30, { align: "center" });
      },
    }),

    formula({ dur: 26, chapter: "Application", heading: "His margin note, as a formula", tone: "blue",
      tex: "\\Delta YC \\;\\approx\\; w_1\\,(\\text{shape }1) \\;+\\; w_2\\,(\\text{shape }2) \\;+\\; w_3\\,(\\text{shape }3)",
      notes: [
        "A change in the yield curve is well approximated as a weighted sum of three fixed shapes.",
        "**The weights change from yield curve to yield curve** — the shapes do not.",
      ],
      say: "He writes the conclusion in the margin as a formula, and it is the cleanest statement of the whole Part. A change in the yield curve is approximately w one times shape one, plus w two times shape two, plus w three times shape three. The shapes are fixed — they are the loadings, learned once from the training data. The weights change from yield curve to yield curve; they are what makes today's move different from yesterday's. Compare this to Nelson Siegel. Identical structure: three shapes, time-varying weights. The difference is that Nelson Siegel's shapes were written down by hand, and these were learned from data." }),

    code({ dur: 28, chapter: "Application", heading: "Projecting a new curve", file: "transform.py",
      body: `newycdelta = np.array([0., -0.01, 0., -0.02, -0.01, -0.02,
                       -0.03, -0.04, -0.05, -0.06, -0.06])
newycdelta = pd.DataFrame(newycdelta.reshape(1,-1),
                          columns = YCdata.columns)

pcaout.transform(newycdelta)
# array([[-0.10544619, 0.00657158, 0.03322194,
#         -0.02446889, -0.00159969, ... ]])
#          w1 ........  w2 .......  w3`,
      caption: "**`transform()` gives the weights.** The first three are the ones he circles — the rest are an order of magnitude smaller.",
      say: "And the transform function will project a new vector into this new representation. The notes warn that Python is a little picky on the format: the new observation has to be reshaped into a single row data frame with the same columns as the training data. Run it and the output is the vector of weights. Minus nought point one zero five, then nought point zero zero six six, then nought point zero three three, and then a tail of numbers an order of magnitude smaller. Those first three are the ones he circles, because those are the ones that matter — they are w one, w two and w three from the previous slide. Note the first is negative. These are weights, not proportions, and they can go either way: a negative parallel shift simply means the whole curve moved down that day." }),

    /* ================================================ 6. caveats */
    title({ n: 6, title: "When PCA works, and when it does not", tone: "amber", chapter: "Caveats",
      sub: "The linearity drawback, made concrete.",
      say: "Chapter six. Two caveats, both of which the exam can ask about directly.", dur: 9 }),

    plot({ dur: 42, chapter: "Caveats",
      caption: "**The failure case.** Each curve is one narrow spike, in a different place. Genuinely one-dimensional — and PCA cannot see it.",
      note: "one number (the spike's position) describes each curve, but not linearly",
      say: "This is his own counterexample, and it is the best way to understand what the word linear is doing. Here are four observations, each of them a curve. Each curve is a single narrow spike, and the only thing that differs between them is where the spike sits. So this data really is one dimensional: one number, the position of the spike, tells you everything about a curve. You could not ask for a cleaner low dimensional structure. And his note says: PCA will not pick up this one dimensional structure. Why not? Because PCA can only build curves as weighted sums of a few fixed shapes. Ask yourself what fixed shapes would let you write a spike at position two and also a spike at position eight as weighted sums of the same few things. There are none, short of keeping a separate shape for every possible position — which is no reduction at all. The dependence on the position is not linear, so PCA is blind to it. His positive statement of the same point: PCA is a good idea when the observations should be well modelled as a linear combination of a few basis vectors.",
      draw({ ctx, W, H, t, dur, data, axes }) {
        const a = axes(ctx, { x: [0, 10], y: [-0.05, 1.15], W, H, pad: { l: 50, r: 26, t: 52, b: 46 } });
        a.grid(5, 4).frame();
        a.ticks({ xs: [0, 2, 4, 6, 8, 10], ys: [0, 0.5, 1], yfmt: (v) => v.toFixed(1) });
        const cols = [P.blue, P.emerald, P.amber, P.red];
        data.spikes.forEach((s, i) => {
          const k = clamp01((t - 1.5 - i * 3.2) / 2.6);
          if (k <= 0) return;
          a.line(s, { color: cols[i], width: 2.2, alpha: 0.9 * k });
        });
        if (t > 15) a.note("same shape, four different positions — PCA sees four unrelated vectors", (a.L + a.R) / 2, a.T + 18, { align: "center", color: P.red, weight: 600 });
      },
    }),

    points({ dur: 36, heading: "Scaling the variables", tone: "amber", chapter: "Caveats",
      items: [
        "If the variables are on **different scales**, it is **crucial** that they be scaled first — each to sample variance one.",
        "(The variables are **always** shifted to each have sample mean zero. That part is not optional.)",
        "If they are **in the same units** — as in the yield curve example — it is typically recommended **not** to scale, especially if the **relative variance encodes important information**.",
        "Scaling is **equivalent to using the correlation matrix** instead of the covariance matrix. And `PCA()` does **not** scale for you — do it in advance.",
      ],
      say: "The second caveat is about scaling. In cases where the variables being incorporated into PCA are on different scales, it is crucial that the variables be scaled prior to the analysis — each typically scaled to have a sample variance of one. Think about why. If one variable is a price in dollars and another is a volume in millions of shares, the volume's raw variance is astronomically larger, so the first component would be entirely about volume regardless of any real structure. Note in passing that the variables are always shifted to each have a sample mean of zero. That part is not optional and happens regardless. Now the other side. If the variables are in the same units, as in the yield curve example, it is typically recommended not to scale the variables first, especially if it is suspected that the relative variance of the different variables encodes important information. In yield curves it certainly does: short rates genuinely move more than long rates, and scaling would throw that away. Two consequences to remember. Scaling is equivalent to finding the eigenvectors of the correlation matrix instead of the covariance matrix. And if you want the variables scaled, you should do that in advance of passing them on to PCA — scikit learn will not do it for you." }),

    /* ================================================ recap */
    recap({ dur: 42,
      items: [
        "Nelson-Siegel already mixes three **named** factors: **level** ($\\beta_0$), **slope** ($\\beta_1$), **curvature** ($\\beta_2$). PCA asks whether better, **data-driven** factors exist.",
        "PCA finds the unit-length direction $\\mathbf{u}$ maximising the **sample variance of the projections** — which is the **leading eigenvector of $\\hat\\Sigma$**.",
        "New axes, centred at the **sample mean**; dimensions have **sample correlation zero**; variance explained **decreases** with each component.",
        "**Variance explained** $= \\lambda_j / \\sum_k \\lambda_k$, since $\\operatorname{tr}(\\hat\\Sigma)=\\sum_k\\lambda_k$ and the $j$th projections have variance $\\lambda_j$.",
        "Run it on the **day-to-day changes**. First component $\\approx$ 68%, first two $\\approx$ 84%, first three $\\approx$ 90%. Names: **parallel shift, twist, butterfly**.",
        "PCA finds **linear** structure only. Same units $\\Rightarrow$ **do not scale**; scaling means using the **correlation** matrix.",
      ],
      say: "To recap. One. Nelson Siegel already mixes three named factors — level, slope and curvature, with coefficients beta nought, beta one and beta two. PCA asks whether better, data driven factors exist instead of assumed ones. Two. PCA finds the unit length direction u that maximises the sample variance of the projections, and that direction is the leading eigenvector of the sample covariance matrix. Later components are successive eigenvectors. Three. The new coordinate system is centred at the sample mean, its dimensions have sample correlation zero, and the variance explained decreases with each component. Four. Variance explained by component j is lambda j over the sum of all the lambdas, because the trace of sigma hat is the sum of the eigenvalues, and the sample variance of the j th projections is lambda j. Five. Run it on the day to day changes, not the curves. First component about sixty eight percent, first two about eighty four, first three about ninety. The three are called parallel shift, twist and butterfly. Six. PCA finds linear structure only — the moving spike is the counterexample. If the variables are in the same units, do not scale; scaling is the same as decomposing the correlation matrix instead of the covariance matrix." }),
  ],
});
