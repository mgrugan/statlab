/* 36-466/666 — Section 2 practice: notes pages paired with questions.
 *
 * The final's second section gives you a page or two from the post-lecture
 * notes and asks one or two questions about that material. Roughly ten such
 * sets, covering Parts 1 through 11 only. It is explicitly NOT a test of
 * memorised formulas or code: the page is in front of you, and the question
 * asks whether you can read it and say what is going on.
 *
 * Each set here reproduces the substance of a notes page — including the
 * professor's handwritten annotations, which the sample questions refer to
 * directly — and then asks in his style. Sets 1 and 2 are his own two
 * published examples, reproduced as closely as the originals allow.
 *
 * Page block kinds: h, p, tex, ul, code, out, ex, hand, fig, note
 */

export const NOTES_SETS = [

/* ============================================================ the two real examples */
{
  id:"n1", part:"Part 10", real:true,
  source:"Part 10: Model Selection — pages 9–10 of 17",
  intro:"The professor's own example, set as an in-class exercise on 1 December.",
  page:[
    {kind:"h", text:"Fitting the Models"},
    {kind:"p", text:"We will use maximum likelihood to fit all of the proposed models to the PG data. The following Python functions make this easy. We will start by scaling the returns, since the original values are sufficiently small to create numerical problems."},
    {kind:"code", text:"ldrPGscl = ldrPG * 100"},
    {kind:"code", text:"normalfit = norm.fit(ldrPGscl)\nGEDfit    = gennorm.fit(ldrPGscl)\ntfit      = t.fit(ldrPGscl)\nskewTfit  = jf_skew_t.fit(ldrPGscl)"},
    {kind:"hand", text:"fit → returns the MLE"},
    {kind:"fig", text:"Four density plots on a log y-axis — Normal, GED, Nonstandard t, Skewed t. In each, the red curve is the empirical density of the data and the blue curve the fitted model. The Normal panel's blue curve falls away far faster than the red in both tails; the other three track the red much further out."},
    {kind:"p", text:"Calculate the log likelihood for each of the four models:"},
    {kind:"code", text:"print(f\"Normal:   {(sum(norm.logpdf(ldrPGscl,*normalfit))):6.2f}\")\nprint(f\"GED:      {(sum(gennorm.logpdf(ldrPGscl,*GEDfit))):6.2f}\")\nprint(f\"Nonstd T: {(sum(t.logpdf(ldrPGscl,*tfit))):6.2f}\")\nprint(f\"Skewed T: {(sum(jf_skew_t.logpdf(ldrPGscl,*skewTfit))):6.2f}\")"},
    {kind:"out", text:"Normal:   -4346.11\nGED:      -4023.61\nNonstd T: -3982.99\nSkewed T: -3980.38"},
    {kind:"hand", text:"normalfit → (μ, σ)   —  * instead of normalfit[0], normalfit[1]"},
    {kind:"ex", text:"Should these four models be ranked using their likelihoods?"},
    {kind:"hand", text:"No. They are of varying complexity.\nSimply maximizing the likelihood leads to overfitting."},
  ],
  questions:[
    { q:"What conclusion do you draw from the figures shown in these pages?",
      model:"<p>Three things, and a strong answer gets at least the first two.</p><ul><li><b>The normal model fails, and it fails in the tails specifically.</b> On the log density scale the fitted normal curve drops away from the empirical density far faster than the data does on both sides. That is the visual signature of <b>leptokurtosis</b> — real log returns have far more probability far from the mean than a normal allows.</li><li><b>The three heavy-tailed alternatives all fit visibly better</b> — GED, nonstandard $t$ and skewed $t$ track the empirical density much further into the tails.</li><li><b>They are hard to tell apart by eye</b>, which is exactly why the next step is a numerical comparison rather than a visual one — and why the question of <i>how</i> to compare them matters.</li></ul><p>Say why the log scale is there: on a linear density axis all four would look like a decent fit, because the tail probabilities are tiny. Plotting $\\log$ density is what makes the tail discrepancy visible at all.</p>" },
    { q:"In my response to the provided Exercise, I wrote \"Simply maximizing the likelihood leads to overfitting.\" Explain, in your own words, why this is the case.",
      model:"<p>The four models do not have the same number of parameters. Normal has 2 ($\\mu,\\sigma$); GED and the nonstandard $t$ add a shape parameter; the skewed $t$ adds another still.</p><p><b>A larger model can never fit worse.</b> Because the smaller models are nested inside (or are limiting cases of) the larger ones, the maximised likelihood is <b>non-decreasing</b> as you add parameters — the extra parameter can always be set to reproduce the simpler model, and any genuine improvement, however small, raises it further. So ranking by likelihood alone would select the most complex model essentially every time, whatever the data.</p><p>Some of that improvement is the model fitting <b>the signal</b>, and some is it fitting <b>this particular sample's noise</b>. The second kind does not generalise: it would not reappear in new data, and it makes out-of-sample prediction worse. That is overfitting.</p><p>Hence the fix the notes move to: <b>penalise complexity</b>. AIC and BIC both take $-2\\log L$ and add a penalty that grows with the number of parameters $k$ — $2k$ for AIC, $k\\log n$ for BIC — so a model only wins if its likelihood gain exceeds the cost of the parameters that bought it. Look at the numbers here: the skewed $t$ beats the nonstandard $t$ by about <b>2.6</b> log-likelihood units for an extra parameter, which is the kind of margin a penalty can erase.</p>" },
  ],
},
{
  id:"n2", part:"Part 6", real:true,
  source:"Part 6: The Poisson Process — pages 10–11 of 14",
  intro:"The professor's own example, set as an in-class exercise on 3 December.",
  page:[
    {kind:"h", text:"The Poisson Process"},
    {kind:"p", text:"In our discussion above of the Poisson$(\\lambda)$ distribution, we noted how the Poisson can be derived from the limit of binomial$(n, \\lambda/n)$ random variables. There we imagined the interval $(0,1)$ divided into $n$ subintervals."},
    {kind:"fig", text:"A number line from 0 to 1, chopped into many small subintervals, with a few tick marks indicating events landing in some of them."},
    {kind:"p", text:"Now, imagine the same construction, but with the time interval extended to infinity. This leads to the *Poisson Process with rate $\\lambda$*."},
    {kind:"p", text:"If I say that \"events occur as a Poisson Process with rate $\\lambda$,\" then"},
    {kind:"ul", items:[
      "If $Y$ equals the number of events during an interval of time of length $T$, then $Y$ has the Poisson$(\\lambda T)$ distribution.",
      "The times between events are random variables with the Exponential$(\\lambda)$ distribution.",
      "The times between events are independent random variables.",
      "The numbers of events in disjoint time intervals are independent random variables.",
      "The waiting time for $k$ events has the Gamma$(k,\\lambda)$ distribution. (This is also called the Erlang distribution.)",
    ]},
    {kind:"hand", text:"$X_1, X_2, \\ldots, X_k \\sim$ Exponential$(\\lambda)$, independent\n$\\sum X_i \\sim$ Gamma$(k,\\lambda)$"},
    {kind:"ex", text:"Show that Property (1) above implies Property (2)."},
    {kind:"hand", text:"$U$ = time to next event.  Assume $u > 0$.\n$F_U(u) = P(U \\le u) = 1 - P(U > u) = 1 - P(\\text{no events during } (0,u))$\n$= 1 - P(X = 0)$ where $X \\sim$ Poisson$(\\lambda u)$\n$= 1 - e^{-\\lambda u}(\\lambda u)^0/0! = 1 - e^{-\\lambda u}$\nFor $u \\le 0$, $F_U(u) = 0$.\nThis matches the CDF of the Exponential$(\\lambda)$ distribution.\nBy the uniqueness of the CDF, $U \\sim$ Exponential$(\\lambda)$."},
  ],
  questions:[
    { q:"Given the description in the notes, why is the Poisson process a reasonable model for the arrival of jumps in a model of a stock price?",
      model:"<p>Match each property to something true of real jump arrivals.</p><ul><li><b>Jumps are driven by news, and news arrives at unpredictable times.</b> The Poisson process is exactly the model of events occurring at random instants with no memory of when the last one happened — which is what the exponential inter-arrival time encodes.</li><li><b>Independence across disjoint intervals</b> (property 4) matches the idea that a surprise this morning tells you nothing about whether a surprise arrives this afternoon. If it did, it would not be a surprise — it would be predictable, and traders would have priced it in already.</li><li><b>A single rate parameter $\\lambda$</b> gives you \"how often, on average, does news hit this stock\" — one interpretable number to calibrate, and the expected number of jumps over a horizon $T$ is just $\\lambda T$.</li><li><b>The count over any window is Poisson$(\\lambda T)$</b> (property 1), which scales naturally with the horizon you are pricing over.</li></ul><p>Link it back to why we need jumps at all: this is the fourth of the lognormal model's deficiencies — <b>discontinuities in prices</b>. Geometric Brownian motion has continuous paths, so it cannot produce a gap; adding a Poisson-timed jump component is what lets the model do so, and it also helps with the heavy tails from Part 5.</p><p>Worth noting the limitation honestly: a constant $\\lambda$ means news arrives at the same average rate in calm and turbulent periods, which is not true of real markets.</p>" },
    { q:"Explain why, on the second page of the attached notes, the random variable $X$ has the Poisson$(\\lambda u)$ distribution.",
      model:"<p>Because of <b>property (1)</b>, applied to an interval of length $u$.</p><p>The derivation is computing $P(U > u)$, the probability that the waiting time to the next event exceeds $u$. Saying that no event has happened by time $u$ is the same statement as saying <b>the number of events in the interval $(0,u)$ is zero</b>. So define $X$ to be that count.</p><p>Property (1) says the count of events in an interval of length $T$ is Poisson$(\\lambda T)$. Here the interval has length $T = u$, so $X \\sim$ Poisson$(\\lambda u)$ — the rate $\\lambda$ multiplied by the elapsed time.</p><p>That is what makes the rest work: $P(X=0) = e^{-\\lambda u}(\\lambda u)^0/0! = e^{-\\lambda u}$, so $F_U(u) = 1 - e^{-\\lambda u}$, which is the Exponential$(\\lambda)$ CDF.</p>" },
  ],
},

/* ============================================================ Parts 1–5 */
{
  id:"n3", part:"Part 1",
  source:"Part 1: Assets, Options, and the Payoff Function",
  page:[
    {kind:"h", text:"The Payoff Function"},
    {kind:"p", text:"A *European call* option gives the holder the right, but not the obligation, to buy the underlying asset at the *strike price* $K$ at the *expiration date* $T$."},
    {kind:"p", text:"If the price of the asset at expiration is $P_T$, the holder will exercise the option only when doing so is profitable, i.e. when $P_T > K$. The payoff is therefore"},
    {kind:"tex", text:"\\text{payoff} = \\max(P_T - K,\\ 0) = (P_T - K)^+"},
    {kind:"fig", text:"A plot of payoff against $P_T$: flat along zero until $P_T = K$, then rising with slope 1. A second, dashed line shows the same curve shifted down by the premium paid."},
    {kind:"hand", text:"The option is never worth less than 0 — you can always walk away."},
    {kind:"ex", text:"Sketch the payoff function for a European put."},
    {kind:"hand", text:"$(K - P_T)^+$ — mirror image; flat at 0 above $K$, rising to the left with slope $-1$."},
  ],
  questions:[
    { q:"Explain the role of the $(\\cdot)^+$ in the expression shown, and what it tells you about the holder's position.",
      model:"<p>$(x)^+ = \\max(x,0)$ truncates negative values at zero. Here it encodes the defining feature of an option: <b>the right, not the obligation</b>.</p><p>If $P_T > K$ the holder exercises and gains $P_T - K$. If $P_T \\le K$, exercising would mean buying at $K$ something worth less than $K$ — so the holder simply does not, and the payoff is $0$ rather than negative.</p><p>So the <b>payoff</b> is bounded below by zero. The crucial distinction, and the thing the handwritten note is pointing at: that is the payoff, not the <b>profit</b>. The holder paid a premium up front, so the profit curve is the payoff shifted down by that premium, and the holder does lose money whenever $P_T$ finishes below strike-plus-premium. Confusing those two is the standard error.</p><p>Note also the asymmetry: the buyer's downside is capped at the premium while the upside is unbounded; the <b>writer</b> faces the mirror image, taking a bounded gain and an unbounded loss.</p>" },
  ],
},
{
  id:"n4", part:"Part 3",
  source:"Part 3: Quantiles, p-values and Normal Probability Plots",
  page:[
    {kind:"h", text:"What is a quantile?"},
    {kind:"p", text:"The $q$-quantile of a distribution is the value $x_q$ such that"},
    {kind:"tex", text:"F(x_q) = P(X \\le x_q) = q"},
    {kind:"p", text:"A $p$-value runs the same machinery in the other direction: given an observed value, it reports the probability of a value at least that extreme under the null."},
    {kind:"hand", text:"quantile: probability → value\np-value: value → probability"},
    {kind:"h", text:"Normal probability plots"},
    {kind:"p", text:"To check whether a sample looks normal, plot the *ordered sample values* against the quantiles you would expect from a standard normal. If the data are normal, the points fall on a straight line."},
    {kind:"fig", text:"Two QQ plots side by side. The left one has points lying close to a straight reference line. The right one has points that follow the line in the middle but bend away sharply at both ends — below the line at the left, above it at the right."},
    {kind:"ex", text:"What does the right-hand plot tell you?"},
  ],
  questions:[
    { q:"The notes say that if the data are normal, the points fall on a straight line — not on the line $y = x$. Why is a straight line enough?",
      model:"<p>Because the plot compares the sample against the <b>standard</b> normal, and normality is preserved under linear transformation.</p><p>If $X \\sim N(\\mu,\\sigma^2)$ then $X = \\mu + \\sigma Z$ with $Z \\sim N(0,1)$. The $q$-quantile of $X$ is therefore $\\mu + \\sigma z_q$, a <b>linear function</b> of the standard normal quantile. Plotting sample quantiles against standard normal quantiles will trace out that line: <b>intercept $\\mu$, slope $\\sigma$</b>.</p><p>So the plot is testing the <b>shape</b> of the distribution, not its location or scale. Any normal distribution gives a straight line, whatever its mean and variance; you would only get $y = x$ if the data happened to be standard normal. That is the point of comparing against the standard normal — one reference distribution suffices for the whole family.</p><p>What the plot cannot do is distinguish $N(0,1)$ from $N(5,9)$ — and it is not meant to.</p>" },
    { q:"What conclusion do you draw from the right-hand figure?",
      model:"<p>The data are <b>not</b> normal, and specifically they are <b>heavy-tailed</b> (leptokurtic).</p><p>Read the ends: at the left, the smallest sample values sit <b>below</b> the line, meaning they are more extreme (more negative) than a normal would produce. At the right, the largest values sit <b>above</b> the line — again more extreme than normal. Both tails are fatter than normal, and the middle is fine, which is why the central section follows the line.</p><p>The direction of the bend is the whole diagnosis, and it is worth being able to read it instantly:</p><ul><li>both ends bending <b>away</b> from the line (down-left, up-right) → <b>heavy tails</b>;</li><li>both ends bending <b>toward</b> the line → light tails;</li><li>one end off and the other on → <b>skewness</b>.</li></ul><p>For financial log returns the heavy-tailed pattern is the expected finding, and it is exactly the deficiency that motivates the GED, $t$ and skewed-$t$ models in Part 10.</p>" },
  ],
},
{
  id:"n5", part:"Part 5",
  source:"Part 5: Skewness and Kurtosis",
  page:[
    {kind:"h", text:"Skewness and Kurtosis"},
    {kind:"p", text:"The third and fourth standardized moments:"},
    {kind:"tex", text:"\\mathrm{skew}(X) = E\\!\\left[\\left(\\frac{X-\\mu}{\\sigma}\\right)^{3}\\right], \\qquad \\mathrm{kurt}(X) = E\\!\\left[\\left(\\frac{X-\\mu}{\\sigma}\\right)^{4}\\right]"},
    {kind:"p", text:"For any normal distribution, $\\mathrm{skew} = 0$ and $\\mathrm{kurt} = 3$. For this reason the *excess kurtosis*, $\\mathrm{kurt} - 3$, is often reported instead."},
    {kind:"hand", text:"standardized → scale-free. Dividing by $\\sigma$ means the units cancel."},
    {kind:"out", text:"PG log returns:\n  skewness          -0.19\n  excess kurtosis    4.83"},
    {kind:"ex", text:"What do these two numbers say about the PG returns?"},
  ],
  questions:[
    { q:"Why are these moments standardized — that is, why divide by $\\sigma$ before taking the expectation?",
      model:"<p>To make the measures <b>scale-free and unit-free</b>, so that they describe shape alone.</p><p>The raw third moment $E[(X-\\mu)^3]$ has the units of $X$ cubed. If you measured the same returns in percent rather than decimals, that moment would change by a factor of $100^3$ — so it could not be compared across assets, or against a reference value. Dividing by $\\sigma^3$ cancels the units exactly, and the resulting number is invariant to any change of location or scale.</p><p>That invariance is precisely what makes the comparison to the normal meaningful: <b>every</b> normal distribution has skewness $0$ and kurtosis $3$, regardless of $\\mu$ and $\\sigma$, so a departure from those values is evidence about <b>shape</b> and not about units or volatility.</p>" },
    { q:"What do you conclude from the printed output?",
      model:"<p>Both numbers point the same way the QQ plots did.</p><ul><li><b>Excess kurtosis $+4.83$</b> is the headline. Kurtosis of about $7.8$ against a normal's $3$ — the returns are strongly <b>leptokurtic</b>, with far more mass far from the mean than a normal allows. In practice: large moves are much more common than a normal model would predict, which is exactly the risk a normal-based model understates.</li><li><b>Skewness $-0.19$</b> is mildly negative — a slightly longer left tail, so the extreme <b>losses</b> are somewhat more extreme than the extreme gains. Small, but the sign is the usual one for equity returns, and it is the reason a <b>skewed</b> $t$ is worth fitting alongside a symmetric one.</li></ul><p>Together these say the normal is the wrong model, and they say <i>how</i> it is wrong, which is what tells you which alternative to reach for.</p>" },
  ],
},

/* ============================================================ Parts 7–9 */
{
  id:"n6", part:"Part 7",
  source:"Part 7: Mean Models and Least Squares",
  page:[
    {kind:"h", text:"Least Squares"},
    {kind:"p", text:"Given data $(x_i, y_i)$ and a model $y_i = \\beta_0 + \\beta_1 x_i + \\epsilon_i$, the least squares estimates minimize"},
    {kind:"tex", text:"S(\\beta_0,\\beta_1) = \\sum_{i=1}^{n}\\left(y_i - \\beta_0 - \\beta_1 x_i\\right)^2"},
    {kind:"p", text:"Setting the partial derivatives to zero gives the normal equations, and hence the familiar estimates."},
    {kind:"hand", text:"No distributional assumption needed to MINIMIZE this — that comes later, for inference."},
    {kind:"ex", text:"Why squares, rather than absolute deviations?"},
    {kind:"hand", text:"differentiable everywhere → closed form; and under normal errors, least squares = MLE"},
  ],
  questions:[
    { q:"The handwritten note says no distributional assumption is needed. Explain what that means, and where an assumption does become necessary.",
      model:"<p>Two separable activities, and the notes are keeping them apart.</p><p><b>Estimation.</b> Minimising $S(\\beta_0,\\beta_1)$ is a pure optimisation problem — a question about the geometry of the data. You can solve it for any scatter of points whatsoever. Nothing about it requires the errors to be normal, or to have any particular distribution at all; the estimates come out of the normal equations regardless.</p><p><b>Inference.</b> The moment you want a standard error, a $t$-statistic, a confidence interval or a $p$-value for $\\hat\\beta_1$, you need to know the <b>sampling distribution</b> of the estimator — and that requires assumptions about the errors: independence, constant variance, and (for exact small-sample results) normality.</p><p>The second half of the handwritten note is the bridge: <b>if</b> the errors are iid normal, then least squares and maximum likelihood give the <b>same</b> estimates, because maximising a normal likelihood means minimising the sum of squared deviations. So the method can be motivated either way, but only the likelihood route hands you the inference.</p>" },
  ],
},
{
  id:"n7", part:"Part 8",
  source:"Part 8: Maximum Likelihood Estimation",
  page:[
    {kind:"h", text:"The Likelihood"},
    {kind:"p", text:"For iid data $x_1,\\ldots,x_n$ from a density $f(x\\mid\\theta)$, the likelihood and log likelihood are"},
    {kind:"tex", text:"L(\\theta) = \\prod_{i=1}^{n} f(x_i\\mid\\theta), \\qquad \\ell(\\theta) = \\sum_{i=1}^{n}\\log f(x_i\\mid\\theta)"},
    {kind:"p", text:"The maximum likelihood estimate $\\hat\\theta$ is the value of $\\theta$ that maximizes $L$, equivalently $\\ell$."},
    {kind:"hand", text:"log is monotone → same argmax. And sums are far better behaved numerically than products."},
    {kind:"fig", text:"Two log-likelihood curves plotted against $\\theta$, both peaking at the same value. One is sharply peaked; the other is broad and flat."},
    {kind:"ex", text:"The two curves have the same MLE. What differs?"},
  ],
  questions:[
    { q:"Why does the maximization use the log likelihood rather than the likelihood itself?",
      model:"<p>Two reasons, and the handwritten note gives both.</p><p><b>It is legitimate.</b> $\\log$ is a strictly increasing function, so it preserves the location of the maximum: $\\arg\\max_\\theta L(\\theta) = \\arg\\max_\\theta \\ell(\\theta)$. You get the same $\\hat\\theta$ either way, so nothing is lost.</p><p><b>It is better behaved.</b> The likelihood is a <b>product</b> of $n$ densities, each typically well below 1. For a few thousand observations that product underflows to zero in floating point, and the maximisation has nothing to work with. Taking logs turns it into a <b>sum</b>, which stays in a sensible numerical range.</p><p>The sum is also far easier to differentiate — the derivative of a sum is a sum of derivatives, whereas differentiating a product of $n$ terms is painful — which is what makes the score equations tractable analytically. And it is why the printed output in Part 10 reports log likelihoods in the thousands rather than likelihoods: the raw numbers would be unrepresentable.</p>" },
    { q:"The figure shows two log likelihoods with the same maximum. What does the difference in curvature tell you?",
      model:"<p>It tells you how much <b>information</b> the data carry about $\\theta$, and therefore how <b>precise</b> the estimate is.</p><p>The sharply peaked curve says the likelihood falls away quickly as you move from $\\hat\\theta$ — nearby values are much worse explanations of the data, so $\\theta$ is pinned down well. The flat curve says a wide range of $\\theta$ values explain the data nearly as well, so the estimate is poorly determined.</p><p>This is made precise by the <b>Fisher information</b>, the expected value of $-\\ell''(\\theta)$. Curvature at the maximum <i>is</i> the information, and the asymptotic variance of the MLE is its inverse:</p><p>$\\mathrm{Var}(\\hat\\theta) \\approx 1/I(\\theta)$</p><p>So: more curvature → more information → smaller standard error. Two datasets can give the identical point estimate and very different confidence intervals, and the shape of the log likelihood away from its peak is what distinguishes them.</p>" },
  ],
},
{
  id:"n8", part:"Part 9",
  source:"Part 9: Properties of MLEs",
  page:[
    {kind:"h", text:"Properties of Maximum Likelihood Estimators"},
    {kind:"p", text:"Under suitable regularity conditions, as $n \\to \\infty$ the MLE is"},
    {kind:"ul", items:[
      "*consistent* — $\\hat\\theta \\to \\theta$ in probability;",
      "*asymptotically normal* — $\\sqrt{n}(\\hat\\theta - \\theta) \\to N(0, 1/I_1(\\theta))$;",
      "*asymptotically efficient* — it attains the Cramér–Rao lower bound;",
      "*invariant* — the MLE of $g(\\theta)$ is $g(\\hat\\theta)$.",
    ]},
    {kind:"hand", text:"ALL of these are asymptotic — they say nothing about small $n$!"},
    {kind:"ex", text:"Why is the invariance property useful in practice?"},
  ],
  questions:[
    { q:"The handwritten note stresses that these properties are asymptotic. Why does that warning matter when fitting models to financial returns?",
      model:"<p>Because every one of those guarantees is a statement about the limit as $n \\to \\infty$, and says nothing about the sample you actually have.</p><p>In finite samples the MLE may be <b>biased</b> (the classic example being $\\hat\\sigma^2$ for the normal, which divides by $n$ rather than $n-1$), its sampling distribution may not be close to normal, and standard errors read off the asymptotic formula may be optimistic.</p><p>The specific risk with financial data is that the quantities most worth estimating are <b>tail</b> quantities — the degrees-of-freedom parameter of a $t$, the jump rate $\\lambda$, the shape parameter of a GED. These are driven by the <b>rare</b> observations, so even a long series contains relatively few data points that are genuinely informative about them. The effective sample size for the tail is far smaller than $n$ suggests, and the asymptotics are correspondingly less trustworthy than the raw $n$ implies.</p><p>So the honest reading: the properties justify the method and explain why it is the default, but a confidence interval for a tail parameter from a few thousand returns should be treated with more caution than the formula admits.</p>" },
  ],
},

/* ============================================================ Parts 10–11 */
{
  id:"n9", part:"Part 10",
  source:"Part 10: Model Selection — AIC and BIC",
  page:[
    {kind:"h", text:"Penalized Criteria"},
    {kind:"p", text:"Both criteria take the maximized log likelihood and penalize the number of parameters $k$:"},
    {kind:"tex", text:"\\mathrm{AIC} = -2\\ell(\\hat\\theta) + 2k, \\qquad \\mathrm{BIC} = -2\\ell(\\hat\\theta) + k\\log n"},
    {kind:"p", text:"In both cases, *smaller is better*."},
    {kind:"hand", text:"$\\log n > 2$ once $n > 7$ → BIC penalizes harder → picks smaller models"},
    {kind:"out", text:"            k    logL      AIC       BIC\nNormal      2  -4346.11  8696.22   8708.35\nGED         3  -4023.61  8053.22   8071.42\nNonstd T    3  -3982.99  7971.98   7990.18\nSkewed T    4  -3980.38  7968.76   7993.03"},
    {kind:"ex", text:"Which model do these criteria select?"},
  ],
  questions:[
    { q:"Read the table. Which model does each criterion select, and why do they disagree?",
      model:"<p><b>AIC selects the skewed $t$</b> (7968.76, the smallest in its column). <b>BIC selects the nonstandard $t$</b> (7990.18 against the skewed $t$'s 7993.03).</p><p>They disagree because the skewed $t$'s extra parameter buys very little. Its log likelihood improves on the nonstandard $t$ by only $-3980.38 - (-3982.99) = <b>2.61</b>$ units.</p><ul><li><b>AIC</b> charges $2$ per parameter. The gain in $-2\\ell$ is about $5.2$, which exceeds the charge of $2$ — so the skewed $t$ wins, narrowly.</li><li><b>BIC</b> charges $\\log n$ per parameter. With $n$ in the thousands, $\\log n \\approx 9$, so the extra parameter costs about $9$ — more than the $5.2$ gained, and the simpler model wins.</li></ul><p>That is the general pattern the handwritten note captures: $\\log n$ exceeds $2$ for any $n$ above $7$, so <b>BIC always penalises complexity more heavily and tends to select smaller models</b>, increasingly so as $n$ grows.</p><p>What to say about the disagreement: it is not a malfunction. The two criteria target different things — AIC aims at predictive performance, BIC at identifying the true model if it is among the candidates and is consistent for that task. A reasonable conclusion here is that the evidence for skewness is <b>weak</b>: both criteria agree the normal is hopeless and that a heavy-tailed model is needed, and they differ only on the marginal fourth parameter.</p>" },
  ],
},
{
  id:"n10", part:"Part 11",
  source:"Part 11: The DEJD Model — pages 5–7 of 14",
  page:[
    {kind:"h", text:"Kou versus Ramezani and Zeng"},
    {kind:"p", text:"Kou's model also has a single Poisson process to model the occurrence of jumps, but when a jump occurs it is an up jump with probability $p$. Ramezani and Zeng (1998) use two independent Poisson processes to model the up jumps and down jumps. As we have seen, the combined process remains a Poisson process. These two modeling approaches are equivalent."},
    {kind:"p", text:"The difference between these authors is in the distribution assumed for the jump sizes. Kou assumes that **on the log scale**, the size of a jump has an exponential distribution. Jumps up have a mean size of $1/\\eta_1$, while jumps down have a mean size of $1/\\eta_2$. Ramezani and Zeng work **on the original price scale**, and assume jumps up are drawn from a Pareto distribution, while down jumps are drawn from a Beta distribution. These jumps **multiply** the current price, hence are additive on the log scale."},
    {kind:"p", text:"The Beta distribution has support $(0,1)$, and prices cannot go negative, so multiplying by a Beta random variable seems like a reasonable model for the down jumps. The Pareto is chosen to have support $(1,\\infty)$. The result is that multiplying by a random variable with this distribution will definitely increase the price."},
    {kind:"fig", text:"A sketch of a Pareto density: zero to the left of a point marked $c$, then a vertical rise at $c$ followed by a long decaying tail to the right."},
    {kind:"hand", text:"Pareto pdf — often used to model tail behavior"},
  ],
  questions:[
    { q:"The notes assert that the two modelling approaches are equivalent. Explain why the combined process in Ramezani and Zeng's formulation remains a Poisson process, and what $p$ corresponds to.",
      model:"<p><b>Superposition.</b> If up jumps arrive as a Poisson process with rate $\\lambda_1$ and down jumps independently as a Poisson process with rate $\\lambda_2$, then the pooled stream of all jumps is itself a Poisson process with rate</p><p>$\\lambda = \\lambda_1 + \\lambda_2.$</p><p>This follows from the properties on the Part 6 page: counts in disjoint intervals are independent in each component process and the components are independent of each other, so the pooled counts inherit both properties; and the sum of independent Poisson$(\\lambda_1 T)$ and Poisson$(\\lambda_2 T)$ counts is Poisson$((\\lambda_1+\\lambda_2)T)$.</p><p>Given that a jump has occurred at some instant, the probability it came from the up-process is</p><p>$p = \\dfrac{\\lambda_1}{\\lambda_1 + \\lambda_2},$</p><p>independently for each jump — which is exactly Kou's \"a jump is an up jump with probability $p$\". So the two descriptions carry the same information: one rate plus a split probability, or two separate rates. That is the sense in which they are equivalent.</p>" },
    { q:"Why are the Pareto and Beta distributions, with the supports given, sensible choices for multiplicative jumps?",
      model:"<p>Because the <b>support of each distribution enforces the economics</b> of the jump it represents, once you remember the jumps <b>multiply</b> the price.</p><ul><li><b>Down jumps, Beta on $(0,1)$.</b> Multiplying $S$ by a number strictly between 0 and 1 always produces a smaller but still <b>strictly positive</b> price. So the jump is guaranteed to be downward, and the price can never be driven to zero or below — which matters because a limited-liability asset price cannot go negative.</li><li><b>Up jumps, Pareto on $(1,\\infty)$.</b> Multiplying by a number greater than 1 definitely increases the price, so the jump is guaranteed to be upward. The Pareto's heavy right tail allows occasional very large upward moves, which is the behaviour being modelled — and as the handwritten note says, the Pareto is a standard choice for tail behaviour.</li></ul><p>Connect it to Kou: taking logs turns multiplication into addition, so these multiplicative jumps become <b>additive</b> on the log scale. A Pareto on $(1,\\infty)$ has a log that is exponential on $(0,\\infty)$ — which is precisely Kou's assumption of exponentially distributed up-jump sizes on the log scale. The two parameterisations are the same model seen in different coordinates.</p>" },
  ],
},
];
