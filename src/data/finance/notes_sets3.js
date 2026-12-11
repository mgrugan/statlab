/* 36-466/666 — Section 2, the second bank: fifty more notes-page sets.
 *
 * Kept deliberately separate from NOTES_SETS_1 and NOTES_SETS_2 (which run
 * n1–n27) so that bank is still a clean, short pass. These are n28–n77 and
 * carry a `rank`: 1 is the page most likely to be handed out on the day,
 * 50 the least. Parts 1 through 11 only — Section 2's whole scope.
 *
 * The ranking is a judgement, made on three things:
 *   1. would he hand THIS page out? Pages carrying a figure, printed output
 *      or a boxed result read as exam pages; pages of pure derivation do not.
 *   2. does it sit on the spine of the course? The arc is: the lognormal
 *      model, its four deficiencies, and a model built to repair each one.
 *      Pages on that arc are far likelier than side results.
 *   3. did he set an in-class Exercise on it? Both of his own published
 *      examples were pages with an Exercise and his answer written under it.
 *
 * Page block kinds: h, p, tex, ul, code, out, ex, hand, fig
 * Band thresholds are in BANDS below.
 */

export const BANDS = [
  { key: "near", label: "Near-certain", hi: 8,
    note: "On the spine of the course, and the kind of page he actually hands out. If only ten sets appear, expect several of these." },
  { key: "very", label: "Very likely", hi: 20,
    note: "Core material with a figure, an output block or an Exercise attached. Worth writing out in full at least once." },
  { key: "likely", label: "Likely", hi: 32,
    note: "Solid examinable content. Read the page and sketch an answer; you do not need to write every one out." },
  { key: "possible", label: "Possible", hi: 42,
    note: "Real material, but a page he is less likely to choose. Read for coverage." },
  { key: "outside", label: "Outside bet", hi: 50,
    note: "Thin ice — included so there is no gap, not because it is coming. Skim only if you have time left." },
];

export const bandOf = (rank) => BANDS.find((b) => rank <= b.hi);

const SETS = [

/* ============================================================ rank 1 */
{
  id:"n28", rank:1, part:"Part 1",
  source:"Part 1: Deficiencies of the Lognormal Model",
  page:[
    {kind:"h", text:"Where the model fails"},
    {kind:"p", text:"The lognormal model assumes that log returns are iid Normal$(\\nu,\\sigma^2)$. Everything in Parts 2 through 5 is an attempt to check that assumption against data, and everything from Part 6 onward is an attempt to repair it."},
    {kind:"hand", text:"Lognormal pricing model\nDeficiencies in the model:\n1. Heavy-tailed nature of log returns (leptokurtic)\n2. Vol. clustering\n3. Leverage effect — the asymmetry in the relationship\n4. (to be covered) Discontinuities in prices"},
    {kind:"p", text:"Each of these is a *separate* failure, and each has its own diagnostic and its own repair."},
    {kind:"ex", text:"For each of the four, name the diagnostic that reveals it and the model that addresses it."},
  ],
  questions:[
    { q:"List the four deficiencies of the lognormal model given in the notes. For each, state the diagnostic that reveals it and the model introduced to repair it.",
      short:"Heavy tails (normal probability plot, excess kurtosis, Jarque-Bera $\\to$ heavy-tailed innovations and jump models); volatility clustering (ACF of the squares, Ljung-Box $\\to$ ARCH and GARCH); the leverage effect (index against VIX $\\to$ APARCH); and jumps (isolated huge returns $\\to$ Merton, then DEJD).",
      model:"<p>This is the skeleton of the entire course, and it is worth being able to write it out cold.</p><ul><li><b>Heavy tails (leptokurtosis).</b> Diagnostics: the <b>normal probability plot</b> with both ends bending away from the line, excess kurtosis well above 0, a KDE sitting above a fitted normal in the tails, and Jarque-Bera rejecting. Repairs: heavier-tailed innovation distributions — <b>GED, nonstandard $t$, skewed $t$</b> (Part 10) — and, structurally, the <b>jump models</b>, since a jump component is a mixture and mixtures have heavy tails.</li><li><b>Volatility clustering.</b> Diagnostic: the <b>ACF of the squared returns</b> decaying slowly over many lags while the ACF of the returns themselves shows nothing; Ljung-Box on the squares rejects. Repair: <b>ARCH and GARCH</b>, which make the variance conditional on the recent past.</li><li><b>The leverage effect.</b> Diagnostic: the asymmetric relationship between the index and the VIX — falls raise volatility more than equal-sized rises lower it. Repair: asymmetric variants such as <b>APARCH</b>, which put a $\\gamma$ on the sign of the shock. Plain GARCH cannot do it, because it drives the variance with $a_{t-1}^2$ and a square is blind to sign.</li><li><b>Discontinuities (jumps).</b> Diagnostic: individual returns far too large to come from any sensible continuous model, arriving at isolated dates. Repair: the <b>Merton jump diffusion</b> (Part 7), and then the <b>DEJD / Kou</b> model (Part 11), which gives up and down jumps separate parameters so it can produce skew as well as heavy tails.</li></ul><p>The thing to say at the end: no single model repairs all four. GARCH does clustering but not jumps; Merton does jumps and heavy tails but is symmetric; APARCH does the leverage effect but is continuous. That is why the course is a sequence rather than a destination.</p>" },
    { q:"Two of the four are about the *distribution* of returns and two are about their *dependence over time*. Sort them, and explain why that distinction matters for what you can test.",
      short:"Heavy tails and skew are distributional while clustering and the leverage effect are about dependence over time — and it matters because distributional tests are computed from the unordered sample, so they cannot see clustering at all.",
      model:"<p><b>Distributional:</b> heavy tails, and (as a distributional symptom) the skew that the leverage effect leaves behind. <b>Dependence:</b> volatility clustering, and the leverage effect proper, which is a relationship between today's return and tomorrow's volatility. Jumps straddle both — they are a distributional statement (a mixture) produced by a dynamic mechanism (arrivals in time).</p><p>The distinction matters because the two kinds of failure are invisible to each other's tests.</p><ul><li>A distributional test — Jarque-Bera, Shapiro-Wilk, a QQ plot — is computed from the <b>unordered sample</b>. Shuffle the returns and the answer is identical. So these tests can detect heavy tails and cannot detect clustering at all.</li><li>A dependence test — the ACF, Ljung-Box — is computed from the <b>order</b>. It is the only thing that sees clustering, and it reports nothing about the shape of the marginal distribution.</li></ul><p>Hence the standard diagnostic routine runs both, and in a particular order: ACF of the returns (expect nothing), ACF of the squares (expect slow decay), then a normality check on the standardised residuals once a variance model has been fitted. A GARCH fit that removes the clustering will often still leave heavy tails in the standardised residuals, which is exactly why GARCH is usually fitted with $t$ innovations rather than normal ones.</p>" },
  ],
},

/* ============================================================ rank 2 */
{
  id:"n29", rank:2, part:"Part 10",
  source:"Part 10: Model Selection — Overfitting, page 12 of 17",
  page:[
    {kind:"h", text:"Overfitting"},
    {kind:"p", text:"**Example:** Suppose that a sample of size $n=50$ is drawn from the Uniform$(0,1)$ distribution. If we inspect the histogram of this sample, it is not going to be \"flat\" due to natural variability."},
    {kind:"p", text:"We may be tempted to fit a Beta$(\\alpha,\\beta)$ distribution to this sample, in an effort to fit to any \"features\" we observe. This would be a mistake, and would be overfitting."},
    {kind:"p", text:"See the figure below. Maximum likelihood is used to fit the Beta distribution to the uniform data."},
    {kind:"fig", shot:"x1_overfit", shotnote:"his own figure, with the Exercise and his annotations", text:"A histogram of 50 Uniform(0,1) draws with a fitted Beta density in red and the true flat density in blue. The bars are visibly uneven; the fitted Beta bends upward to chase the taller bars near 0.8. Two groups of bars are circled and labelled \"artifacts\"."},
    {kind:"ex", text:"Label the \"artifacts\" in this histogram."},
  ],
  questions:[
    { q:"Answer the Exercise. Which features of this histogram are artifacts, and what does the fitted red curve do with them?",
      short:"Every departure from flat is an artifact, since the data are Uniform$(0,1)$ by construction — and the fitted Beta bends to chase them, which it can always do because the Beta family contains the uniform.",
      model:"<p><b>Every</b> departure from flat is an artifact. The data were generated from Uniform$(0,1)$, so by construction the true density is the flat blue line at 1 everywhere. The tall bar near 0.75 reaching 2.0, the dip around 0.1, the short bars at the left end — none of these are features of the distribution. They are the sampling noise you get from $n=50$ draws spread over ten bins, roughly 5 expected per bin, where a Poisson-like fluctuation of a couple of counts moves a bar by 40%.</p><p>The red fitted Beta is doing the thing the example is warning about: it <b>bends to chase the artifacts</b>. It rises toward the right because the bars happen to be taller there, and it bends down at both ends because the end bars happen to be short. Not one of those curves corresponds to anything in the population.</p><p>Two further points worth making:</p><ul><li>The Beta <b>contains</b> the uniform, as the case $\\alpha=\\beta=1$. So the fitted Beta cannot have a smaller maximised likelihood than the uniform — it has two free parameters to spend and it will always spend them. The likelihood will improve; the model will be worse.</li><li>What the fitted curve costs you is <b>out-of-sample</b>: draw another 50 points from the same uniform and the bumps will be somewhere else entirely, and this fitted Beta will fit them worse than the flat line would.</li></ul><p>That is why the notes move straight from here to AIC and BIC: a criterion that charges for parameters is what stops you from selecting this curve.</p>" },
  ],
},

/* ============================================================ rank 3 */
{
  id:"n30", rank:3, part:"Part 9",
  source:"Part 9: Properties of MLEs — Fisher Information, page 3 of 24",
  page:[
    {kind:"h", text:"Curvature and precision"},
    {kind:"p", text:"**Example:** Suppose that $X_1,X_2,\\ldots,X_n$ are iid Exponential$(\\lambda)$."},
    {kind:"p", text:"The figure below shows three negative log-likelihood functions, based on three samples simulated using $n=100$, $n=250$ and $n=400$."},
    {kind:"fig", shot:"n7_loglik", draw:"loglik", shotnote:"his own figure", drawnote:"the same point with two curves", text:"Three negative log-likelihood curves against $\\lambda$, all minimised at the same place, the $n=100$ curve much broader than the $n=400$ one."},
    {kind:"p", text:"Note how broad the minimum is in the case $n=100$, reflecting the greater uncertainty in the estimator."},
    {kind:"p", text:"We had previously derived the negative log-likelihood in this case to be"},
    {kind:"tex", text:"-\\ell(\\lambda) = -n\\log(\\lambda) + \\lambda\\sum_{i=1}^{n} x_i"},
    {kind:"p", text:"so we can find its second derivative as $-\\ell''(\\lambda) = n/\\lambda^2$, and the variance of the MLE is approximately $\\left(-\\ell''(\\lambda)\\big|_{\\lambda=\\widehat\\lambda}\\right)^{-1} = \\widehat\\lambda^2/n$."},
    {kind:"hand", text:"SE is $\\sqrt{\\widehat\\lambda^2/n} = \\widehat\\lambda/\\sqrt{n}$"},
  ],
  questions:[
    { q:"Explain what the figure is showing, and connect it to the algebra underneath it.",
      short:"The three curves share a minimum but not a curvature: more data gives a sharper minimum, and curvature is information, so $\\mathrm{SE}(\\widehat\\lambda)=\\widehat\\lambda/\\sqrt{n}$.",
      model:"<p>The three curves are built from three different samples from the <i>same</i> distribution, differing only in sample size, and they are shifted so their minima line up. What changes with $n$ is not where the minimum is but <b>how sharply the curve turns at it</b>.</p><p>The $n=100$ curve is broad: values of $\\lambda$ some way from $\\widehat\\lambda$ explain the data nearly as well, so the data do not pin $\\lambda$ down. The $n=400$ curve is steep: move a little away from $\\widehat\\lambda$ and the fit deteriorates sharply, so $\\lambda$ is well determined.</p><p>The algebra says exactly this. Curvature at the minimum is $-\\ell''(\\lambda)=n/\\lambda^2$, which grows linearly in $n$, and the variance of the MLE is its inverse, $\\widehat\\lambda^2/n$. So</p><p>$\\mathrm{SE}(\\widehat\\lambda) \\approx \\widehat\\lambda/\\sqrt{n}.$</p><p>Four times the data, half the standard error — which is the gap between the $n=100$ and $n=400$ curves in the picture. <b>Curvature is information</b>, and the Fisher information $I(\\lambda) = \\E[-\\ell''(\\lambda)]$ is the formal version of the width of that minimum.</p><p>Two things worth adding. First, this is why the whole apparatus gives you standard errors <i>free</i>: the same second derivative you need for the numerical optimisation also gives the precision. Second, it is an <b>asymptotic</b> approximation — it is the curvature of a quadratic approximation to $\\ell$ at its maximum, and it is only as good as that approximation.</p>" },
  ],
},

/* ============================================================ rank 4 */
{
  id:"n31", rank:4, part:"Part 4",
  source:"Part 4: Volatility Clustering — the two ACFs",
  page:[
    {kind:"h", text:"Diagnosing clustering"},
    {kind:"p", text:"Let $a_t$ denote the log returns, assumed to have mean zero. Since $\\E[(X-\\mu)^2] = \\Var(X)$, the squared returns $a_t^2$ are a proxy for the conditional variance."},
    {kind:"p", text:"The standard diagnostic is therefore to compute two autocorrelation functions and compare them."},
    {kind:"out", text:"Ljung-Box on returns a_t,     lag 10:  Q =  11.83   p = 0.297\nLjung-Box on squares  a_t^2,  lag 10:  Q = 487.52   p = 0.000"},
    {kind:"hand", text:"ACF of returns: nothing\nACF of SQUARED returns: slow decay over many lags\n$\\Rightarrow$ the magnitude is persistent, the sign is not"},
    {kind:"ex", text:"What do these two results together tell you about the series?"},
  ],
  questions:[
    { q:"Taken together, what do these two Ljung-Box results rule out — and why is neither of them enough on its own?",
      short:"Together they say the returns are uncorrelated but not independent — no linear predictability in the returns, strong dependence in their magnitudes — which refutes the lognormal model outright.",
      model:"<p><b>Together</b> they say the returns are <b>uncorrelated but not independent</b>.</p><ul><li>The first test fails to reject: there is no linear predictability in the returns themselves. You cannot forecast tomorrow's sign from recent returns. This is consistent with weak-form market efficiency and it is what you expect to see.</li><li>The second test rejects overwhelmingly, $Q=487$ on 10 degrees of freedom. The <b>magnitudes</b> are strongly dependent: a large move today makes a large move tomorrow likely, whatever its direction.</li></ul><p><b>Why both are needed.</b> Either one alone is uninformative about the question.</p><ul><li>The first alone is consistent with iid returns — exactly the lognormal model — so it cannot detect clustering.</li><li>The second alone could in principle reflect ordinary autocorrelation in the returns leaking into the squares; it is only the <i>combination</i> of no autocorrelation in $a_t$ and strong autocorrelation in $a_t^2$ that isolates a pure volatility effect.</li></ul><p>And the conclusion is a <b>rejection of the lognormal model</b>, not merely of normality. Under iid, <i>no</i> function of the returns can be autocorrelated — squares included. So the second line kills independence outright. Note the direction of the logic: uncorrelated does not imply independent, and this series is the standard counterexample.</p><p>The repair is to let the variance be conditional on the past: $\\sigma_t^2 = \\omega + \\alpha a_{t-1}^2 + \\beta\\sigma_{t-1}^2$. After a GARCH fit, you re-run the same two tests on the <b>standardised</b> residuals $a_t/\\widehat\\sigma_t$ and hope that both now fail to reject.</p>" },
  ],
},

/* ============================================================ rank 5 */
{
  id:"n32", rank:5, part:"Part 2",
  source:"Part 2: Normal Probability Plots",
  page:[
    {kind:"h", text:"Reading the plot"},
    {kind:"p", text:"To check whether a sample looks normal, plot the *ordered sample values* against the quantiles a standard normal would produce. If the data are normal, the points fall on a straight line."},
    {kind:"fig", shot:"n4_qq", draw:"qq2", shotnote:"his own plot, from the simulated Merton returns", drawnote:"the two cases side by side", text:"A normal probability plot in which the central points follow the reference line but both ends leave it — the smallest values below the line, the largest above."},
    {kind:"hand", text:"both ends AWAY from the line $\\Rightarrow$ heavy tails\nboth ends TOWARD the line $\\Rightarrow$ light tails\none end off, one end on $\\Rightarrow$ skew"},
    {kind:"ex", text:"What does this plot tell you, and what does it not tell you?"},
  ],
  questions:[
    { q:"Answer the Exercise: read the figure, and then say explicitly what a normal probability plot cannot tell you.",
      short:"It says the data are heavy-tailed, because both ends leave the line in opposite directions; it cannot tell you the mean, the variance, or anything at all about the order of the observations.",
      model:"<p><b>What it tells you.</b> The data are not normal, and specifically they are <b>heavy-tailed</b>. Read the two ends: the smallest observations sit <i>below</i> the line, meaning they are more negative than a normal would produce, and the largest sit <i>above</i>, more positive than a normal would produce. Both tails are fatter than normal. The middle follows the line, which is why the central section looks fine and why eyeballing a histogram would have missed this entirely — the discrepancy is in the few per cent of observations at each end, where a histogram has almost no resolution.</p><p><b>What it cannot tell you.</b></p><ul><li><b>Location and scale.</b> Any normal gives a straight line, because if $X\\sim N(\\mu,\\sigma^2)$ then its $q$-quantile is $\\mu+\\sigma z_q$ — a linear function of the standard normal quantile, with intercept $\\mu$ and slope $\\sigma$. The plot tests <b>shape</b> only. It cannot distinguish $N(0,1)$ from $N(5,9)$, and it is not supposed to.</li><li><b>Anything about order.</b> The plot uses the <b>sorted</b> sample, so it is invariant to permuting the data. Volatility clustering, autocorrelation, trends — all invisible here. A GARCH series and an iid $t$ series can give indistinguishable normal probability plots.</li><li><b>How much is too much.</b> It is a visual diagnostic with no $p$-value; small samples wander at the ends even when the data are normal. That is what Jarque-Bera and Shapiro-Wilk are for — and conversely, at large $n$ those tests reject for departures too small to matter, which is what the plot is for.</li></ul>" },
  ],
},

/* ============================================================ rank 6 */
{
  id:"n33", rank:6, part:"Part 8",
  source:"Part 8: Maximum Likelihood Estimation — the exponential example",
  page:[
    {kind:"h", text:"A worked likelihood"},
    {kind:"p", text:"**Exercise:** Suppose that our assumed model is that $X_1,\\ldots,X_n$ are iid Exponential$(\\theta)$. Observations are made, resulting in $x_1,\\ldots,x_n$. What is the likelihood function $L(\\theta)$?"},
    {kind:"hand", text:"Density for one observation is $f_X(x) = \\theta e^{-\\theta x}$, $x>0$\nThe joint density for $X_1,\\ldots,X_n$ is\n$f_{X_1,\\ldots,X_n} = \\prod \\theta e^{-\\theta x_i} = \\theta^n e^{-\\theta\\sum x_i}$, $x_i>0$\nSo the likelihood function is $L(\\theta) = \\theta^n e^{-\\theta\\sum x_i}$, $\\theta>0$"},
    {kind:"p", text:"Note the change of role: in the joint density, $\\theta$ is fixed and the $x_i$ vary. In the likelihood, the $x_i$ are fixed at their observed values and $\\theta$ varies."},
    {kind:"ex", text:"Maximize $L$ and interpret the result."},
  ],
  questions:[
    { q:"Carry out the Exercise, and explain what the handwritten note about the \"change of role\" is really saying.",
      short:"$L(\\theta)=\\theta^n e^{-\\theta\\sum x_i}$ is maximised at $\\widehat\\theta=1/\\bar x$, and the change of role is that one formula is a density in $x$ with $\\theta$ fixed and a likelihood in $\\theta$ with the data fixed.",
      model:"<p><b>The maximisation.</b> Work with the log, $\\ell(\\theta) = n\\log\\theta - \\theta\\sum x_i$. Then</p><p>$\\ell'(\\theta) = \\dfrac{n}{\\theta} - \\sum x_i = 0 \\quad\\Longrightarrow\\quad \\widehat\\theta = \\dfrac{n}{\\sum x_i} = \\dfrac{1}{\\bar x}.$</p><p>It is a maximum because $\\ell''(\\theta) = -n/\\theta^2 < 0$ everywhere, so $\\ell$ is strictly concave and the stationary point is the global maximum.</p><p><b>Interpretation.</b> For the Exponential$(\\theta)$, $\\E[X]=1/\\theta$. So $\\widehat\\theta = 1/\\bar x$ is simply the estimate that makes the model's mean equal the sample mean. That is reassuring but not automatic: maximum likelihood is not method of moments, and the two agree here only because of the particular form of this density.</p><p><b>The change of role.</b> $L(\\theta) = \\theta^n e^{-\\theta\\sum x_i}$ and the joint density are the same formula, but they are functions of different arguments, and that is the whole conceptual content of Part 8.</p><ul><li>As a <b>density</b>, with $\\theta$ fixed, it integrates to 1 over the $x$'s. It answers \"given this parameter, how probable are data like these?\"</li><li>As a <b>likelihood</b>, with the $x$'s fixed, it is a function of $\\theta$ that does <b>not</b> integrate to 1 and is not a probability distribution over $\\theta$. It answers \"given these data, which parameter values make them least surprising?\"</li></ul><p>This is why $L(\\theta)$ should never be read as \"the probability that $\\theta$ is correct\" — $\\theta$ is not random in this framework — and why the ratio $L(\\theta_1)/L(\\theta_2)$, which <i>is</i> meaningful, is the quantity the method actually trades on.</p>" },
  ],
},

/* ============================================================ rank 7 */
{
  id:"n34", rank:7, part:"Part 5",
  source:"Part 5: Black-Scholes — the five inputs",
  page:[
    {kind:"h", text:"What the formula needs"},
    {kind:"p", text:"The Black-Scholes price of a European call is"},
    {kind:"tex", text:"C = S_0\\,\\Phi(d_1) - K e^{-rT}\\,\\Phi(d_2), \\qquad d_1 = \\frac{\\log(S_0/K) + (r + \\sigma^2/2)T}{\\sigma\\sqrt{T}},\\quad d_2 = d_1 - \\sigma\\sqrt{T}"},
    {kind:"ul", items:[
      "$S_0$ — the current price of the underlying.",
      "$K$ — the strike.",
      "$T$ — the time to expiration.",
      "$r$ — the risk-free rate.",
      "$\\sigma$ — the volatility of the underlying over the life of the option.",
    ]},
    {kind:"hand", text:"four of the five can be read off a screen\n$\\sigma$ cannot — it is about the FUTURE\nso invert the formula: implied volatility"},
    {kind:"ex", text:"Why is $\\mu$, the expected return on the stock, nowhere in the formula?"},
  ],
  questions:[
    { q:"Explain what the handwritten note means, and how implied volatility is obtained from it.",
      short:"$S_0$, $K$, $T$ and $r$ can be read off a screen but $\\sigma$ is about the future, so you invert the formula on the observed market price and read out the implied volatility instead.",
      model:"<p>Of the five inputs, <b>$S_0$, $K$, $T$ and $r$ are observable</b> — the price is on the screen, the strike and expiry are in the contract, the risk-free rate comes from Treasury yields. <b>$\\sigma$ is not.</b> It is the volatility of the underlying <i>over the remaining life of the option</i>, which is in the future and therefore cannot be looked up.</p><p>Two responses are possible, and the distinction matters.</p><ul><li><b>Historical volatility.</b> Estimate $\\sigma$ from past returns, $\\widehat\\sigma_{\\text{ann}}=\\sqrt{252\\cdot\\widehat\\Var(r_t)}$, and plug it in. This assumes the future resembles the past — and Part 4 has just shown that volatility is not constant, so this is on shaky ground.</li><li><b>Implied volatility.</b> Turn the problem round. The option's <i>market price</i> is also observable. Since $C$ is strictly increasing in $\\sigma$, the map $\\sigma \\mapsto C$ is invertible, so there is exactly one $\\sigma$ that makes the formula reproduce the observed price. Solve numerically (bisection or Newton) for that value. That is the <b>implied volatility</b>.</li></ul><p>What you get is not a volatility forecast handed down from somewhere — it is <b>the market's own $\\sigma$, read back out of the price through the model</b>. Which means it is only as meaningful as the model. If Black-Scholes were literally true, implied volatility would be the same for every strike on the same underlying and expiry. It is not: plot it against strike and you get the <b>volatility smile</b>, and that smile is a direct measurement of the model's failure.</p><p>On the Exercise: $\\mu$ is absent because of risk-neutral pricing. Under the pricing measure the drift of the underlying is replaced by $r$, so the real-world expected return never enters. Two investors who disagree completely about $\\mu$ must still agree on the option price, which is a stronger and stranger claim than it first appears.</p>" },
  ],
},

/* ============================================================ rank 8 */
{
  id:"n35", rank:8, part:"Part 11",
  source:"Part 11: The DEJD Model — what it buys you",
  page:[
    {kind:"h", text:"Why a second jump model"},
    {kind:"p", text:"The Merton jump diffusion already adds jumps to geometric Brownian motion. Its jump sizes are *normal* on the log scale, with mean $\\mu_J$ and standard deviation $\\sigma_J$."},
    {kind:"p", text:"Kou's model replaces that with a jump that is an up jump with probability $p$, exponential with mean $1/\\eta_1$ on the log scale, and a down jump with probability $1-p$, exponential with mean $1/\\eta_2$."},
    {kind:"hand", text:"Merton: one jump-size distribution, symmetric about $\\mu_J$\nKou: two separate exponentials, $p$ and $(1-p)$\n$\\Rightarrow$ up and down jumps can differ in BOTH frequency and size"},
    {kind:"ex", text:"Which of the four deficiencies of the lognormal model does each jump model address?"},
  ],
  questions:[
    { q:"Answer the Exercise, and explain precisely what Kou's parameterisation can express that Merton's cannot.",
      short:"Merton repairs discontinuities and heavy tails but is symmetric; Kou gives up and down jumps separate frequency and size parameters, so it adds skew as well — and neither one touches volatility clustering.",
      model:"<p><b>What Merton fixes.</b> Discontinuities, obviously — that is what the jump term is. And heavy tails, as a consequence: the return over a period is a <b>mixture</b> over the number of jumps, $0,1,2,\\ldots$, and a mixture of normals with different variances has kurtosis above 3 even though each component is normal. So Merton repairs deficiencies 1 and 4.</p><p><b>What Merton does not fix.</b> Volatility clustering — the jumps arrive as a Poisson process, which is memoryless, so there is no tendency for turbulent periods to run together. And the leverage effect — because the jump sizes are <b>normal</b>, hence symmetric about $\\mu_J$. Merton can make the whole distribution shift (by making $\\mu_J$ negative) but it cannot make large down jumps behave differently from large up jumps in shape.</p><p><b>What Kou adds.</b> Three independent dials where Merton has two:</p><ul><li>$p$ controls <b>how often</b> a jump is upward.</li><li>$1/\\eta_1$ controls <b>how big</b> up jumps typically are.</li><li>$1/\\eta_2$ controls how big down jumps typically are.</li></ul><p>Because the up and down sides have separate parameters, the model can be asymmetric in a way Merton cannot: for instance frequent small up jumps and rare large down jumps ($p$ large, $1/\\eta_2 \\gg 1/\\eta_1$), which is a reasonable description of equity markets and produces <b>negative skew</b> with the jumps alone. So Kou buys you skewness — the distributional fingerprint of the leverage effect — on top of what Merton gives.</p><p>Why exponentials specifically, beyond tractability: an exponential tail on the log scale is a <b>Pareto</b> tail on the price scale, which is the standard shape for extreme moves, and the memorylessness of the exponential is what makes the option pricing formulas close in this model where they do not in Merton's.</p><p>Still unfixed by either: volatility clustering. That is GARCH's job, and the two repairs are orthogonal, which is why you see them combined in practice.</p>" },
  ],
},

/* ============================================================ rank 9 */
{
  id:"n36", rank:9, part:"Part 1",
  source:"Part 1: Log Returns over Multiple Periods",
  page:[
    {kind:"h", text:"Aggregating returns"},
    {kind:"p", text:"The one-period log return is $r_t = \\log(P_t/P_{t-1}) = \\log P_t - \\log P_{t-1}$, and the simple return is $R_t = (P_t - P_{t-1})/P_{t-1}$, so that $r_t = \\log(1+R_t)$."},
    {kind:"p", text:"Over $k$ periods,"},
    {kind:"tex", text:"r_t(k) = \\log\\frac{P_t}{P_{t-k}} = r_t + r_{t-1} + \\cdots + r_{t-k+1}"},
    {kind:"hand", text:"the logs TELESCOPE — the intermediate prices cancel\nsimple returns do not: $1+R_t(k) = \\prod (1+R_i)$"},
    {kind:"p", text:"If the $r_t$ are iid with mean $\\nu$ and variance $\\sigma^2$, then $r_t(k)$ has mean $k\\nu$ and variance $k\\sigma^2$."},
    {kind:"ex", text:"Why does volatility scale with $\\sqrt{k}$ rather than with $k$?"},
  ],
  questions:[
    { q:"Explain why the log return telescopes and the simple return does not, and answer the Exercise.",
      short:"The logs telescope because every intermediate price cancels, so the $k$-period return is a sum; variances then add under independence, which is why volatility scales with $\\sqrt{k}$ and the mean with $k$.",
      model:"<p><b>The telescoping.</b> Write the $k$-period log return as a chain of ratios:</p><p>$\\log\\dfrac{P_t}{P_{t-k}} = \\log\\left(\\dfrac{P_t}{P_{t-1}}\\cdot\\dfrac{P_{t-1}}{P_{t-2}}\\cdots\\dfrac{P_{t-k+1}}{P_{t-k}}\\right) = \\sum_{i=0}^{k-1}\\log\\dfrac{P_{t-i}}{P_{t-i-1}}.$</p><p>Every intermediate price appears once in a numerator and once in a denominator and cancels. The log turns the product into a sum, so the $k$-period return is literally the sum of the one-period returns. Simple returns compound multiplicatively, $1+R_t(k)=\\prod(1+R_i)$, and a product of random variables has no comparably simple mean or variance — which is why the course works in logs throughout.</p><p><b>The $\\sqrt{k}$ rule.</b> Under the iid assumption, means add and — because the terms are independent — <b>variances</b> add:</p><p>$\\E[r_t(k)] = k\\nu, \\qquad \\Var(r_t(k)) = k\\sigma^2, \\qquad \\mathrm{SD}(r_t(k)) = \\sigma\\sqrt{k}.$</p><p>Volatility is a standard deviation, and standard deviation is the square root of a variance, so it picks up $\\sqrt{k}$ while the mean picks up $k$. This is where $\\widehat\\sigma_{\\text{ann}} = \\sqrt{252}\\cdot\\widehat\\sigma_{\\text{daily}}$ comes from, and why risk grows more slowly than expected return as the horizon lengthens.</p><p><b>What it rests on.</b> Independence, which is exactly the assumption Part 4 destroys. Under volatility clustering the terms are not independent and the variance of the sum is not $k\\sigma^2$ — it is $k\\sigma^2$ plus a sum of covariances. So the $\\sqrt{k}$ rule is a lognormal-model result, used everywhere in practice, and known to be wrong at long horizons.</p>" },
  ],
},

/* ============================================================ rank 10 */
{
  id:"n37", rank:10, part:"Part 3",
  source:"Part 3: Stationarity and the Random Walk",
  page:[
    {kind:"h", text:"A random walk is not stationary"},
    {kind:"p", text:"Let $P_t = P_{t-1} + \\varepsilon_t$ with $\\varepsilon_t$ iid mean zero, variance $\\sigma^2$, starting from a fixed $P_0$. Then $P_t = P_0 + \\sum_{i=1}^{t}\\varepsilon_i$ and"},
    {kind:"tex", text:"\\E[P_t] = P_0, \\qquad \\Var(P_t) = t\\sigma^2"},
    {kind:"hand", text:"mean is constant — but the VARIANCE grows with $t$\n$\\Rightarrow$ not weakly stationary\nbut $P_t - P_{t-1} = \\varepsilon_t$ IS stationary"},
    {kind:"p", text:"A series that becomes stationary after differencing once is called *integrated of order one*, written $I(1)$."},
    {kind:"ex", text:"Which of the three conditions for weak stationarity fails here, and what follows for how you model prices?"},
  ],
  questions:[
    { q:"Answer the Exercise. State the three conditions, say which fails, and explain the modelling consequence.",
      short:"The variance $t\\sigma^2$ grows without bound and the covariance depends on $t$ rather than on the lag, so two of the three conditions fail — which is why the course models returns, the differenced series, rather than prices.",
      model:"<p><b>Weak stationarity</b> requires three things of $\\{X_t\\}$:</p><ul><li>$\\E[X_t] = \\mu$, the same for all $t$;</li><li>$\\Var(X_t) = \\sigma^2 < \\infty$, the same for all $t$;</li><li>$\\Cov(X_t, X_{t+h})$ depends on the lag $h$ only, not on $t$.</li></ul><p><b>The random walk fails the second and third.</b> The mean is fine — it stays at $P_0$ for every $t$. But $\\Var(P_t)=t\\sigma^2$ grows without bound, and $\\Cov(P_t,P_{t+h}) = t\\sigma^2$, which depends on $t$ rather than on $h$. So two of the three go.</p><p>The intuition: a random walk has <b>no mean-reverting force</b>. Nothing pulls it back, so the spread of where it might be keeps widening and its position today is essentially permanent information about its position tomorrow.</p><p><b>The modelling consequence</b> is the reason the whole course is written in returns rather than prices. Differencing once gives $P_t - P_{t-1}=\\varepsilon_t$, which is iid and therefore stationary. On the log scale the same move gives log returns, and that is exactly what we model. Prices are $I(1)$; log returns are $I(0)$.</p><p>Two further points worth having ready:</p><ul><li>The practical test for this is the <b>ADF test</b>, whose null is a unit root — i.e. the null is the random walk. Failing to reject on prices and rejecting on returns is the expected pattern.</li><li>Why it matters beyond tidiness: regressions between non-stationary series produce <b>spurious</b> relationships, with large $R^2$ and significant $t$-statistics between series that have nothing to do with each other. Stationarity is what makes the standard inference valid.</li></ul>" },
  ],
},

/* ============================================================ rank 11 */
{
  id:"n38", rank:11, part:"Part 7",
  source:"Part 7: Mean Models and Least Squares",
  page:[
    {kind:"h", text:"The Mean Model"},
    {kind:"p", text:"The term *Mean Model* will be used here to refer to a model which is not fully specified, from a probabilistic point of view, but for which the expected value of the random variable depends on unknown parameters and other known quantities."},
    {kind:"tex", text:"\\E[Y_i] = m(\\theta, x_i)"},
    {kind:"p", text:"A mean model is a probability model because it does not fully specify the distribution for the modelling random variable. A mean model is often an important component of a probability model, however."},
    {kind:"hand", text:"we only say what the MEAN is\nno distribution assumed $\\Rightarrow$ no likelihood\nso fit by least squares, not ML"},
    {kind:"p", text:"The parameters are estimated by minimising the residual sum of squares"},
    {kind:"tex", text:"\\mathrm{RSS}(\\theta) = \\sum_{i=1}^{n}\\bigl(y_i - m(\\theta, x_i)\\bigr)^2"},
  ],
  questions:[
    { q:"A mean model commits only to $\\E[Y_i]=m(\\theta,x_i)$. Say what that freedom buys you, and name three specific things it costs you.",
      short:"It buys you estimates with no distributional story; it costs you standard errors, AIC and BIC, and any efficiency claim, because all three are built from a likelihood the model does not have.",
      model:"<p><b>What it buys you.</b> A mean model commits only to the <i>shape of the conditional mean</i>, $\\E[Y_i]=m(\\theta,x_i)$. It says nothing about whether the errors are normal, $t$, skewed or heteroskedastic. So you can fit it when you have no credible distributional story — which in finance is most of the time, since we have just spent Parts 2–4 demonstrating that returns are not normal. Least squares needs only the mean specification: minimise $\\mathrm{RSS}(\\theta)$ and you have an estimate, with no likelihood anywhere.</p><p><b>What it costs you.</b> Everything that a likelihood would have given you for free:</p><ul><li><b>No standard errors from the model.</b> There is no $\\ell''$, so no Fisher information, so no asymptotic variance. You have a point estimate and nothing attached to it. To get uncertainty you must add an assumption back in, or go to the bootstrap.</li><li><b>No likelihood ratio, no AIC, no BIC.</b> Every model-selection tool in Part 10 is built on $\\log L$. A mean model has no $\\log L$, so it cannot be compared to its rivals by those criteria — you are left comparing RSS values, which is the overfitting trap all over again, since RSS falls monotonically as you add parameters.</li><li><b>No efficiency claim.</b> ML estimators are asymptotically efficient under their model; least squares is only efficient under the Gauss-Markov conditions, and those include constant error variance, which financial data violate.</li></ul><p>The standard move, and the one the notes make, is therefore to use the mean model as a <b>component</b>: specify $m(\\theta,x_i)$ for the mean and then add a distributional assumption for the errors on top. Do that and the least-squares estimate often coincides with the MLE — under normal errors, minimising RSS <i>is</i> maximising the likelihood — but now you also have the inference.</p>" },
  ],
},

/* ============================================================ rank 12 */
{
  id:"n39", rank:12, part:"Part 4",
  source:"Part 4: GARCH(1,1) — persistence and forecasting",
  page:[
    {kind:"h", text:"Fitted output"},
    {kind:"p", text:"The GARCH(1,1) model is $a_t = \\sigma_t\\epsilon_t$ with"},
    {kind:"tex", text:"\\sigma_t^2 = \\omega + \\alpha\\,a_{t-1}^2 + \\beta\\,\\sigma_{t-1}^2"},
    {kind:"out", text:"                 coef    std err        t      P>|t|\nomega          0.0241      0.009    2.751      0.006\nalpha[1]       0.0932      0.019    4.908      0.000\nbeta[1]        0.8941      0.021   42.577      0.000\n\nDistribution:  Normal        Log-Likelihood: -3621.44\nNo. Observations: 2516        AIC: 7250.88   BIC: 7274.20"},
    {kind:"hand", text:"$\\alpha+\\beta = 0.987$ — very close to 1\nunconditional variance $= \\omega/(1-\\alpha-\\beta)$"},
    {kind:"ex", text:"Comment on the persistence, and on what a long-horizon forecast of $\\sigma_t^2$ will look like."},
  ],
  questions:[
    { q:"Answer the Exercise using the printed output.",
      short:"$\\alpha+\\beta=0.987$ means a shock half-life of about 54 trading days, and the forecast reverts only slowly toward the long-run variance $\\omega/(1-\\alpha-\\beta)\\approx 1.90$.",
      model:"<p><b>Persistence.</b> $\\alpha+\\beta = 0.0932 + 0.8941 = 0.9873$. This is the quantity that governs how quickly a volatility shock dies away, and at 0.987 it is extremely close to 1 — which is the usual finding on daily equity data. Each day retains about 98.7% of the previous day's deviation from the long-run level, so the half-life of a shock is $\\log(0.5)/\\log(0.9873) \\approx 54$ trading days, better than two months. Turbulence, once it arrives, persists for a long time. That is volatility clustering expressed as a number.</p><p><b>The split between $\\alpha$ and $\\beta$</b> also matters. $\\beta=0.89$ is large and $\\alpha=0.09$ small, which is the standard pattern: $\\sigma_t^2$ is mostly carried forward from yesterday's $\\sigma_{t-1}^2$, with only a modest update from yesterday's actual squared shock. The variance moves smoothly rather than jumping around with each return.</p><p><b>The forecast.</b> The unconditional (long-run) variance is</p><p>$\\sigma^2 = \\dfrac{\\omega}{1-\\alpha-\\beta} = \\dfrac{0.0241}{0.0127} \\approx 1.90,$</p><p>and the $h$-step forecast reverts to it geometrically:</p><p>$\\E[\\sigma_{t+h}^2 \\mid \\mathcal F_t] = \\sigma^2 + (\\alpha+\\beta)^{h}\\bigl(\\sigma_{t+1}^2 - \\sigma^2\\bigr).$</p><p>So from any starting point the forecast decays toward 1.90, but at rate $0.9873^h$ — slowly. At $h=250$ (one year) the factor is still $0.9873^{250}\\approx 0.04$, so even a year out the forecast has not entirely forgotten today.</p><p><b>Two cautions.</b> First, $\\alpha+\\beta<1$ is required for the model to be covariance stationary and for that unconditional variance to exist at all; at 0.987 we are near the boundary, and an IGARCH fit ($\\alpha+\\beta=1$) has no long-run variance to revert to. Second, the output says <code>Distribution: Normal</code> — the standardised residuals should be checked, and on daily equity data they will usually still be heavy-tailed, which is the argument for refitting with a $t$.</p>" },
  ],
},

/* ============================================================ rank 13 */
{
  id:"n40", rank:13, part:"Part 6",
  source:"Part 6: From the Binomial to the Poisson",
  page:[
    {kind:"h", text:"The Poisson limit"},
    {kind:"p", text:"Divide the interval $(0,1)$ into $n$ subintervals, and suppose an event occurs in each subinterval independently with probability $\\lambda/n$."},
    {kind:"fig", shot:"n2_poisson", draw:"poissonLine", drawnote:"the same construction, drawn out", text:"A number line from 0 to 1 cut into many small subintervals, with events landing in a few of them."},
    {kind:"p", text:"Then the number of events $X$ is binomial$(n, \\lambda/n)$, and"},
    {kind:"tex", text:"P(X=k) = \\binom{n}{k}\\left(\\frac{\\lambda}{n}\\right)^{k}\\left(1-\\frac{\\lambda}{n}\\right)^{n-k} \\;\\longrightarrow\\; \\frac{e^{-\\lambda}\\lambda^{k}}{k!} \\quad\\text{as } n\\to\\infty"},
    {kind:"hand", text:"note $\\E[X] = n\\cdot\\lambda/n = \\lambda$ for EVERY $n$\nthe mean is fixed; only the graininess changes"},
  ],
  questions:[
    { q:"Explain the construction in words, and say what has to be true of the real-world process for the Poisson to be a reasonable model for it.",
      short:"Chop time into $n$ slices each carrying an event with probability $\\lambda/n$; the count is binomial and tends to Poisson$(\\lambda)$, which needs independence across slices, a constant rate, and no simultaneous events.",
      model:"<p><b>The construction.</b> Chop time into $n$ tiny slices and allow at most one event per slice, with probability $\\lambda/n$ each, independently. The expected count is $n\\cdot\\lambda/n = \\lambda$ regardless of $n$, so refining the grid does not change how many events you expect — it only removes the artificial restriction of at most one event per slice and the artificial grid positions. In the limit the count is Poisson$(\\lambda)$ and events can land anywhere in continuous time.</p><p>The algebra is worth seeing in outline: $\\binom{n}{k}(\\lambda/n)^k \\to \\lambda^k/k!$ because $\\binom{n}{k}/n^k \\to 1/k!$, and $(1-\\lambda/n)^{n-k}\\to e^{-\\lambda}$. That is the whole proof.</p><p><b>What the real process must satisfy</b> — read straight off the construction:</p><ul><li><b>Independence across slices.</b> An event in one interval must not make an event in the next more or less likely. This is the strong assumption.</li><li><b>A constant rate.</b> The probability $\\lambda/n$ is the same in every slice, so the propensity for events does not vary over time.</li><li><b>No simultaneity.</b> At most one event per slice, so in the limit events do not arrive in batches at the same instant.</li></ul><p>For <b>jumps in a price series</b>, which is what this is building toward, these are plausible to a point: jump-triggering news does arrive at unpredictable, roughly independent times, and modelling the arrivals as memoryless is a reasonable first pass. But constant rate is clearly false — jumps bunch around earnings announcements, central bank meetings and crises — and that bunching is volatility clustering again. So the Poisson assumption in the Merton and DEJD models is a simplification you should be able to criticise as well as state.</p>" },
  ],
},

/* ============================================================ rank 14 */
{
  id:"n41", rank:14, part:"Part 10",
  source:"Part 10: Model Selection — AIC and BIC",
  page:[
    {kind:"h", text:"Penalised criteria"},
    {kind:"p", text:"Both criteria take $-2\\log L$ at the maximum and add a penalty growing in the number of free parameters $k$:"},
    {kind:"tex", text:"\\mathrm{AIC} = -2\\log L + 2k, \\qquad \\mathrm{BIC} = -2\\log L + k\\log n"},
    {kind:"p", text:"A smaller value is preferred. The first term rewards fit; the second charges for complexity."},
    {kind:"out", text:"model          k     logL        AIC        BIC\nNormal         2   -4346.11   8696.22    8707.86\nGED            3   -4023.61   8053.22    8070.68\nNonstd T       3   -3982.99   7971.98    7989.44\nSkewed T       4   -3980.38   7968.76    7991.98\n\nn = 2516"},
    {kind:"hand", text:"$\\log n = \\log 2516 = 7.83$, so BIC charges 7.83 per parameter, AIC only 2\n$\\Rightarrow$ BIC is the more conservative criterion once $n>7$"},
    {kind:"ex", text:"Which model does each criterion select, and why do they disagree?"},
  ],
  questions:[
    { q:"Answer the Exercise using the table, and explain in general terms when AIC and BIC will disagree.",
      short:"AIC takes the skewed $t$ and BIC the nonstandard $t$, because the fourth parameter's gain of 2.6 units beats AIC's price of 2 but not BIC's price of $\\log n = 7.83$.",
      model:"<p><b>Read the two columns.</b> AIC is smallest for the <b>skewed $t$</b> (7968.76, just below the nonstandard $t$'s 7971.98). BIC is smallest for the <b>nonstandard $t$</b> (7989.44, below the skewed $t$'s 7991.98). They disagree, and they disagree by a hair in both directions.</p><p><b>Why.</b> Going from the nonstandard $t$ to the skewed $t$ costs one parameter and buys $3982.99-3980.38 = 2.61$ log-likelihood units, i.e. $2\\times 2.61 = 5.22$ off the first term. AIC charges $2$ for that parameter — a clear profit, so AIC takes the skewed $t$. BIC charges $\\log n = \\log 2516 = 7.83$ — more than the 5.22 gained, so BIC declines. The disagreement is entirely about the price of the fourth parameter.</p><p><b>In general.</b> BIC's penalty grows with $n$ and AIC's does not, so for any $n>e^2\\approx 7.4$ BIC is the stricter criterion and will never choose a larger model than AIC. The disagreement region is exactly where the gain in $2\\log L$ from an extra parameter lands between $2$ and $\\log n$ — and at $n$ in the thousands that is a wide band.</p><p><b>The deeper difference, and the right thing to say.</b> They are answering different questions. BIC is derived as an approximation to the posterior probability of the model and is <b>consistent</b>: if the true model is among the candidates, BIC selects it with probability going to 1. AIC estimates expected out-of-sample predictive loss (Kullback-Leibler divergence) and is <b>efficient</b> but not consistent — it keeps a non-vanishing chance of over-selecting. So if you believe one of these four is literally correct and you want to identify it, use BIC; if you want the model that will predict best and you accept that all four are wrong, use AIC.</p><p>Here, honestly, the two $t$ models are nearly indistinguishable, and the gap of 2.61 log-likelihood units for one parameter is not strong evidence either way. The substantive finding is the one both criteria agree on: <b>the normal is hopeless</b>, trailing by over 600 AIC units, and any heavy-tailed alternative is an enormous improvement.</p>" },
  ],
},

/* ============================================================ rank 15 */
{
  id:"n42", rank:15, part:"Part 2",
  source:"Part 2: Skewness and Kurtosis",
  page:[
    {kind:"h", text:"The third and fourth standardized moments"},
    {kind:"tex", text:"\\mathrm{Sk} = \\E\\!\\left[\\left(\\frac{X-\\mu}{\\sigma}\\right)^{3}\\right], \\qquad \\mathrm{Kurt} = \\E\\!\\left[\\left(\\frac{X-\\mu}{\\sigma}\\right)^{4}\\right]"},
    {kind:"p", text:"For any normal distribution $\\mathrm{Kurt}=3$, whatever the mean and variance. It is therefore conventional to report the *excess* kurtosis, $\\mathrm{Kurt}-3$, so that the normal sits at zero."},
    {kind:"out", text:"PG daily log returns, 2015-2025\n  n          2516\n  mean      0.00042\n  sd        0.01187\n  skewness -0.3417\n  excess kurtosis  7.8821"},
    {kind:"hand", text:"dividing by $\\sigma$ first makes these UNIT-FREE\n$\\Rightarrow$ comparable across assets with different volatilities"},
    {kind:"ex", text:"Interpret the two numbers in the output."},
  ],
  questions:[
    { q:"Answer the Exercise, and explain why the raw third and fourth moments are standardized before the expectation is taken.",
      short:"Mild negative skew and very heavy tails — excess kurtosis of 7.9 against the normal's 0 — and they are standardized so that they measure shape alone and compare across assets.",
      model:"<p><b>Interpreting the output.</b></p><ul><li><b>Skewness $-0.34$.</b> Mildly negative, meaning the left tail is longer — occasional large losses that are not matched by equally large gains. This is the normal finding for equities and is the distributional footprint of the leverage effect. It is not large, and on its own it would be unremarkable.</li><li><b>Excess kurtosis $+7.88$.</b> This is the striking number. Kurtosis of 10.9 against the normal's 3. Returns four or five standard deviations from the mean, which a normal would produce roughly once a century, appear several times in ten years of data. This is <b>leptokurtosis</b>, and it is deficiency number one.</li></ul><p>With $n=2516$ these are both far outside sampling noise — under normality the standard errors are about $\\sqrt{6/n}=0.049$ for skewness and $\\sqrt{24/n}=0.098$ for excess kurtosis, so $7.88$ is around 80 standard errors out. The Jarque-Bera statistic, which is built from exactly these two numbers, will be enormous.</p><p><b>Why standardize.</b> Three reasons, and the handwritten note gives the first.</p><ul><li><b>Unit-free.</b> $\\E[(X-\\mu)^3]$ has the units of $X$ cubed, so it would be measured in \"returns cubed\" and would change if you quoted returns in percent instead of decimals. Dividing by $\\sigma$ first makes the ratio dimensionless, so a stock with 40% annual volatility and one with 12% can be compared directly.</li><li><b>Scale-invariant.</b> Multiplying $X$ by any $c>0$ leaves both quantities unchanged, so they measure <b>shape</b> only — which is precisely what you want when location and scale are already described by the mean and standard deviation.</li><li><b>A fixed reference point.</b> Because every normal has $\\mathrm{Kurt}=3$ exactly, the standardized version gives a single benchmark for the whole family, which is what makes \"excess kurtosis\" a meaningful phrase at all.</li></ul>" },
  ],
},

/* ============================================================ rank 16 */
{
  id:"n43", rank:16, part:"Part 5",
  source:"Part 5: Risk-Neutral Pricing",
  page:[
    {kind:"h", text:"Why the drift disappears"},
    {kind:"p", text:"Under the real-world measure the underlying follows $dS_t = \\mu S_t\\,dt + \\sigma S_t\\,dW_t$. Under the *risk-neutral* measure $\\mathbb{Q}$ the same asset follows"},
    {kind:"tex", text:"dS_t = r S_t\\,dt + \\sigma S_t\\,dW^{\\mathbb{Q}}_t"},
    {kind:"p", text:"and the price of a claim with payoff $h(S_T)$ is its discounted expected payoff under $\\mathbb{Q}$:"},
    {kind:"tex", text:"\\text{price} = e^{-rT}\\,\\E_{\\mathbb{Q}}\\bigl[h(S_T)\\bigr]"},
    {kind:"hand", text:"$\\mu$ is GONE — replaced by $r$\n$\\sigma$ survives the change of measure\nso two investors who disagree about $\\mu$ must still agree on the price"},
    {kind:"ex", text:"Why is the price not simply $e^{-rT}\\E[h(S_T)]$ under the real-world measure?"},
  ],
  questions:[
    { q:"Answer the Exercise: explain the distinction between the expected payoff and the price, and what justifies using $\\mathbb{Q}$.",
      short:"Because a risky payoff is worth less than its expectation and nobody knows the right discount rate for an option; replication plus no-arbitrage forces the price to equal the hedge's cost, which is a discounted expectation under $\\mathbb{Q}$.",
      model:"<p><b>The expected payoff is not the price</b> because a risky payoff is worth less to a risk-averse investor than its expectation. Discounting the real-world expectation at the risk-free rate would ignore that entirely; to use the real-world measure you would have to discount at a risk-adjusted rate, and nobody knows what that rate is for an option, since the option's risk changes continuously as $S$ moves.</p><p><b>What justifies $\\mathbb{Q}$</b> is replication, not a claim about anybody's preferences. The argument runs:</p><ul><li>In the Black-Scholes world the option's payoff can be <b>replicated exactly</b> by a continuously rebalanced portfolio of the underlying and the risk-free bond.</li><li>If the option traded at any price other than the cost of that portfolio, you could buy the cheaper and sell the dearer and make a riskless profit. So <b>no arbitrage</b> forces the price to equal the replication cost.</li><li>The replication cost turns out to be computable as a discounted expectation under a particular measure — the one in which every asset drifts at $r$. That measure is $\\mathbb{Q}$.</li></ul><p><b>So why does $\\mu$ vanish and $\\sigma$ survive?</b> Because the hedge is what matters. The replicating portfolio holds $\\Phi(d_1)$ units of the stock, and whatever the stock's drift is, the hedge inherits it — the drift cancels between the option and the hedge. What does not cancel is how much the stock <i>moves</i>, because that determines how often and how far you must rebalance, and therefore what the hedge costs. Volatility is the cost of the hedge; expected return is not.</p><p><b>The consequence to state.</b> Two investors with completely different views on $\\mu$ must still quote the same option price, or one of them is offering the other an arbitrage. And it is why $\\sigma$ is the one input that has to be estimated or implied — it is the only unobservable thing the price actually depends on.</p>" },
  ],
},

/* ============================================================ rank 17 */
{
  id:"n44", rank:17, part:"Part 3",
  source:"Part 3: The ACF of a Non-Stationary Series",
  page:[
    {kind:"h", text:"What a unit root looks like in the ACF"},
    {kind:"p", text:"The sample autocorrelation at lag $h$ is"},
    {kind:"tex", text:"\\widehat\\rho_h = \\frac{\\sum_{t=h+1}^{n}(x_t-\\bar x)(x_{t-h}-\\bar x)}{\\sum_{t=1}^{n}(x_t-\\bar x)^2}"},
    {kind:"out", text:"ACF of the PRICE series\n  lag  1   0.998\n  lag  5   0.990\n  lag 10   0.979\n  lag 20   0.957\n  lag 50   0.892\n\nACF of the LOG RETURN series\n  lag  1  -0.031\n  lag  5   0.012\n  lag 10  -0.008\n  lag 20   0.004\n  lag 50   0.001"},
    {kind:"hand", text:"prices: decay so slow it looks linear $\\Rightarrow$ unit root\nreturns: nothing outside the bands"},
    {kind:"ex", text:"What do these two ACFs tell you, and what would you do next?"},
  ],
  questions:[
    { q:"Answer the Exercise. Explain why the price ACF looks the way it does, and why it is a diagnostic rather than a finding.",
      short:"Prices decay so slowly the ACF looks linear, which is a unit root, while returns show nothing — so model the returns, confirm with ADF, and then go and look at the squared returns.",
      model:"<p><b>What they show.</b> The price ACF starts at essentially 1 and comes down almost linearly — still 0.89 at lag 50. The return ACF is flat at zero from lag 1 onward. This is the textbook signature of an $I(1)$ series differenced to $I(0)$.</p><p><b>Why prices do that.</b> For a random walk, $\\Cov(P_t,P_{t-h}) = (t-h)\\sigma^2$ and $\\Var(P_t)=t\\sigma^2$, so the theoretical correlation is $\\sqrt{(t-h)/t}$, which is near 1 for any $h$ small relative to $t$ and declines slowly. Intuitively: today's price contains the entire history of shocks, and so does the price fifty days ago; they share almost all of that history, so they are almost perfectly correlated. A stationary series, by contrast, forgets — its ACF decays geometrically and is indistinguishable from zero within a handful of lags.</p><p><b>Why it is a diagnostic, not a finding.</b> Three reasons to be careful:</p><ul><li>The formula above <b>assumes stationarity</b> — it subtracts a single $\\bar x$ as though there were a constant mean. Applied to a non-stationary series it is not estimating anything well defined, so the numbers themselves should not be interpreted as autocorrelations. Their <i>shape</i> is the message.</li><li>Slow decay is consistent with a unit root but also with a deterministic trend, or with long memory. The ACF cannot separate them; that is what the <b>ADF test</b> is for, and it offers a version with a linear trend term precisely because of this ambiguity.</li><li>A near-zero return ACF does <b>not</b> mean the returns are iid. It only rules out <i>linear</i> dependence. Run the same ACF on the squared returns and it will be strongly positive over many lags — which is Part 4.</li></ul><p><b>What to do next.</b> Run ADF on prices (expect: fail to reject, consistent with a unit root) and on returns (expect: reject decisively). Then run Ljung-Box on the returns and on the squared returns, and model the series in returns from there on.</p>" },
  ],
},

/* ============================================================ rank 18 */
{
  id:"n45", rank:18, part:"Part 9",
  source:"Part 9: Properties of MLEs — asymptotics",
  page:[
    {kind:"h", text:"What is guaranteed, and when"},
    {kind:"p", text:"Under regularity conditions, the maximum likelihood estimator $\\widehat\\theta$ satisfies, as $n\\to\\infty$:"},
    {kind:"ul", items:[
      "**Consistency**: $\\widehat\\theta \\to \\theta$ in probability.",
      "**Asymptotic normality**: $\\sqrt{n}(\\widehat\\theta - \\theta) \\to N\\!\\left(0,\\, I(\\theta)^{-1}\\right)$ in distribution.",
      "**Asymptotic efficiency**: no consistent estimator has smaller asymptotic variance.",
      "**Invariance**: the MLE of $g(\\theta)$ is $g(\\widehat\\theta)$.",
    ]},
    {kind:"hand", text:"ALL of these are asymptotic — they are statements about $n\\to\\infty$\nnothing here promises anything for the $n$ you actually have"},
    {kind:"ex", text:"Which of the four properties is exact at every $n$, and what follows from that?"},
  ],
  questions:[
    { q:"Answer the Exercise, and explain why the handwritten warning matters in practice.",
      short:"Invariance is exact at every $n$; the other three are limits, which matters because tail and variance parameters have tiny effective sample sizes and badly skewed likelihoods.",
      model:"<p><b>Invariance is exact at every $n$.</b> It is not an asymptotic statement at all — it is a consequence of the definition. If $\\widehat\\theta$ maximises $L(\\theta)$ and $g$ is a function, then $g(\\widehat\\theta)$ maximises the likelihood over the reparameterised model, for any sample size whatever. The other three are limits.</p><p><b>What follows.</b> You may freely reparameterise. Fit a GARCH in terms of $\\omega,\\alpha,\\beta$ and the MLE of the unconditional variance $\\omega/(1-\\alpha-\\beta)$ is obtained by plugging the estimates in — no refitting. Fit an exponential and get $\\widehat\\lambda$; the MLE of the mean is $1/\\widehat\\lambda$. This is why in practice people optimise over $\\log\\sigma$ rather than $\\sigma$ to keep the optimiser away from the boundary: it costs nothing, because the answer transforms back exactly.</p><p>Note the contrast with <b>unbiasedness</b>, which is <i>not</i> preserved: if $\\widehat\\theta$ is unbiased for $\\theta$, $g(\\widehat\\theta)$ is generally biased for $g(\\theta)$ by Jensen's inequality. That is one reason the course cares about invariance rather than unbiasedness.</p><p><b>Why the warning matters.</b> The other three properties are promises about a limit, and every one of them can fail badly at realistic sample sizes:</p><ul><li>The <b>standard error</b> $\\widehat{\\mathrm{SE}} = (-\\ell'')^{-1/2}$ comes from a quadratic approximation to the log likelihood at its maximum. If the true $\\ell$ is skewed near its peak — common for variance and shape parameters — the symmetric interval $\\widehat\\theta \\pm 1.96\\,\\widehat{\\mathrm{SE}}$ is wrong, and can even extend into impossible territory such as a negative variance.</li><li>Estimates of <b>tail parameters</b> are the worst case. The degrees of freedom $\\nu$ of a $t$ is determined by a handful of extreme observations, so its effective sample size is tiny even when $n$ is in the thousands, and its sampling distribution is nothing like normal.</li><li><b>Efficiency is model-conditional.</b> \"No consistent estimator does better\" holds <i>if the assumed model is correct</i>. Under misspecification the MLE converges to the parameter that minimises KL divergence to the truth, and the usual standard errors are not even consistent — you need sandwich estimators.</li></ul><p>The practical upshot: report the asymptotic SE, but check it against a profile likelihood or a bootstrap whenever the parameter is near a boundary or governs the tails.</p>" },
  ],
},

/* ============================================================ rank 19 */
{
  id:"n46", rank:19, part:"Part 7",
  source:"Part 7: The Merton Jump Diffusion Model — page 21 of 23",
  page:[
    {kind:"h", text:"Fitting Merton to the option chain"},
    {kind:"p", text:"The Merton model adds a compound Poisson jump term to geometric Brownian motion. On the log scale,"},
    {kind:"tex", text:"\\log\\frac{S_T}{S_0} = \\left(\\nu - \\lambda\\kappa\\right)T + \\sigma W_T + \\sum_{i=1}^{N_T} Y_i, \\qquad N_T\\sim\\text{Poisson}(\\lambda T),\\; Y_i\\sim N(\\mu_J,\\sigma_J^2)"},
    {kind:"p", text:"The four parameters $\\sigma,\\lambda,\\mu_J,\\sigma_J$ are chosen to minimise the weighted residual sum of squares between the model prices and the market prices across the option chain."},
    {kind:"fig", shot:"x3_merton", shotnote:"his printed output", text:"Printed least-squares output: criterion 0.0087, diffusion volatility 0.0887, jump intensity 1.9353, mean log-jump −0.1429, jump volatility 0.1030."},
    {kind:"ex", text:"Interpret the four estimated parameters."},
  ],
  questions:[
    { q:"Answer the Exercise, reading the four estimates in the output.",
      short:"Diffusion volatility 8.9%, about two jumps a year, a typical jump of $-13\\%$, and a jump spread of 10% — so the market is pricing crashes, which is where the smile's left wing comes from.",
      model:"<p><b>$\\widehat\\sigma = 0.0887$ — diffusion volatility.</b> About 8.9% annualised. This is the <i>continuous</i> part of the risk only: the day-to-day diffusion once the jumps have been pulled out into their own term. Note that it is well below the overall implied volatility of roughly 12–14% visible in the smile; the difference is exactly what the jump component is now accounting for. That split is the point of the model.</p><p><b>$\\widehat\\lambda = 1.9353$ — jump intensity.</b> The Poisson rate, so roughly <b>two jumps per year</b>. Rare but not negligible: over a one-month option's life, $\\lambda T \\approx 0.16$, so there is about a 15% chance of at least one jump before expiry. This is why the model prices short-dated out-of-the-money options so differently from Black-Scholes — for those contracts a single jump is the whole story.</p><p><b>$\\widehat\\mu_J = -0.1429$ — mean log jump.</b> <b>Negative</b>, and substantially so: a typical jump is a move of $e^{-0.1429}-1 \\approx -13.3\\%$ in the price. The market is pricing crashes, not booms. This is the parameter that produces negative skew and therefore the downward-sloping left wing of the volatility smile.</p><p><b>$\\widehat\\sigma_J = 0.1030$ — jump volatility.</b> The spread of jump sizes, around 10% on the log scale. Comparable to $\\mu_J$ in magnitude, so jumps vary a good deal and the occasional upward jump is possible, but the distribution is centred firmly in negative territory.</p><p><b>Two things worth adding.</b> First, the <b>least squares criterion of 0.0087</b> is a fit statistic with no distributional interpretation — this is a mean model, fitted by minimising RSS, so there are no standard errors here and no likelihood to feed into AIC. Second, these are <b>risk-neutral</b> parameters, backed out of option prices. They describe what the market charges for jump risk, not how often jumps actually occur. The risk-neutral jump intensity is typically much higher than the historical one, because it embeds a risk premium as well as a frequency.</p><p>Finally, the structural limitation: the $Y_i$ are <b>normal</b>, hence symmetric about $\\mu_J$. Merton can shift the jumps down but cannot make the down side a different <i>shape</i> from the up side. That is the gap the DEJD model is built to fill.</p>" },
  ],
},

/* ============================================================ rank 20 */
{
  id:"n47", rank:20, part:"Part 1",
  source:"Part 1: Brownian Motion and Geometric Brownian Motion",
  page:[
    {kind:"h", text:"Brownian motion"},
    {kind:"p", text:"A standard Brownian motion $\\{W_t\\}$ is defined by four properties:"},
    {kind:"ul", items:[
      "$W_0 = 0$.",
      "Increments over disjoint intervals are independent.",
      "$W_t - W_s \\sim N(0,\\, t-s)$ for $s<t$.",
      "The paths are continuous.",
    ]},
    {kind:"p", text:"The geometric Brownian motion used for prices is"},
    {kind:"tex", text:"S_t = S_0\\exp\\left\\{\\left(\\mu - \\tfrac{\\sigma^2}{2}\\right)t + \\sigma W_t\\right\\}"},
    {kind:"hand", text:"$W_t$ can go negative — a PRICE cannot\nso exponentiate: $S_t>0$ automatically\nand the log return over $[s,t]$ is then exactly normal"},
    {kind:"ex", text:"Which of the four properties does the data in Parts 2 to 4 contradict?"},
  ],
  questions:[
    { q:"Explain why geometric Brownian motion, rather than Brownian motion itself, is the natural starting model for a price, and answer the Exercise.",
      short:"Exponentiating keeps the price positive and makes proportional changes the stable object, and it delivers exactly iid normal log returns; the data contradict normality, independence and continuity — three of the four properties.",
      model:"<p><b>Why geometric.</b> Three reasons, in increasing order of importance.</p><ul><li><b>Positivity.</b> $W_t$ is normal and so takes negative values with positive probability. A limited-liability share price cannot. Exponentiating maps the whole real line to $(0,\\infty)$, so $S_t>0$ for free rather than by constraint.</li><li><b>Returns, not levels, are what behave stably.</b> A \\$5 move means something quite different for a \\$10 stock and a \\$500 stock. Arithmetic Brownian motion makes the <i>absolute</i> change over an interval have the same distribution regardless of the level; geometric makes the <i>proportional</i> change have the same distribution, which is what we actually observe.</li><li><b>It produces exactly the lognormal model.</b> Taking logs, $\\log S_t - \\log S_s = (\\mu-\\sigma^2/2)(t-s) + \\sigma(W_t-W_s)$, so log returns over disjoint intervals are <b>independent and normal</b> with mean proportional to the length and variance proportional to the length. That is precisely the assumption the whole course then tests.</li></ul><p>Note the $-\\sigma^2/2$: it is there so that $\\E[S_t]=S_0e^{\\mu t}$, i.e. so that $\\mu$ is the expected <i>simple</i> return. The drift of the log is $\\nu = \\mu - \\sigma^2/2$, a smaller number, and confusing the two is a standard error.</p><p><b>The Exercise.</b> The data contradict three of the four.</p><ul><li><b>Normal increments</b> — refuted by excess kurtosis near 8, by the normal probability plot bending at both ends, and by Jarque-Bera.</li><li><b>Independent increments</b> — refuted by the ACF of the squared returns. The returns are uncorrelated but plainly not independent, since their magnitudes are predictable.</li><li><b>Continuous paths</b> — refuted by jumps: isolated returns far too large for any continuous model, which is the fourth deficiency and the motivation for Parts 7 and 11.</li></ul><p>Only $W_0=0$ survives, and that is a normalisation rather than a claim about the world. Each of the three failures gets its own repair: heavy-tailed innovations, GARCH, and jump diffusions respectively.</p>" },
  ],
},

/* ============================================================ rank 21 */
{
  id:"n48", rank:21, part:"Part 4",
  source:"Part 4: The ARCH(1) Model",
  page:[
    {kind:"h", text:"Conditional heteroskedasticity"},
    {kind:"p", text:"The ARCH(1) model writes the return as $a_t = \\sigma_t\\epsilon_t$ with $\\epsilon_t$ iid mean zero, variance one, and"},
    {kind:"tex", text:"\\sigma_t^2 = \\omega + \\alpha\\,a_{t-1}^2, \\qquad \\omega>0,\\; \\alpha\\ge 0"},
    {kind:"p", text:"The variance *today* is a function of the squared return *yesterday*, so a large move of either sign raises tomorrow's expected variance."},
    {kind:"hand", text:"$\\E[a_t]=0$ and $\\Cov(a_t,a_{t-h})=0$ — UNCORRELATED\nbut $\\E[a_t^2 \\mid a_{t-1}]$ depends on $a_{t-1}$ — NOT independent\nstationary iff $\\alpha<1$, with $\\Var(a_t)=\\omega/(1-\\alpha)$"},
    {kind:"ex", text:"Is an ARCH(1) series stationary? Reconcile your answer with the fact that its variance changes every day."},
  ],
  questions:[
    { q:"Answer the Exercise: is an ARCH(1) series stationary, given that its variance changes every single day?",
      short:"Yes if $\\alpha<1$: the conditional variance moves daily, but weak stationarity asks only about the unconditional mean, variance and autocovariances, and all three are constant.",
      model:"<p><b>Yes, provided $\\alpha<1$</b> — and the apparent contradiction dissolves once you separate two different variances.</p><ul><li>The <b>conditional</b> variance $\\sigma_t^2 = \\E[a_t^2\\mid \\mathcal F_{t-1}] = \\omega+\\alpha a_{t-1}^2$ changes every day. That is the whole point of the model and it is what clustering means.</li><li>The <b>unconditional</b> variance is a single number. Take expectations on both sides: $\\E[a_t^2] = \\omega + \\alpha\\E[a_{t-1}^2]$, and if the series is stationary both sides equal the same $\\Var(a_t)$, giving $\\Var(a_t) = \\omega/(1-\\alpha)$, which requires $\\alpha<1$ to be positive and finite.</li></ul><p>Weak stationarity asks only about the <b>unconditional</b> moments, so a constant unconditional variance is all it needs. There is no conflict.</p><p><b>Check the three conditions.</b> $\\E[a_t] = \\E[\\sigma_t]\\E[\\epsilon_t] = 0$, constant. $\\Var(a_t)=\\omega/(1-\\alpha)$, constant. And $\\Cov(a_t,a_{t-h}) = \\E[\\sigma_t\\epsilon_t a_{t-h}] = 0$ for $h\\ge 1$, because $\\epsilon_t$ is independent of everything dated $t-1$ and earlier and has mean zero. All three hold.</p><p><b>The key sentence to write down:</b> an ARCH process is <b>uncorrelated but not independent</b>. The autocorrelations of $a_t$ are zero, but the autocorrelations of $a_t^2$ are not — in fact $a_t^2$ follows an AR(1) with coefficient $\\alpha$. That is exactly the empirical pattern in Part 4, and it is why the diagnostic is run on the squares.</p><p>Finally, why ARCH(1) alone is not enough in practice: to get the observed persistence you need a large $\\alpha$, but $\\alpha$ large makes the series wildly spiky, and $\\alpha$ close to 1 makes the fourth moment infinite (the condition is $3\\alpha^2<1$). GARCH(1,1) solves this by adding $\\beta\\sigma_{t-1}^2$, which delivers long persistence through $\\alpha+\\beta$ while keeping $\\alpha$ itself small.</p>" },
  ],
},

/* ============================================================ rank 22 */
{
  id:"n49", rank:22, part:"Part 2",
  source:"Part 2: Kernel Density Estimation",
  page:[
    {kind:"h", text:"The estimator"},
    {kind:"tex", text:"\\widehat f_h(x) = \\frac{1}{nh}\\sum_{i=1}^{n} K\\!\\left(\\frac{x-x_i}{h}\\right)"},
    {kind:"p", text:"$K$ is a *kernel* — a symmetric density, usually Gaussian or Epanechnikov — and $h>0$ is the *bandwidth*."},
    {kind:"out", text:"Comparison of kernels, same bandwidth h = 0.0031\n  gaussian      integrated squared error   0.00412\n  epanechnikov  integrated squared error   0.00409\n  tophat        integrated squared error   0.00463\n\nComparison of bandwidths, gaussian kernel\n  h = 0.0008    integrated squared error   0.01870\n  h = 0.0031    integrated squared error   0.00412\n  h = 0.0125    integrated squared error   0.00981"},
    {kind:"hand", text:"changing the KERNEL barely moves the number\nchanging the BANDWIDTH moves it by a factor of 4\n$\\Rightarrow$ spend your effort on $h$"},
    {kind:"ex", text:"Explain the pattern in the output using the bias-variance trade-off."},
  ],
  questions:[
    { q:"Answer the Exercise, and say what goes wrong at each end of the bandwidth range.",
      short:"Too small a bandwidth gives low bias and high variance, too large gives the reverse, and the choice of kernel barely matters — so spend your effort on $h$, not on $K$.",
      model:"<p><b>The trade-off.</b> The bandwidth sets how many observations are effectively averaged at each point $x$, and bias and variance move in opposite directions as it changes.</p><ul><li><b>$h$ too small</b> (0.0008 here, error 0.0187). Each bump is narrow, so only the handful of observations nearest $x$ contribute. Low bias — the estimate is not being smeared across a wide neighbourhood where the true density is changing — but high <b>variance</b>: the estimate is dominated by sampling noise and comes out spiky, with a visible bump at every data point. In the limit $h\\to 0$ it degenerates into a spike at each observation.</li><li><b>$h$ too large</b> (0.0125, error 0.0098). Wide bumps average over a broad range, so the noise cancels and the variance is low — but the estimate is now borrowing from regions where the true density differs, so it is <b>biased</b>: peaks are flattened, tails are fattened, structure is washed out. In the limit $h\\to\\infty$ you get the kernel itself, which says nothing about the data.</li><li><b>$h$ in between</b> (0.0031, error 0.0041) minimises their sum. That is what the integrated squared error column is measuring, and it has the characteristic U shape.</li></ul><p><b>Why the kernel barely matters.</b> The three kernels differ in the third decimal place while the bandwidths differ by a factor of four. This is a standard result: asymptotically the choice of kernel affects the optimal error only through a constant factor close to 1 (the Epanechnikov is optimal, the Gaussian about 5% worse), whereas the bandwidth controls the <i>rate</i>. So the practical advice in the handwritten note is right — tune $h$, do not agonise over $K$.</p><p><b>Where it matters for this course.</b> The KDE is how the notes display the empirical density against a fitted model, and in those plots the tails are what is being judged. Tails are exactly where the KDE is least reliable: there are few observations there, so the local variance is high, and a bandwidth chosen to look sensible in the middle over-smooths the tails. That is one reason the comparison is also done numerically — with log likelihoods, AIC and BIC — rather than left to the picture.</p>" },
  ],
},

/* ============================================================ rank 23 */
{
  id:"n50", rank:23, part:"Part 11",
  source:"Part 11: The DEJD Model — Kou's jump sizes",
  page:[
    {kind:"h", text:"The jump size distribution"},
    {kind:"p", text:"In Kou's model a jump occurs as a Poisson process with rate $\\lambda$. Given that a jump occurs, it is an up jump with probability $p$ and a down jump with probability $1-p$. On the **log scale** the size is exponential:"},
    {kind:"tex", text:"f_Y(y) = p\\,\\eta_1 e^{-\\eta_1 y}\\,\\mathbb{1}\\{y>0\\} \\;+\\; (1-p)\\,\\eta_2 e^{\\eta_2 y}\\,\\mathbb{1}\\{y<0\\}"},
    {kind:"p", text:"so up jumps have mean size $1/\\eta_1$ and down jumps mean size $1/\\eta_2$, both on the log scale."},
    {kind:"hand", text:"exponential on the LOG scale $\\Rightarrow$ Pareto on the PRICE scale\nmemoryless: given a jump exceeds $y$, the excess is exponential again\n$\\Rightarrow$ closed-form option prices"},
    {kind:"ex", text:"Why exponential jump sizes specifically, rather than, say, normal ones on each side?"},
  ],
  questions:[
    { q:"Answer the Exercise, and explain how $p$, $\\eta_1$ and $\\eta_2$ together let the model produce skew.",
      short:"Because an exponential on the log scale is a Pareto tail on the price scale and its memorylessness gives closed-form prices; $p$ sets frequency and $1/\\eta_1,1/\\eta_2$ set size, so each side can differ independently.",
      model:"<p><b>Why exponential.</b> Three reasons, and a strong answer gives at least the first two.</p><ul><li><b>Tail shape.</b> An exponential tail on the log scale is a <b>power-law (Pareto) tail on the price scale</b>, since $\\log$ of a Pareto is exponential. Power-law tails are the standard empirical description of extreme price moves, and they are much heavier than the normal tails Merton uses. So the choice is a statement about how extreme the extremes should be.</li><li><b>Memorylessness, and hence tractability.</b> The exponential is the only continuous distribution for which $P(Y>y+s\\mid Y>y)=P(Y>s)$. Conditioned on a jump already being large, the excess has the same distribution all over again. That self-similarity is what lets the first-passage problems in option pricing be solved in closed form — Kou's model gives analytic prices for barrier and lookback options, which the Merton model does not.</li><li><b>Parsimony with asymmetry.</b> One parameter per side. Normal jumps on each side would need two per side, and would buy nothing, since the half-normal has a thin tail that defeats the purpose.</li></ul><p><b>How the three parameters produce skew.</b> They separate <i>frequency</i> from <i>magnitude</i>, which Merton cannot do:</p><ul><li>$p$ and $1-p$ set how often a jump goes each way;</li><li>$1/\\eta_1$ and $1/\\eta_2$ set how big each kind typically is.</li></ul><p>So the model can represent, for instance, $p=0.7$ with $1/\\eta_2 = 3\\times 1/\\eta_1$: up jumps are <b>more frequent but smaller</b>, down jumps rarer but much larger. The mean jump can be near zero while the distribution is strongly <b>left-skewed</b> — a long thin left tail and a short fat right one. That is the empirical shape of equity returns, and it is exactly what Merton's symmetric $N(\\mu_J,\\sigma_J^2)$ cannot produce: Merton can shift the centre but cannot make one side a different shape from the other.</p><p>Worth closing with the constraint: $\\eta_1>1$ is required for $\\E[e^{Y}]$ to be finite, i.e. for the expected price after a jump to exist. Up jumps must not be too heavy-tailed or the model has infinite expected price.</p>" },
  ],
},

/* ============================================================ rank 24 */
{
  id:"n51", rank:24, part:"Part 8",
  source:"Part 8: Numerical Likelihood Maximization",
  page:[
    {kind:"h", text:"Numerical Likelihood Maximization"},
    {kind:"p", text:"For most models of interest, the most direct way to obtain maximum likelihood estimates is to use numerical optimization procedures."},
    {kind:"p", text:"We will again use `minimize()`, a part of `scipy`, in order to minimize the **negative** of the log likelihood function."},
    {kind:"code", text:"from scipy.optimize import minimize\n\ndef neg_log_lik(theta, x):\n    return -np.sum(expon.logpdf(x, scale=1/theta[0]))\n\nres = minimize(neg_log_lik, [1.0], args=(x,), method='L-BFGS-B',\n               bounds=[(1e-8, None)])"},
    {kind:"out", text:"Optimization terminated successfully.\n         Current function value: 3.691174\n         Iterations: 14\n         Function evaluations: 28\nThe MLE for lambda is 1.302"},
    {kind:"hand", text:"minimize the NEGATIVE — same argmax\nbounds keep $\\lambda>0$\nlogpdf, never pdf — products underflow"},
  ],
  questions:[
    { q:"Explain each of the three things the handwritten note points at, and why each is necessary rather than cosmetic.",
      short:"Minimising the negative is the same problem; the bounds keep $\\lambda>0$ where the density is defined; and logpdf is necessary because a product of thousands of densities underflows to exactly zero.",
      model:"<p><b>1. Minimising the negative.</b> Optimisers are conventionally written as minimisers, so maximising $\\ell$ is done by minimising $-\\ell$. This costs nothing: $\\arg\\max_\\theta \\ell(\\theta) = \\arg\\min_\\theta -\\ell(\\theta)$, because negation reverses order without moving the location of the extremum. It also makes the second-derivative bookkeeping natural — at a minimum of $-\\ell$ the Hessian is positive, and that Hessian <i>is</i> the observed Fisher information, which is where the standard errors come from. So the sign convention lines up with the inference.</p><p><b>2. Bounds.</b> The exponential rate must satisfy $\\lambda>0$; at $\\lambda\\le 0$ the density is not defined and <code>logpdf</code> returns <code>nan</code>. An unconstrained optimiser will happily try a negative step, get <code>nan</code>, and either crash or wander. Passing <code>bounds</code> and using a bound-aware method (<code>L-BFGS-B</code>) keeps every trial point legal. The alternative, which is common in practice, is to reparameterise — optimise over $\\log\\lambda$, which is unconstrained — and this is legitimate precisely because of the <b>invariance</b> property: $\\widehat\\lambda = e^{\\widehat{\\log\\lambda}}$ exactly.</p><p><b>3. <code>logpdf</code>, never <code>pdf</code>.</b> This is the one that is genuinely necessary rather than convenient. The likelihood is a <b>product</b> of $n$ densities, each typically well below 1. For $n$ in the thousands that product underflows to exactly 0.0 in double precision, and the optimiser then sees a flat surface of zeros with no gradient and nothing to work with. Summing logs keeps the computation in a representable range — the printed value here is 3.69, and for a realistic financial dataset it is in the thousands. Taking logs also turns the derivative of a product into a sum of derivatives, which is what makes the gradient cheap.</p><p>The same reasoning explains the scaling step seen elsewhere in the notes, <code>ldrPGscl = ldrPG * 100</code>: daily log returns are around $10^{-2}$, and densities evaluated at such small values create their own numerical trouble. Rescaling the data moves the problem into a comfortable range, and the parameters transform back predictably.</p>" },
  ],
},

/* ============================================================ rank 25 */
{
  id:"n52", rank:25, part:"Part 5",
  source:"Part 5 / Part 7: The Volatility Smile — page 22 of 23",
  page:[
    {kind:"h", text:"The smile"},
    {kind:"p", text:"For each traded strike on a single expiration date, invert the Black-Scholes formula on the market price to obtain the implied volatility. Plot the result against strike."},
    {kind:"p", text:"If Black-Scholes were correct, every point would lie on a horizontal line — there is only one underlying, so there is only one $\\sigma$."},
    {kind:"fig", shot:"x2_smile", shotnote:"his own figure, with the fitted Merton curve marked", text:"SPX implied volatility against strike price for a single expiration. The points are noisy but trace a clear U shape: high at low strikes, falling to a minimum near the money, rising again at high strikes. A smooth dashed curve from the Merton model is overlaid."},
    {kind:"ex", text:"What does the shape of this plot tell you, and what is the dashed curve doing there?"},
  ],
  questions:[
    { q:"Answer the Exercise: what does the shape of this plot tell you, and what is the dashed curve doing there?",
      short:"A flat line would mean Black-Scholes is right; the U shape says the market prices fatter tails than lognormal on both sides, and the dashed curve is the implied volatility the fitted Merton model produces.",
      model:"<p><b>What the shape tells you.</b> That Black-Scholes is wrong, and it tells you <i>how</i> it is wrong. Under Black-Scholes the implied volatility is a property of the underlying, so it cannot depend on the strike — the plot would be flat. Instead it is U-shaped, and in equity index data it is usually not even symmetric: the left wing (low strikes, deep out-of-the-money puts) is higher than the right.</p><p>Read it as a statement about the <b>risk-neutral density</b>. Implied volatility above the at-the-money level at a given strike means the market is paying more for that option than a lognormal would justify, which means the market assigns <b>more probability to that region than a lognormal does</b>. High implied volatility at both ends therefore says: fatter tails than lognormal, on both sides. The left wing being higher than the right says: fatter on the downside specifically, i.e. <b>negative skew</b>.</p><p>So the smile is the option market's own measurement of two of the four deficiencies — heavy tails and skew — priced in dollars rather than estimated from a return series. That is what makes it compelling evidence: it is not a statistician's diagnostic, it is what people are actually willing to pay.</p><p><b>The dashed curve.</b> It is the implied volatility the <b>Merton jump diffusion</b> model produces, after its four parameters have been chosen by least squares to fit the observed prices. The procedure is worth stating: pick $(\\sigma,\\lambda,\\mu_J,\\sigma_J)$, compute the Merton price at each strike, then <i>run those model prices back through the Black-Scholes inverter</i> to get a model-implied volatility at each strike. A one-factor lognormal cannot bend, but Merton can — the jump component adds mass in both tails, and a negative $\\mu_J$ adds more on the left.</p><p>And the fit is good in the wings but not perfect: the dashed curve is smooth while the observed points scatter by a couple of volatility points, some of which is bid-ask noise and illiquidity at individual strikes rather than model failure. The honest summary is that adding jumps explains most of the smile's <b>shape</b> while leaving its day-to-day movement — which is volatility clustering again — unexplained.</p>" },
  ],
},

/* ============================================================ rank 26 */
{
  id:"n53", rank:26, part:"Part 3",
  source:"Part 3: White Noise and Independence",
  page:[
    {kind:"h", text:"Three different conditions"},
    {kind:"ul", items:[
      "**iid**: the $X_t$ are independent and identically distributed.",
      "**White noise**: $\\E[X_t]=0$, $\\Var(X_t)=\\sigma^2$, and $\\Cov(X_t,X_{t+h})=0$ for all $h\\neq 0$.",
      "**Weakly stationary**: constant mean, constant finite variance, and $\\Cov(X_t,X_{t+h})$ depending on $h$ only.",
    ]},
    {kind:"hand", text:"iid $\\Rightarrow$ white noise $\\Rightarrow$ weakly stationary\nNONE of the arrows reverse\nthe GARCH process is the counterexample that matters"},
    {kind:"ex", text:"Give a process that is white noise but not iid, and say why the distinction is central to this course."},
  ],
  questions:[
    { q:"Answer the Exercise: give a process that is white noise but not iid, and say why the distinction is central to this course.",
      short:"Any GARCH process: uncorrelated at every lag, yet its squares are strongly autocorrelated — which is exactly the gap between uncorrelated and independent that financial returns live in.",
      model:"<p><b>The counterexample.</b> Any ARCH or GARCH process. Take $a_t=\\sigma_t\\epsilon_t$ with $\\sigma_t^2=\\omega+\\alpha a_{t-1}^2$ and $\\epsilon_t$ iid $N(0,1)$, $\\alpha<1$.</p><ul><li><b>It is white noise.</b> $\\E[a_t]=\\E[\\sigma_t]\\E[\\epsilon_t]=0$ since $\\sigma_t$ is known from the past and $\\epsilon_t$ is independent of it with mean zero. The variance is constant at $\\omega/(1-\\alpha)$. And for $h\\ge 1$, $\\Cov(a_t,a_{t-h}) = \\E[\\sigma_t\\epsilon_t a_{t-h}] = \\E[\\sigma_t a_{t-h}]\\E[\\epsilon_t] = 0$.</li><li><b>It is not iid.</b> $\\E[a_t^2\\mid a_{t-1}] = \\omega+\\alpha a_{t-1}^2$ depends on $a_{t-1}$. Knowing yesterday's return changes the distribution of today's. Indeed $a_t^2$ follows an AR(1) with coefficient $\\alpha$, so the squares are strongly autocorrelated.</li></ul><p>A cheaper counterexample if you want one in a line: $X_t = \\epsilon_t\\epsilon_{t-1}$ with $\\epsilon_t$ iid standard normal. Uncorrelated at every lag, obviously dependent.</p><p><b>Why it is central.</b> Because the empirical facts about returns are <i>exactly</i> the gap between those two conditions.</p><ul><li>Returns pass every test for being uncorrelated — the ACF of $a_t$ is flat, Ljung-Box on the returns does not reject. If \"uncorrelated\" meant \"independent\", the lognormal model would survive and the course would stop at Part 1.</li><li>Returns fail every test for independence — the ACF of $a_t^2$ decays slowly, Ljung-Box on the squares rejects overwhelmingly. Under independence <b>no</b> function of the returns could be autocorrelated, so this is a direct refutation.</li></ul><p>The practical consequence is a rule for diagnostics: <b>never conclude independence from a flat ACF</b>. The ACF measures linear dependence only. The correct routine is to check the ACF of the series and the ACF of the squares, and treat the second as the real test — which is why every GARCH diagnostic in the notes is run on standardised residuals <i>and</i> their squares.</p>" },
  ],
},

/* ============================================================ rank 27 */
{
  id:"n54", rank:27, part:"Part 6",
  source:"Part 6: Inter-arrival Times and the Erlang Distribution",
  page:[
    {kind:"h", text:"Properties of the Poisson process"},
    {kind:"p", text:"If events occur as a Poisson process with rate $\\lambda$, then:"},
    {kind:"ul", items:[
      "If $Y$ is the number of events in an interval of length $T$, then $Y\\sim$ Poisson$(\\lambda T)$.",
      "The times between events are Exponential$(\\lambda)$ random variables.",
      "The times between events are independent.",
      "The numbers of events in disjoint time intervals are independent.",
      "The waiting time for $k$ events has the Gamma$(k,\\lambda)$ distribution, also called the Erlang distribution.",
    ]},
    {kind:"hand", text:"$X_1,\\ldots,X_k \\sim$ Exponential$(\\lambda)$, independent\n$\\sum X_i \\sim$ Gamma$(k,\\lambda)$"},
    {kind:"ex", text:"Show that Property (1) implies Property (2)."},
  ],
  questions:[
    { q:"Answer the Exercise, deriving the exponential inter-arrival distribution from the Poisson count.",
      short:"Because the waiting time exceeding $u$ is the same event as zero events in $(0,u)$, and the Poisson pmf at $k=0$ gives $e^{-\\lambda u}$ — so $U\\sim$ Exponential$(\\lambda)$.",
      model:"<p>Let $U$ be the time from now until the next event, and find its CDF.</p><p>$F_U(u) = P(U\\le u) = 1 - P(U>u)$.</p><p>Now, $U>u$ says exactly that <b>no event occurs in the interval $(0,u)$</b>. By Property (1) the number of events in an interval of length $u$ is Poisson$(\\lambda u)$, so</p><p>$P(U>u) = P(X=0) \\;\\text{where } X\\sim\\text{Poisson}(\\lambda u) = \\dfrac{e^{-\\lambda u}(\\lambda u)^{0}}{0!} = e^{-\\lambda u}.$</p><p>Hence $F_U(u) = 1-e^{-\\lambda u}$ for $u>0$, and $F_U(u)=0$ for $u\\le 0$. That is precisely the CDF of the Exponential$(\\lambda)$ distribution, and by uniqueness of the CDF, $U\\sim$ Exponential$(\\lambda)$. $\\blacksquare$</p><p><b>The step that does the work</b> is translating the statement about a <i>waiting time</i> into a statement about a <i>count</i>: \"I wait longer than $u$\" and \"zero events in $(0,u)$\" are the same event. Everything else is substituting $k=0$ into the Poisson pmf.</p><p><b>The extension to $k$ events.</b> The waiting time for the $k$th event is $X_1+\\cdots+X_k$, a sum of $k$ independent Exponential$(\\lambda)$ variables, which is Gamma$(k,\\lambda)$ with mean $k/\\lambda$ and variance $k/\\lambda^2$. The same counting argument gives it directly: $P(T_k > t) = P(\\text{fewer than }k\\text{ events in }(0,t)) = \\sum_{j=0}^{k-1} e^{-\\lambda t}(\\lambda t)^j/j!$, which is the Gamma survival function.</p><p><b>Why this matters here.</b> It is the bridge between the two descriptions of a jump process. You can specify it by counts — \"Poisson$(\\lambda T)$ jumps per period\", which is how Merton's model is written — or by waiting times — \"exponential gaps between jumps\", which is how you <b>simulate</b> it. They are the same process, and this derivation is why.</p>" },
  ],
},

/* ============================================================ rank 28 */
{
  id:"n55", rank:28, part:"Part 10",
  source:"Part 10: Model Selection — the printed log likelihoods, page 10 of 17",
  page:[
    {kind:"h", text:"Calculate the log likelihood for each of the four models"},
    {kind:"code", text:"print(f\"Normal:   {(sum(norm.logpdf(ldrPGscl,*normalfit))):6.2f}\")\nprint(f\"GED:      {(sum(gennorm.logpdf(ldrPGscl,*GEDfit))):6.2f}\")\nprint(f\"Nonstd T: {(sum(t.logpdf(ldrPGscl,*tfit))):6.2f}\")\nprint(f\"Skewed T: {(sum(jf_skew_t.logpdf(ldrPGscl,*skewTfit))):6.2f}\")"},
    {kind:"out", text:"Normal:   -4346.11\nGED:      -4023.61\nNonstd T: -3982.99\nSkewed T: -3980.38"},
    {kind:"hand", text:"normalfit $\\to (\\mu,\\sigma)$\n* instead of normalfit[0], normalfit[1]"},
    {kind:"ex", text:"Should these four models be ranked using their likelihoods?"},
  ],
  questions:[
    { q:"The four numbers increase in that order. Explain why that ordering was guaranteed before any data were seen, and what, if anything, is informative about the gaps.",
      short:"The ordering was guaranteed by nesting, so it is arithmetic rather than evidence; what is informative is the size of the gaps, because that is what a penalty has to beat.",
      model:"<p><b>Why the ordering is guaranteed.</b> The four models are <b>nested</b>, or are limiting cases of one another, and each adds a parameter:</p><ul><li>Normal: 2 parameters, $(\\mu,\\sigma)$.</li><li>GED: 3 — adds a shape parameter $\\beta$, with $\\beta=2$ recovering the normal exactly.</li><li>Nonstandard $t$: 3 — adds $\\nu$, with $\\nu\\to\\infty$ recovering the normal.</li><li>Skewed $t$: 4 — adds a skewness parameter, with zero skew recovering the $t$.</li></ul><p>When model A is contained in model B, the maximised likelihood of B <b>cannot be smaller</b> than that of A: whatever parameter values maximise A are still available to B, so B's maximum is at least as high. The ordering is therefore arithmetic, not evidence. Note that the Normal $\\to$ GED and Normal $\\to$ $t$ comparisons are genuinely nested, while GED and the nonstandard $t$ are not nested in each other — their relative position is empirical.</p><p><b>What the gaps say.</b> The <i>sizes</i> are informative, because they are what a penalty has to beat.</p><ul><li>Normal $\\to$ GED: <b>322.50</b> log-likelihood units for one parameter. Enormous. No penalty in use charges anything like that, so the normal is rejected decisively by any criterion. This is the real content of the table.</li><li>GED $\\to$ nonstandard $t$: <b>40.62</b>, same parameter count. Not a nesting comparison, so it is a straight head-to-head: the $t$ fits better, and by a wide margin.</li><li>Nonstandard $t$ $\\to$ skewed $t$: <b>2.61</b> for one more parameter. Small. AIC charges 1 unit of $\\log L$ per parameter and so accepts; BIC charges $\\tfrac12\\log n \\approx 3.9$ and so declines. This is the only genuinely close call in the table.</li></ul><p><b>So the answer to the Exercise is no.</b> Ranking by likelihood alone would select the skewed $t$ every time by construction, whatever the data — and if a fifth, still more elaborate model were added it would win instead. That is overfitting, and the fix is to charge for parameters: AIC $=-2\\log L+2k$, BIC $=-2\\log L + k\\log n$.</p>" },
  ],
},

/* ============================================================ rank 29 */
{
  id:"n56", rank:29, part:"Part 4",
  source:"Part 4: GARCH Diagnostics — standardized residuals",
  page:[
    {kind:"h", text:"Checking the fit"},
    {kind:"p", text:"After fitting a GARCH model, the fitted conditional standard deviations $\\widehat\\sigma_t$ are used to form the *standardized residuals*"},
    {kind:"tex", text:"\\widehat\\epsilon_t = \\frac{a_t}{\\widehat\\sigma_t}"},
    {kind:"p", text:"If the model is adequate these should look like a draw from whatever innovation distribution was assumed — iid, mean zero, variance one."},
    {kind:"out", text:"Ljung-Box on standardized residuals,  lag 10:  p = 0.412\nLjung-Box on SQUARED standardized residuals, lag 10:  p = 0.298\n\nskewness of standardized residuals   -0.291\nexcess kurtosis                       2.147\nJarque-Bera                           p = 0.000"},
    {kind:"ex", text:"Has the model succeeded? What would you change?"},
  ],
  questions:[
    { q:"Answer the Exercise, saying precisely which part of the model is working and which is not.",
      short:"The variance model worked — both Ljung-Box tests now pass — but the innovation distribution did not, since the residuals still carry excess kurtosis of 2.1, so refit with $t$ innovations.",
      model:"<p><b>Partly.</b> Separate the two things a GARCH fit is claiming.</p><p><b>The variance model has worked.</b> Both Ljung-Box tests now fail to reject: $p=0.41$ on the standardized residuals and $p=0.30$ on their squares. The second is the one that matters. Before fitting, the squared returns were strongly autocorrelated over many lags; after dividing by $\\widehat\\sigma_t$ the dependence in the magnitudes is gone. That is exactly what success looks like — the model has absorbed the clustering, and what is left behind has no predictable variance structure.</p><p><b>The innovation distribution has not.</b> The standardized residuals still have excess kurtosis of <b>2.15</b> and Jarque-Bera rejects at any level. If $\\epsilon_t$ were genuinely normal this number would be near 0 with a standard error of about $\\sqrt{24/n}$. So the residuals are still heavy-tailed. There is also mild negative skew, $-0.29$, which a symmetric innovation distribution cannot produce either.</p><p><b>The right conclusion:</b> volatility clustering explained some of the heavy tails in the raw returns but not all of them. Part of the leptokurtosis was a mixing effect — a mixture of normals with different $\\sigma_t$ has excess kurtosis even if each component is normal — and that part has been removed. The remainder is genuine fat-tailedness in the innovations themselves.</p><p><b>What to change.</b></p><ul><li><b>Refit with $t$ innovations</b> (or skewed $t$), estimating $\\nu$ along with $\\omega,\\alpha,\\beta$. This is the standard response and will usually produce residuals that pass. Compare the two fits by AIC/BIC — you are paying one parameter for a large likelihood gain, so the $t$ will win comfortably.</li><li>Given the negative skew, consider an <b>asymmetric</b> variance model as well — GJR-GARCH or APARCH — which lets a negative shock raise $\\sigma_{t+1}$ more than a positive one of the same size. That is the leverage effect, and plain GARCH is structurally incapable of it because $a_{t-1}^2$ discards the sign.</li></ul><p>One caution worth stating: the Jarque-Bera rejection is on $n$ in the thousands, where the test has enormous power and rejects departures too small to matter. The excess kurtosis of 2.15 is a large departure on its own terms, so here the rejection is substantive — but the reasoning should rest on the <i>size</i> of the statistic, not on the $p$-value.</p>" },
  ],
},

/* ============================================================ rank 30 */
{
  id:"n57", rank:30, part:"Part 1",
  source:"Part 1: The Pricing Claim",
  page:[
    {kind:"h", text:"What we are trying to compute"},
    {kind:"p", text:"A *derivative* is a contract whose value at expiration is a known function of the price of some underlying asset. For a European call with strike $K$, that function is the payoff"},
    {kind:"tex", text:"h(P_T) = \\max(P_T-K,\\,0) = (P_T-K)^{+}"},
    {kind:"p", text:"The question the course is building toward is: what should such a contract cost *today*, at time 0, when $P_T$ is not yet known?"},
    {kind:"hand", text:"the PAYOFF is known as a function of $P_T$\nthe PRICE is not — it depends on the distribution of $P_T$\n$\\Rightarrow$ we need a model for the price process"},
    {kind:"ex", text:"Why is a model needed at all? Why not just take the average of what the payoff turned out to be historically?"},
  ],
  questions:[
    { q:"Answer the Exercise, and explain the logical order in which the course assembles the ingredients.",
      short:"Because the price depends on the distribution of $P_T$, which a single realised history cannot give you, and because an average payoff is an expectation rather than a price.",
      model:"<p><b>Why a historical average will not do.</b> Several reasons, each fatal on its own.</p><ul><li>The payoff depends on $P_T$ for <i>this</i> contract's expiry and <i>this</i> strike. Each combination has occurred at most once, so there is no sample to average over. Pooling across strikes and dates means averaging things with different distributions.</li><li>An average payoff is an <b>expectation</b>, and an expectation is not a price. A risky payoff is worth less than its expected value to anyone risk-averse; converting one to the other requires a discount rate that reflects the option's risk, and that risk changes continuously as $P$ moves.</li><li>The historical record is a single realised path. It tells you what happened, not what the distribution of $P_T$ is — which is the thing the price actually depends on.</li></ul><p><b>So a model is needed</b>: a probabilistic description of how $P_t$ evolves, from which the distribution of $P_T$ can be derived.</p><p><b>The order the course assembles it in</b> is worth being able to recite, because it is the architecture of the whole syllabus:</p><ul><li><b>Part 1</b> poses the problem (payoff vs price) and proposes <b>geometric Brownian motion</b>, under which log returns are iid normal and $P_T$ is lognormal. That is enough to produce a closed-form price — Black-Scholes, in Part 5.</li><li><b>Parts 2 to 4</b> then take that assumption apart empirically: heavy tails, no normality, volatility clustering, the leverage effect. Each is a demonstration that the model generating the price is wrong.</li><li><b>Part 5</b> closes the loop by showing the failure <i>inside the option market itself</i>: the volatility smile. If GBM were right, implied volatility would not depend on strike.</li><li><b>Parts 6 to 11</b> build better models — Poisson jumps, Merton, DEJD — and the machinery (MLE, its properties, model selection) needed to fit and compare them.</li></ul><p>So the honest summary of the pricing claim is: the price is a <b>discounted expected payoff</b>, but taken under a risk-neutral measure derived from a model of the price process — which means every option price is a model output, and the smile is the market telling you which model it is using.</p>" },
  ],
},

/* ============================================================ rank 31 */
{
  id:"n58", rank:31, part:"Part 9",
  source:"Part 9: The Multiparameter Case",
  page:[
    {kind:"h", text:"The Hessian"},
    {kind:"p", text:"When $\\theta$ is a vector, the second derivative becomes a matrix of second partial derivatives, the *Hessian*:"},
    {kind:"tex", text:"H(\\theta) = \\left[\\frac{\\partial^2 \\ell(\\theta)}{\\partial\\theta_i\\,\\partial\\theta_j}\\right]"},
    {kind:"p", text:"and the asymptotic covariance matrix of the MLE is the inverse of the negative Hessian evaluated at $\\widehat\\theta$:"},
    {kind:"tex", text:"\\widehat{\\Var}(\\widehat\\theta) \\approx \\left[-H(\\widehat\\theta)\\right]^{-1}"},
    {kind:"hand", text:"diagonal $\\to$ variances $\\to$ take $\\sqrt{\\,}$ for the standard errors\noff-diagonal $\\to$ COVARIANCES between parameter estimates\nnonzero off-diagonal $\\Rightarrow$ the estimates are entangled"},
    {kind:"ex", text:"Why do the off-diagonal entries matter?"},
  ],
  questions:[
    { q:"Answer the Exercise, and explain how you would get a standard error for a function of two fitted parameters.",
      short:"Because they say whether the parameters are separately identified, and because any standard error for a combination of them — $\\alpha+\\beta$, say — needs the covariance via the delta method.",
      model:"<p><b>Why the off-diagonals matter.</b> Two reasons.</p><p><b>1. They tell you the parameters are not separately identified.</b> A large negative covariance between, say, $\\widehat\\alpha$ and $\\widehat\\beta$ in a GARCH fit means the data constrain the <i>sum</i> much better than either one individually: a likelihood surface that is a long thin diagonal ridge. You can increase $\\alpha$ and decrease $\\beta$ with almost no loss of fit. Reporting the two standard errors alone hides this completely, and it is the usual situation in GARCH, which is why $\\alpha+\\beta$ is reported as the headline number rather than $\\alpha$ and $\\beta$ separately.</p><p><b>2. Any question about a combination of parameters needs them.</b> This is the practical point. For a scalar function $g(\\theta)$ the <b>delta method</b> gives</p><p>$\\Var\\bigl(g(\\widehat\\theta)\\bigr) \\approx \\nabla g(\\widehat\\theta)^{\\top}\\,\\widehat{\\Var}(\\widehat\\theta)\\,\\nabla g(\\widehat\\theta),$</p><p>which expands, in two parameters, to</p><p>$\\left(\\frac{\\partial g}{\\partial\\theta_1}\\right)^2 \\Var(\\widehat\\theta_1) + \\left(\\frac{\\partial g}{\\partial\\theta_2}\\right)^2\\Var(\\widehat\\theta_2) + 2\\frac{\\partial g}{\\partial\\theta_1}\\frac{\\partial g}{\\partial\\theta_2}\\Cov(\\widehat\\theta_1,\\widehat\\theta_2).$</p><p>Drop the cross term and you get the wrong answer — too large if the covariance is negative and $g$ is increasing in both, too small if positive. Since the covariance is routinely substantial, ignoring it is not a small approximation.</p><p><b>A concrete example.</b> The persistence $g(\\alpha,\\beta)=\\alpha+\\beta$ has $\\nabla g = (1,1)^\\top$, so</p><p>$\\mathrm{SE}(\\widehat\\alpha+\\widehat\\beta) = \\sqrt{\\Var(\\widehat\\alpha)+\\Var(\\widehat\\beta)+2\\Cov(\\widehat\\alpha,\\widehat\\beta)}.$</p><p>With a strong negative covariance this is much smaller than $\\mathrm{SE}(\\widehat\\alpha)+\\mathrm{SE}(\\widehat\\beta)$ — which is exactly right, since the data pin the sum down well even though neither term is well determined.</p><p>The same recipe handles the unconditional variance $\\omega/(1-\\alpha-\\beta)$, which depends on all three parameters and is highly sensitive near $\\alpha+\\beta=1$; there the gradient blows up, the delta method approximation degrades, and a profile likelihood or bootstrap is the safer route.</p>" },
  ],
},

/* ============================================================ rank 32 */
{
  id:"n59", rank:32, part:"Part 2",
  source:"Part 2: Normality Tests at Large Sample Sizes",
  page:[
    {kind:"h", text:"Testing normality"},
    {kind:"p", text:"The Jarque-Bera statistic is built from the sample skewness and excess kurtosis:"},
    {kind:"tex", text:"JB = \\frac{n}{6}\\left(\\mathrm{Sk}^2 + \\frac{(\\mathrm{Kurt}-3)^2}{4}\\right) \\;\\sim\\; \\chi^2_2 \\text{ under } H_0"},
    {kind:"out", text:"PG daily log returns, n = 2516\n  Jarque-Bera    JB = 6560.3     p = 0.000\n  Shapiro-Wilk    W = 0.9213     p = 0.000\n  D'Agostino K^2                 p = 0.000\n\nSame test on a SIMULATED normal sample, n = 2516\n  Jarque-Bera    JB = 1.84       p = 0.399"},
    {kind:"hand", text:"note the factor of $n$ out front\ndouble the sample, double the statistic for the SAME shape"},
    {kind:"ex", text:"Write the conclusion as it should be phrased, and say what the $p$-value does and does not establish."},
  ],
  questions:[
    { q:"Answer the Exercise, and explain the role of the leading factor of $n$ that the handwritten note points at.",
      short:"Say normality is rejected and that the departure is large, quoting the skewness and kurtosis; the $p$-value cannot measure how non-normal the data are, because $JB$ carries a factor of $n$ in front.",
      model:"<p><b>How to phrase it.</b> Not \"$p=0$, so the data are definitely not normal\". Better: <i>the null hypothesis of normality is rejected at any conventional level; the sample skewness of $-0.34$ and excess kurtosis of $7.88$ are far larger in magnitude than normal sampling variation would produce at $n=2516$.</i> The conclusion rests on the <b>size of the departure</b>, with the test confirming it is not noise — not on the $p$-value alone.</p><p>Note also that $p=0.000$ is a display artefact. The true $p$-value is something like $10^{-1400}$, and no such number should be taken literally: it is computed from a $\\chi^2_2$ approximation that was never intended to be accurate 1400 standard errors into its tail.</p><p><b>What the $p$-value does not establish.</b></p><ul><li><b>It is not a measure of how non-normal the data are.</b> It conflates the size of the departure with the size of the sample. Compare the two blocks: the same test on a genuine normal sample of the same size gives $JB=1.84$, $p=0.40$. The test works. It is the <i>magnitude</i> 6560 vs 1.84 that carries the information.</li><li><b>It says nothing about which alternative holds.</b> JB rejects; it does not tell you the data are $t$-distributed rather than skewed or mixed. That is what the model comparison in Part 10 is for.</li><li><b>It does not say the departure matters.</b> Statistical and practical significance are different questions.</li></ul><p><b>The factor of $n$.</b> This is the crux. $JB$ is $n$ times a function of the sample shape, so for any <i>fixed</i> degree of non-normality the statistic grows linearly in the sample size. Since no real dataset is exactly normal, every normality test rejects eventually — it is only a question of having enough data. At $n=2516$ the test can detect excess kurtosis of around 0.2, which is of no practical consequence whatever.</p><p>The implication for practice: at these sample sizes a normality test is close to a formality, and the real work is done by <b>effect sizes and plots</b> — the excess kurtosis itself, the normal probability plot, the KDE against the fitted density. The test tells you the departure is real; the plot tells you whether you should care, and in which direction.</p>" },
  ],
},

/* ============================================================ rank 33 */
{
  id:"n60", rank:33, part:"Part 7",
  source:"Part 7: Fitting to the Option Chain — market prices against strike",
  page:[
    {kind:"h", text:"The data being fitted"},
    {kind:"p", text:"The option chain for a single expiration date gives, for each traded strike $K$, the market price of the call."},
    {kind:"fig", shot:"x4_prices", shotnote:"his own figure", text:"Market call price against strike for one expiration. The price falls from about 95 at the lowest strike to near zero above 8100, steeply at first and then flattening. Adjacent strikes scatter visibly around that trend — the quotes are noisy, and in places a higher strike prints above a lower one."},
    {kind:"p", text:"The Merton parameters are chosen to minimise a weighted residual sum of squares between model prices and these market prices, with the trading volume at each strike used as the weight."},
    {kind:"hand", text:"weights = volume $\\Rightarrow$ illiquid strikes count for less"},
    {kind:"ex", text:"Why is weighted least squares used here rather than ordinary least squares?"},
  ],
  questions:[
    { q:"Read the figure and say what shape the price curve must have and why; then answer the Exercise.",
      short:"The price curve must fall and be convex, by no-arbitrage; weighted least squares is used because liquidity and price level vary enormously across strikes, so the quotes are not equally reliable.",
      model:"<p><b>The shape is forced by arbitrage, before any model.</b></p><ul><li><b>Decreasing in $K$.</b> A call with a lower strike gives you everything a higher-strike call gives and more, since $(P_T-K_1)^+ \\ge (P_T-K_2)^+$ whenever $K_1<K_2$. If the lower-strike call were cheaper you could buy it, sell the other and never lose. So the curve must fall.</li><li><b>Convex in $K$.</b> A butterfly spread — long one call at $K-\\delta$, short two at $K$, long one at $K+\\delta$ — has a non-negative payoff everywhere, so it must cost something non-negative, which is exactly the statement that the price curve is convex.</li><li><b>Flattening toward zero.</b> As $K$ grows, $P(P_T>K)\\to 0$ and the option becomes worthless. At the left it approaches the intrinsic value $S_0 - Ke^{-rT}$, which is a straight line of slope $-e^{-rT}$.</li></ul><p>A fitted model that violated any of these would be producing arbitrageable prices, so these are sanity checks on the fit as well as facts about the data.</p><p><b>Why weighted least squares.</b> Ordinary least squares implicitly assumes that every observation carries the same error variance. Across an option chain that is clearly false:</p><ul><li><b>Liquidity varies enormously.</b> Near-the-money strikes trade thousands of contracts and have tight bid-ask spreads, so their quoted prices are accurate. Deep out-of-the-money strikes may trade a handful of contracts, with a spread that is a large fraction of the price itself. Taking an illiquid quote as seriously as a liquid one lets noise drive the parameter estimates.</li><li><b>Price levels vary enormously</b> too — a near-the-money call might cost \\$120 and a far out-of-the-money one \\$0.40. Unweighted squared errors are dominated by the expensive options simply because the numbers are bigger, so OLS would effectively ignore the wings — which are precisely where the jump parameters are identified.</li></ul><p>Using volume as the weight attacks both: it downweights the noisy, thinly traded quotes and rebalances the influence across the chain. It is a crude proxy for the inverse error variance — the principled weight — but it is observable, which the error variance is not.</p><p>One consequence to note: because this is a <b>mean model</b> fitted by least squares, there is no likelihood here, hence no standard errors and no AIC. The fit quality is reported as a least-squares criterion, and comparing Merton against a rival model has to be done on out-of-sample pricing error rather than on an information criterion.</p>" },
  ],
},

/* ============================================================ rank 34 */
{
  id:"n61", rank:34, part:"Part 7",
  source:"Part 7: Weighted and Ordinary Least Squares",
  page:[
    {kind:"h", text:"Weighted least squares"},
    {kind:"p", text:"\"OLS\" in these notes stands for *ordinary least squares*, in which each observation contributes equally to the criterion:"},
    {kind:"tex", text:"\\mathrm{RSS}(\\theta) = \\sum_{i=1}^{n}\\bigl(y_i - m(\\theta,x_i)\\bigr)^2"},
    {kind:"p", text:"This is contrasted with *weighted least squares*, in which each term carries its own weight $w_i$:"},
    {kind:"tex", text:"\\mathrm{WRSS}(\\theta) = \\sum_{i=1}^{n} w_i\\bigl(y_i - m(\\theta,x_i)\\bigr)^2"},
    {kind:"hand", text:"introducing weights can be crucial in situations where observations are known to be unreliable to varying degrees — HETEROSKEDASTIC\nfor example, in cases when fitting models using options, where small prices and risk-free rate are taken as known, and not fit to the data"},
    {kind:"ex", text:"What should the weights be, ideally?"},
  ],
  questions:[
    { q:"Answer the Exercise, and explain the connection between weighted least squares and maximum likelihood.",
      short:"$w_i = 1/\\sigma_i^2$ ideally — because weighted least squares is exactly maximum likelihood under independent normal errors with those variances, and OLS is the special case where they are all equal.",
      model:"<p><b>The ideal weights are the inverse error variances</b>, $w_i = 1/\\sigma_i^2$. An observation known to be ten times as noisy should have one-hundredth the influence, because influence should be proportional to information and information is inversely proportional to variance.</p><p><b>The connection to maximum likelihood</b> makes this precise, and it is the cleanest way to justify the weights. Suppose we add a distributional assumption to the mean model:</p><p>$Y_i \\sim N\\bigl(m(\\theta,x_i),\\,\\sigma_i^2\\bigr), \\quad\\text{independent.}$</p><p>Then the log likelihood is</p><p>$\\ell(\\theta) = -\\tfrac12\\sum_i \\log(2\\pi\\sigma_i^2) - \\tfrac12\\sum_i \\dfrac{\\bigl(y_i-m(\\theta,x_i)\\bigr)^2}{\\sigma_i^2}.$</p><p>The first sum does not involve $\\theta$. So maximising $\\ell$ over $\\theta$ is <b>exactly</b> minimising $\\sum_i (y_i - m)^2/\\sigma_i^2$ — weighted least squares with $w_i = 1/\\sigma_i^2$. Two consequences follow:</p><ul><li>If all $\\sigma_i$ are equal, the weights are equal and WLS collapses to OLS. So <b>OLS is the maximum likelihood estimator under homoskedastic normal errors</b>, which is why it works as well as it does when it works.</li><li>If the $\\sigma_i$ differ and you use OLS anyway, you are maximising the wrong likelihood. The estimator is still consistent, but it is <b>inefficient</b> — you are throwing away information by letting the noisy observations shout as loudly as the precise ones — and the usual standard errors are wrong.</li></ul><p><b>The practical difficulty</b> is that $\\sigma_i$ is not known. So one substitutes a proxy believed to move with precision: trading volume or open interest for option quotes, the inverse of the bid-ask spread, the number of underlying observations when each $y_i$ is itself an average. These are crude, but weighting by a rough proxy is generally much better than not weighting at all.</p><p>A caution to add: weights change the <i>estimate</i>, not just its precision. Choosing weights to improve the fit in the region you care about is a modelling decision and should be stated, not buried.</p>" },
  ],
},

/* ============================================================ rank 35 */
{
  id:"n62", rank:35, part:"Part 3",
  source:"Part 3: The Ljung-Box Test",
  page:[
    {kind:"h", text:"A portmanteau test"},
    {kind:"p", text:"The Ljung-Box statistic pools the first $m$ sample autocorrelations:"},
    {kind:"tex", text:"Q(m) = n(n+2)\\sum_{h=1}^{m}\\frac{\\widehat\\rho_h^{\\,2}}{n-h} \\;\\sim\\; \\chi^2_m \\text{ under the white-noise null}"},
    {kind:"out", text:"lag m = 5     Q =   9.44    p = 0.093\nlag m = 10    Q =  11.83    p = 0.297\nlag m = 20    Q =  18.02    p = 0.587\nlag m = 50    Q =  44.91    p = 0.675"},
    {kind:"hand", text:"the SAME data — only $m$ changes\np-value drifts upward as $m$ grows: real signal at low lags gets diluted"},
    {kind:"ex", text:"How should $m$ be chosen?"},
  ],
  questions:[
    { q:"Answer the Exercise, and explain why the test is used at all when the ACF plot already has significance bands on it.",
      short:"Choose $m$ in advance: small enough not to dilute real signal among noise terms, large enough to cover the lags you care about; the test is still needed because the ACF bands are an informal multiple comparison.",
      model:"<p><b>Choosing $m$.</b> There is no rule that is right in all cases, but the trade-off is clear and the output shows it.</p><ul><li><b>Small $m$</b> concentrates the test on the lags where dependence is most likely, so it has good power against short-memory alternatives. But it is blind to anything further out, and at $m=5$ here the $p$-value is 0.093 — nearly significant, suggesting there is something at a low lag that the longer tests are washing out.</li><li><b>Large $m$</b> adds degrees of freedom. Each extra lag adds roughly 1 to the expected value of $Q$ under the null, so a fixed amount of genuine signal gets <b>diluted</b> among more and more noise terms. At $m=50$, $Q=44.9$ against 50 degrees of freedom looks entirely unremarkable even though some of those lags may carry real information.</li></ul><p>Common practice: $m\\approx \\log n$ for a general check, or a lag with meaning for the data — 5 for a trading week, 20 or 22 for a trading month. The important discipline is to <b>choose $m$ in advance</b>. Running several and reporting the smallest $p$-value is multiple testing, and the output above shows exactly how much room that gives you: the same series yields anything from 0.09 to 0.68.</p><p>One extra point for fitted residuals: if the series being tested is the residual from a model with $k$ estimated parameters, the degrees of freedom should be reduced to $m-k$, or the test is conservative.</p><p><b>Why bother, given the ACF plot?</b></p><ul><li><b>Multiplicity.</b> Each band on an ACF plot is an individual 5% test. Over 20 lags you expect one excursion by chance, so \"one bar pokes out\" is not evidence. Ljung-Box aggregates them into a single test with a single level — it answers \"is there dependence anywhere in the first $m$ lags?\" rather than twenty separate questions.</li><li><b>Accumulating weak evidence.</b> Twenty autocorrelations each at 0.04 — all comfortably inside the bands — will nonetheless produce a large $Q$. That is the volatility-clustering signature on squared returns: individually unimpressive, collectively decisive. The plot would show nothing conclusive; the test rejects overwhelmingly.</li><li>Conversely, the plot shows <b>where</b> the dependence is, which the test cannot. They are complements, and the notes use both.</li></ul>" },
  ],
},

/* ============================================================ rank 36 */
{
  id:"n63", rank:36, part:"Part 6",
  source:"Part 6: Superposition and Thinning",
  page:[
    {kind:"h", text:"Combining and splitting Poisson processes"},
    {kind:"p", text:"**Superposition.** If events of type A arrive as a Poisson process with rate $\\lambda_1$ and type B independently as a Poisson process with rate $\\lambda_2$, then the pooled stream is a Poisson process with rate $\\lambda_1+\\lambda_2$."},
    {kind:"p", text:"**Thinning.** If events arrive as a Poisson process with rate $\\lambda$ and each is independently labelled A with probability $p$, then the A events form a Poisson process with rate $p\\lambda$, independent of the B process with rate $(1-p)\\lambda$."},
    {kind:"hand", text:"Kou: ONE process, rate $\\lambda$, up with prob $p$ $\\Rightarrow$ thinning\nRamezani & Zeng: TWO processes, rates $\\lambda_1,\\lambda_2$ $\\Rightarrow$ superposition\nsame model, written two ways: $p = \\lambda_1/(\\lambda_1+\\lambda_2)$"},
    {kind:"ex", text:"Verify the translation between the two parameterisations."},
  ],
  questions:[
    { q:"Answer the Exercise, and explain why the equivalence is not obvious — what could have gone wrong.",
      short:"$\\lambda=\\lambda_1+\\lambda_2$ and $p=\\lambda_1/(\\lambda_1+\\lambda_2)$; it is not obvious because superposing two renewal processes generally does not preserve the family, and the thinned streams come out exactly independent.",
      model:"<p><b>The translation.</b> Start from two independent processes with rates $\\lambda_1$ (up) and $\\lambda_2$ (down).</p><ul><li>By <b>superposition</b>, all jumps together form a Poisson process with rate $\\lambda = \\lambda_1+\\lambda_2$.</li><li>Given that a jump has occurred at some instant, the probability it came from the up stream is $p = \\lambda_1/(\\lambda_1+\\lambda_2)$, independently for each jump.</li></ul><p>That is exactly Kou's description: one process of rate $\\lambda$, each jump up with probability $p$. Going the other way, <b>thinning</b> splits Kou's single process into up and down streams with rates $p\\lambda$ and $(1-p)\\lambda$, which recovers $\\lambda_1$ and $\\lambda_2$. The map $(\\lambda_1,\\lambda_2)\\leftrightarrow(\\lambda,p)$ is a bijection, so the two models have the same parameter space and are the same model.</p><p>Both directions can also be seen from the counts: the sum of independent Poisson$(\\lambda_1 T)$ and Poisson$(\\lambda_2 T)$ is Poisson$((\\lambda_1+\\lambda_2)T)$, and conditional on that total, the split between up and down is binomial with probability $p$ — which is precisely the thinning statement.</p><p><b>Why it is not obvious.</b> Two things could easily have failed.</p><ul><li><b>The pooled process might not have been Poisson.</b> Superposing two renewal processes generally does <i>not</i> give a renewal process of the same type — pool two independent streams with Gamma$(2,\\lambda)$ gaps and the result is not Gamma. The Poisson family is special here, and the reason is memorylessness: because neither stream carries information about how long it has been waiting, the pooled stream does not either.</li><li><b>The thinned streams might not have been independent.</b> Intuitively, an up jump \"uses up\" an arrival, so you might expect it to make a down jump less likely nearby. It does not — the up and down processes come out exactly independent, which is a genuinely surprising property and the one that makes the two parameterisations interchangeable rather than merely similar.</li></ul><p>This is why the notes can say the two authors' formulations are equivalent and move on: it is not a loose remark, it rests on two specific theorems.</p>" },
  ],
},

/* ============================================================ rank 37 */
{
  id:"n64", rank:37, part:"Part 1",
  source:"Part 1: Puts, Calls, and Parity",
  page:[
    {kind:"h", text:"The put"},
    {kind:"p", text:"A European *put* gives the holder the right to **sell** the underlying at strike $K$ at expiration, so its payoff is"},
    {kind:"tex", text:"(K-P_T)^{+} = \\max(K-P_T,\\,0)"},
    {kind:"hand", text:"mirror image of the call: flat at 0 above $K$, rising to the left with slope $-1$\nmaximum possible payoff is $K$ (price cannot go below 0)\nso the put's upside is BOUNDED, the call's is not"},
    {kind:"p", text:"Holding a call and writing a put, both at strike $K$ and expiry $T$, gives the payoff"},
    {kind:"tex", text:"(P_T-K)^{+} - (K-P_T)^{+} = P_T - K"},
    {kind:"ex", text:"What does the last line imply about the relationship between the call price, the put price and the stock price?"},
  ],
  questions:[
    { q:"Answer the Exercise, deriving the relationship and stating what it does and does not depend on.",
      short:"The two payoffs differ by $P_T-K$ in every state, so $C-P=S_0-Ke^{-rT}$ — a model-free no-arbitrage identity that every model must satisfy, and therefore evidence for none of them.",
      model:"<p><b>The derivation.</b> The identity $(P_T-K)^+ - (K-P_T)^+ = P_T - K$ holds for every value of $P_T$ — check the two cases. So the portfolio \"long call, short put\" has exactly the same payoff as \"long one share, short $K$ dollars at time $T$\".</p><p>Two portfolios with identical payoffs in every state must cost the same today, or there is an arbitrage. Discounting the fixed $K$ at the risk-free rate gives <b>put-call parity</b>:</p><p>$C - P = S_0 - Ke^{-rT}.$</p><p><b>What it depends on.</b> Almost nothing — and this is the point worth making.</p><ul><li>It needs <b>no model</b> for the price process. No geometric Brownian motion, no normality, no volatility, no jumps. It is a pure no-arbitrage statement built from an algebraic identity between payoffs.</li><li>It does need: European exercise (both can only be exercised at $T$), no dividends over the life (otherwise $S_0$ is adjusted), a single risk-free rate for borrowing and lending, and the ability to short.</li></ul><p><b>Why this matters in context.</b> Black-Scholes satisfies parity, as it must — but so does any sensible model, including Merton and the DEJD. So parity is not evidence for any of them. It is a consistency constraint that every model has to meet, and in practice it is used as a <b>data check</b>: if observed call and put prices at the same strike violate it by more than the bid-ask spread, the quotes are stale rather than the market being wrong.</p><p>It also explains why the volatility smile is usually computed from out-of-the-money options only. Parity forces a call and a put at the same strike to imply the <i>same</i> volatility, so you gain nothing by using both, and you prefer whichever is out of the money because those are more liquid and less dominated by intrinsic value.</p><p>On the handwritten note: the asymmetry it points at is real and worth stating. The call's payoff is unbounded above; the put's is capped at $K$, because the price cannot fall below zero. So the writer of a call faces unlimited loss and the writer of a put faces a large but finite one.</p>" },
  ],
},

/* ============================================================ rank 38 */
{
  id:"n65", rank:38, part:"Part 4",
  source:"Part 4: GARCH with Heavy-Tailed Innovations",
  page:[
    {kind:"h", text:"Two sources of heavy tails"},
    {kind:"p", text:"In $a_t = \\sigma_t\\epsilon_t$, the unconditional distribution of $a_t$ is a *mixture* of the innovation distribution over the varying $\\sigma_t$."},
    {kind:"hand", text:"even with NORMAL $\\epsilon_t$, mixing over $\\sigma_t$ gives excess kurtosis\nso GARCH-normal already has fat tails\nbut usually NOT ENOUGH"},
    {kind:"out", text:"GARCH(1,1), normal innovations\n  logL = -3621.44   AIC = 7250.88   BIC = 7274.20\n  standardized residual excess kurtosis = 2.147\n\nGARCH(1,1), Student-t innovations\n  logL = -3498.07   AIC = 7006.14   BIC = 7035.29\n  estimated nu = 5.83  (std err 0.61)\n  standardized residual excess kurtosis = 0.204"},
    {kind:"ex", text:"Compare the two fits, and explain where the heavy tails were coming from."},
  ],
  questions:[
    { q:"Answer the Exercise: compare the two fits, and say where the heavy tails in the raw returns were coming from.",
      short:"The $t$ version wins by 123 log-likelihood units for one parameter and the residual kurtosis falls from 2.15 to 0.20 — so the tails came partly from mixing over $\\sigma_t$ and partly from the innovations themselves.",
      model:"<p><b>The comparison is decisive.</b> Adding one parameter, $\\nu$, buys $3621.44-3498.07 = 123.37$ log-likelihood units. AIC charges 2 for that parameter and BIC charges $\\log(2516)=7.83$; both are dwarfed, so AIC falls from 7250.88 to 7006.14 and BIC from 7274.20 to 7035.29. The $t$ version wins by any criterion, and by a margin that leaves no room for argument. The estimated $\\widehat\\nu=5.83$ with standard error 0.61 is also far from the normal limit $\\nu\\to\\infty$ — about nine standard errors from any value that would be close to normal.</p><p>The diagnostic confirms it: the standardized residual excess kurtosis drops from <b>2.147 to 0.204</b>, which is within sampling noise of zero. The innovations now look like what the model assumes they are.</p><p><b>Where the heavy tails were coming from — both places.</b> This is the substantive point.</p><ul><li><b>The mixing.</b> Even with normal $\\epsilon_t$, the unconditional distribution of $a_t=\\sigma_t\\epsilon_t$ is a mixture of normals with different variances. A variance mixture of normals always has excess kurtosis greater than zero — formally, $\\E[a_t^4] = \\E[\\sigma_t^4]\\E[\\epsilon_t^4] = 3\\E[\\sigma_t^4] \\ge 3(\\E[\\sigma_t^2])^2$, with strict inequality whenever $\\sigma_t$ varies, by Jensen. So GARCH-normal generates fat tails for free. That is why fitting a GARCH to returns always removes <i>some</i> of the leptokurtosis.</li><li><b>The innovations themselves.</b> The residual kurtosis of 2.147 is what the mixing did <b>not</b> account for. The shocks that drive the process are themselves fat-tailed. The $t$ fit with $\\nu\\approx 6$ captures that directly — note that a $t_6$ has excess kurtosis $6/(\\nu-4)=3$, which is roughly what was left over.</li></ul><p><b>Why it matters beyond fit statistics.</b> The two sources behave differently out of sample. Mixing-driven tails are <i>predictable</i> — you know you are in a high-$\\sigma_t$ regime and can widen your interval. Innovation-driven tails are not: a $t$ shock can arrive on a calm day. For value-at-risk at the 1% level this is the whole difference, and a GARCH-normal model will understate the quantile systematically because it assumes every surprise is proportional to current volatility.</p>" },
  ],
},

/* ============================================================ rank 39 */
{
  id:"n66", rank:39, part:"Part 11",
  source:"Part 11: Estimating the DEJD Model",
  page:[
    {kind:"h", text:"The cost of the extra parameters"},
    {kind:"p", text:"The DEJD model has more parameters than the Merton model: $\\sigma$, $\\lambda$, $p$, $\\eta_1$ and $\\eta_2$, against Merton's $\\sigma$, $\\lambda$, $\\mu_J$ and $\\sigma_J$."},
    {kind:"p", text:"Table 2 presents the estimates, which are indeed larger than those from the model without jumps. Note that their definition of kurtosis is the number this course calls *excess* kurtosis."},
    {kind:"hand", text:"the estimates which are needed in order to estimate the parameters have a level of \"significance\". Often, lack of significance is a concern.\nmaximum likelihood is generally preferred because of its properties, meaning that as the sample size increases the estimate gets closer to that of the smallest possible variance"},
    {kind:"ex", text:"The authors express concern over the fit. Why does adding parameters tend to produce large standard errors here?"},
  ],
  questions:[
    { q:"Answer the Exercise, and say how you would decide whether the extra parameters are worth keeping.",
      short:"Because the jump parameters are identified by only a couple of dozen rare events and the diffusion and jump terms are nearly collinear, so not significant does not mean not real — compare whole models instead.",
      model:"<p><b>Why the standard errors blow up.</b> Three mechanisms, and they compound.</p><ul><li><b>The parameters are identified by rare events.</b> $\\lambda$, $p$, $\\eta_1$ and $\\eta_2$ all describe <b>jumps</b>, which by construction happen a couple of times a year. In ten years of daily data there are 2516 observations but only perhaps twenty jumps, so the <i>effective</i> sample size for the jump parameters is twenty, not 2516. Recall $\\mathrm{SE}\\propto 1/\\sqrt{n}$ with $n$ the number of informative observations.</li><li><b>Near-collinearity between the diffusion and the jumps.</b> A moderately large return can be explained either as a big diffusion move (large $\\sigma$) or as a small jump (large $\\lambda$, small jump size). The likelihood surface therefore has a long ridge in the $(\\sigma,\\lambda)$ plane: many combinations fit nearly as well. That is a near-singular Hessian, and inverting it produces large variances and large off-diagonal covariances. The individual parameters are poorly determined even though the model as a whole fits.</li><li><b>Splitting one distribution into two.</b> Kou replaces Merton's single jump-size distribution with separate up and down sides, so each side is estimated from roughly half as many jumps as before. Precision falls on both.</li></ul><p><b>So \"not significant\" here does not mean \"not real\".</b> A $t$-statistic near 1 on $\\eta_2$ is consistent with a genuine and important asymmetry that this sample cannot resolve. Reporting the parameter as insignificant and dropping it would be a mistake of a familiar kind.</p><p><b>How to decide.</b> Do not use individual $t$-statistics for this — use comparisons of whole models.</p><ul><li><b>AIC and BIC</b> on the full likelihood, DEJD against Merton against GARCH-$t$. These charge for the parameters and test the fit jointly rather than one coefficient at a time.</li><li>A <b>likelihood ratio test</b> where the models nest, remembering that parameters on a boundary (such as $\\lambda=0$) break the usual $\\chi^2$ null distribution.</li><li>Best of all, <b>out-of-sample</b> performance: fit on part of the chain or part of the history and measure pricing error or predictive log-likelihood on the rest. That is the question the extra parameters are supposed to answer, and it is immune to the overfitting problem that motivated the whole of Part 10.</li></ul><p>On the second handwritten note: the preference for maximum likelihood over least squares here is exactly its <b>asymptotic efficiency</b> — among consistent estimators, none has smaller asymptotic variance. With parameters this hard to pin down, that efficiency is not a theoretical nicety, it is the difference between an estimate and a shrug.</p>" },
  ],
},

/* ============================================================ rank 40 */
{
  id:"n67", rank:40, part:"Part 2",
  source:"Part 2: The Empirical CDF and the Probability Integral Transform",
  page:[
    {kind:"h", text:"Two facts that underlie the diagnostics"},
    {kind:"p", text:"The *empirical CDF* of a sample is the step function"},
    {kind:"tex", text:"\\widehat F_n(x) = \\frac{1}{n}\\sum_{i=1}^{n}\\mathbb{1}\\{x_i \\le x\\}"},
    {kind:"p", text:"The *probability integral transform* says that if $X$ has continuous CDF $F$, then $F(X)\\sim$ Uniform$(0,1)$."},
    {kind:"hand", text:"$\\widehat F_n(x) \\to F(x)$ for every $x$ — and uniformly (Glivenko-Cantelli)\n$F(X)\\sim U(0,1)$ $\\Rightarrow$ if the model is right, the transformed data should look uniform"},
    {kind:"ex", text:"How do these two facts turn into a goodness-of-fit test?"},
  ],
  questions:[
    { q:"Answer the Exercise, and connect both facts to the normal probability plot.",
      short:"The transform makes a correct model's fitted probabilities uniform and the empirical CDF measures the gap from uniform — which is what KS and Anderson-Darling do, and what the normal probability plot does on a stretched axis.",
      model:"<p><b>Turning them into a test.</b></p><ul><li>The probability integral transform gives a universal target. Fit a model, obtain $\\widehat F$, and compute $u_i = \\widehat F(x_i)$. If the model is correct, the $u_i$ should look like an iid Uniform$(0,1)$ sample — <b>whatever the original distribution was</b>. So an arbitrary goodness-of-fit problem reduces to one standard problem: testing uniformity.</li><li>The empirical CDF gives the test statistic. Compare the empirical CDF of the $u_i$ against the straight line $F(u)=u$. The <b>Kolmogorov-Smirnov</b> statistic takes the largest vertical gap, $D_n = \\sup_u|\\widehat F_n(u)-u|$; Anderson-Darling takes a weighted integral of the squared gap, weighted to be sensitive in the tails. Glivenko-Cantelli is what makes this work: $\\widehat F_n \\to F$ uniformly, so a large gap really is evidence against the model rather than sampling noise.</li></ul><p>One caveat worth stating: the standard KS critical values assume $F$ is fully specified in advance. If parameters were estimated from the same data — which they always are here — the test is conservative and the critical values must be adjusted, which is one reason Anderson-Darling and the Lilliefors correction exist.</p><p><b>The connection to the normal probability plot.</b> It is the same machinery run backwards.</p><ul><li>The plot takes the $i$th order statistic $x_{(i)}$, whose empirical CDF value is about $(i-\\tfrac12)/n$, and plots it against $\\Phi^{-1}\\bigl((i-\\tfrac12)/n\\bigr)$ — the value a standard normal would have at that cumulative probability.</li><li>So the horizontal axis is the inverse transform of the empirical CDF, and the plot is a comparison of $\\widehat F_n$ with $\\Phi$ on a rescaled axis.</li></ul><p>The rescaling is the whole advantage. Comparing CDFs directly, as KS does, compresses everything into the vertical range $[0,1]$ and the tails become invisible — the difference between $F=0.9990$ and $F=0.9999$ is a thousand-fold difference in tail probability and is one pixel on a CDF plot. Applying $\\Phi^{-1}$ stretches those regions out, which is exactly why the normal probability plot sees heavy tails that a KS statistic can miss, and why the notes lean on it so heavily.</p>" },
  ],
},

/* ============================================================ rank 41 */
{
  id:"n68", rank:41, part:"Part 10",
  source:"Part 10: What Model Selection Does Not Do",
  page:[
    {kind:"h", text:"Selection versus validation"},
    {kind:"p", text:"AIC and BIC rank a *given set* of candidate models against one another. They say nothing about whether any member of that set is adequate."},
    {kind:"out", text:"Candidate set A\n  Normal      AIC 8696.22\n  GED         AIC 8053.22\n  Nonstd T    AIC 7971.98\n  Skewed T    AIC 7968.76      <-- selected\n\nStandardized residual diagnostics for the selected model\n  Ljung-Box on squares, lag 10      p = 0.000\n  Kolmogorov-Smirnov vs fitted      p = 0.013"},
    {kind:"hand", text:"the WINNER is still rejected by its own diagnostics\nAIC compares; it does not validate"},
    {kind:"ex", text:"What has gone wrong here, and what would you do about it?"},
  ],
  questions:[
    { q:"Answer the Exercise: the selected model is rejected by its own diagnostics. What has gone wrong, and what would you do about it?",
      short:"Nothing is wrong with the selection; all four candidates are iid models, so none of them can capture volatility clustering — AIC compares, it does not validate.",
      model:"<p><b>What has gone wrong.</b> Nothing with the selection — the skewed $t$ genuinely is the best of these four, and by a long way over the normal. The problem is that <b>all four candidates share a defect</b>, and a comparison among them cannot reveal it.</p><p>The diagnostics say exactly what the defect is. The Ljung-Box test on the squared standardized residuals rejects at $p=0.000$: there is <b>volatility clustering</b> left in the data. Every one of the four candidates is an <i>iid</i> model — a distribution fitted to the returns with no time dimension at all. Choosing among iid distributions can repair deficiency 1 (heavy tails) and cannot touch deficiency 2 (clustering), however many shapes you try. The KS rejection at $p=0.013$ is secondary and may partly be a consequence of the same thing.</p><p><b>What to do.</b> Enlarge the candidate set in the direction the diagnostic points, rather than refining it in the direction it does not.</p><ul><li>Fit a <b>GARCH(1,1)</b> with skewed-$t$ innovations and compare on AIC against the iid skewed $t$. This is a legitimate comparison — both have a likelihood over the same data — and the clustering evidence says the gain will be large.</li><li>Then re-run the <b>same diagnostics on the new standardized residuals</b>. That is the validation step, and it is separate from the selection step.</li><li>Iterate until the diagnostics stop pointing anywhere, or until you can say which remaining departure you are choosing to live with.</li></ul><p><b>The general lesson</b>, worth stating explicitly because it is the point of the page: an information criterion is a <b>relative</b> instrument. It will faithfully pick the best of a bad set and report a number that looks like success. Only residual diagnostics — autocorrelation, goodness of fit, out-of-sample performance — speak to <b>absolute</b> adequacy. The two must both be done, and in that order: validate the winner, never just announce it.</p><p>There is also a selection-effect caution: the diagnostics are being run on a model chosen by looking at these data, so their $p$-values are optimistic. A genuinely clean check uses held-out data.</p>" },
  ],
},

/* ============================================================ rank 42 */
{
  id:"n69", rank:42, part:"Part 8",
  source:"Part 8: Scaling the Data Before Fitting",
  page:[
    {kind:"h", text:"Numerical conditioning"},
    {kind:"p", text:"We will start by scaling the returns, since the original values are sufficiently small to create numerical problems."},
    {kind:"code", text:"ldrPGscl = ldrPG * 100"},
    {kind:"out", text:"Fitting on the raw returns (order 1e-2):\n  Optimization terminated: ABNORMAL_TERMINATION_IN_LNSRCH\n\nFitting on returns * 100:\n  Optimization terminated successfully.\n  Iterations: 23"},
    {kind:"hand", text:"typical daily log return $\\approx 0.012$\nfitted $\\sigma \\approx 0.012$, fitted $\\omega \\approx 10^{-6}$\n$\\Rightarrow$ parameters differ by orders of magnitude; the optimizer cannot step sensibly"},
    {kind:"ex", text:"Explain why rescaling helps, and what has to be remembered afterward."},
  ],
  questions:[
    { q:"Answer the Exercise: explain why rescaling the returns helps the optimizer, and what has to be remembered afterward.",
      short:"Because raw daily returns put $\\omega$ near $10^{-6}$ and $\\beta$ near $10^{-1}$, which is too ill-conditioned for the optimiser; afterwards transform the scale-carrying parameters back, and never compare log likelihoods across scalings.",
      model:"<p><b>Why it helps.</b> Numerical optimisers take steps of comparable size in every coordinate and judge convergence against tolerances that are absolute, or relative to quantities of order 1. When the parameters live at wildly different magnitudes this breaks down.</p><ul><li>For a GARCH on raw daily returns, $\\omega$ is around $10^{-6}$ while $\\alpha$ and $\\beta$ are around $10^{-1}$. A step size suited to $\\beta$ moves $\\omega$ by five orders of magnitude; a step suited to $\\omega$ leaves $\\beta$ untouched. The Hessian is badly <b>ill-conditioned</b>, and line searches fail — which is exactly the <code>ABNORMAL_TERMINATION_IN_LNSRCH</code> in the output.</li><li>Density values enter the calculation too. Evaluating a density at arguments of order $10^{-2}$ gives values of order $10^{2}$, and summing thousands of logs of such quantities loses precision at the margins.</li><li>Multiplying by 100 puts returns in percentage points, of order 1, which puts $\\sigma$ and $\\omega$ near 1 as well. Everything is then in the range the optimiser's defaults were designed for, and it converges in 23 iterations.</li></ul><p><b>What has to be remembered.</b> The fit is now of a <b>different, rescaled random variable</b>, so the parameters have to be transformed back, and not all of them transform the same way.</p><ul><li>Location and scale parameters carry the factor: $\\widehat\\mu_{\\text{raw}} = \\widehat\\mu_{\\text{scl}}/100$ and $\\widehat\\sigma_{\\text{raw}} = \\widehat\\sigma_{\\text{scl}}/100$. In a GARCH, $\\omega$ carries $1/100^2$ because it sits in a variance equation, while $\\alpha$ and $\\beta$ are <b>unchanged</b> — they are dimensionless ratios.</li><li><b>Shape parameters do not change at all.</b> The $t$'s degrees of freedom, the GED's $\\beta$, the skewness parameter — these describe shape, which scaling does not touch.</li><li><b>Log likelihoods are not comparable across scalings.</b> If $Y=cX$ then $f_Y(y)=f_X(y/c)/c$, so $\\ell_Y = \\ell_X - n\\log c$. With $c=100$ and $n=2516$ that is a shift of $2516\\log 100 \\approx 11586$. AIC and BIC differences <i>within</i> one scaling are unaffected, since the shift is common — but never compare a log likelihood from scaled data against one from raw data.</li></ul><p>None of this loses anything: by the <b>invariance</b> of maximum likelihood, fitting the scaled data and transforming back gives exactly the MLE you would have got from the raw data, had the optimiser managed to find it.</p>" },
  ],
},

/* ============================================================ rank 43 */
{
  id:"n70", rank:43, part:"Part 5",
  source:"Part 5: Market Indices",
  page:[
    {kind:"h", text:"How an index is built"},
    {kind:"p", text:"A *market index* summarizes a collection of stocks in a single number. How the collection is summarized is a choice."},
    {kind:"ul", items:[
      "The **Dow Jones Industrial Average** is *price-weighted*: each constituent contributes in proportion to its share price.",
      "The **S&P 500** and the **NASDAQ Composite** are *market-capitalization weighted*: each contributes in proportion to price times shares outstanding.",
    ]},
    {kind:"hand", text:"price-weighted: a \\$400 stock moves the index 4x as much as a \\$100 stock\nbut the share PRICE is arbitrary — a 2-for-1 split halves it overnight\ncap-weighted: weight = size of the company, which is not arbitrary"},
    {kind:"ex", text:"What is wrong with price weighting?"},
  ],
  questions:[
    { q:"Answer the Exercise, and say why the distinction matters when an index is used as the underlying for a derivative.",
      short:"The share price is arbitrary — a 2-for-1 split halves a company's weight overnight — whereas cap weighting is split-invariant and corresponds to a portfolio anyone could actually hold.",
      model:"<p><b>What is wrong with price weighting.</b> The share price is an arbitrary number, so the weights are arbitrary too.</p><ul><li>A company can halve its share price overnight with a <b>2-for-1 split</b> without anything changing economically. In a price-weighted index its influence halves. The index has to apply a divisor adjustment to avoid a discontinuity, but the <i>future</i> weighting is permanently altered by a cosmetic corporate action.</li><li>Price bears no relation to size. A small company whose shares happen to trade at \\$500 outweighs a giant trading at \\$50 by ten to one, which is the opposite of what a summary of the market should do.</li><li>Consequently the Dow's weights drift with price movements and splits rather than tracking the economy, and it has no interpretation as a portfolio anyone could hold.</li></ul><p><b>Why cap weighting is the default.</b> Weight $\\propto$ price $\\times$ shares outstanding is invariant to splits — a split halves the price and doubles the shares — and it corresponds to <b>actually owning the whole market in proportion</b>. That makes the index a portfolio with a real return, which is what lets index funds track it and what makes it meaningful as the market portfolio in CAPM.</p><p><b>Why it matters for derivatives.</b> Options on indices are among the most heavily traded contracts, and the VIX is constructed from SPX option prices, so the construction choice is not academic.</p><ul><li>A cap-weighted index <b>is</b> a tradeable portfolio, so an index option can be hedged by trading the constituents in their index weights. That is what makes the no-arbitrage argument behind the price work at all.</li><li>The weighting determines the index's volatility. A cap-weighted index is dominated by its largest members — the top few names drive a large share of the S&P's variance — so index volatility is far from the average constituent volatility and depends on the correlation structure among the giants. Diversification shows up in the index precisely to the extent the weights are spread.</li><li>And since the VIX is built from SPX options, every statement in Part 5 about the leverage effect is a statement about a <i>cap-weighted</i> index. The asymmetry is partly a correlation effect: in a sharp fall, constituent correlations rise toward 1 and diversification disappears, which raises index volatility more than any individual stock's.</li></ul>" },
  ],
},

/* ============================================================ rank 44 */
{
  id:"n71", rank:44, part:"Part 9",
  source:"Part 9: Regularity Conditions",
  page:[
    {kind:"h", text:"What are \"regularity conditions\"?"},
    {kind:"p", text:"In their classic text, *Statistical Inference*, Casella and Berger write that \"under suitable regularity conditions\" is somewhat about the \"regularity conditions\" for the observable random variables. However, \"regularity conditions\" are typically satisfied in most reasonable problems."},
    {kind:"p", text:"In this case, the important conditions can be characterised as follows:"},
    {kind:"ul", items:[
      "The support of a model (or a series) needs to have a shared support, i.e. the support of the parameter should not change with $\\theta$.",
      "The true value of the parameter $\\theta$ should not be on the boundary of the space of possible values for $\\theta$.",
      "The model should be identifiable, meaning that two distinct parameter values should imply two distinct probability models.",
      "The likelihood function needs to be sufficiently smooth and differentiable with respect to $\\theta$.",
    ]},
    {kind:"ex", text:"Give an example where the first condition fails."},
  ],
  questions:[
    { q:"Answer the Exercise, and explain why each of the four conditions is needed for the asymptotic theory to hold.",
      short:"Uniform$(0,\\theta)$, whose support moves with the parameter; the conditions exist so you can differentiate under the integral, approximate $\\ell$ quadratically, and have a unique parameter to converge to.",
      model:"<p><b>A failure of the first condition.</b> The Uniform$(0,\\theta)$ model. The support is $(0,\\theta)$, which <b>moves with the parameter</b>: a value above $\\theta$ has density 0, not merely small density. The MLE is $\\widehat\\theta = \\max(x_i)$, and its behaviour is nothing like the standard theory — it converges at rate $n$ rather than $\\sqrt n$, its limiting distribution is exponential rather than normal, and it is biased downward because the maximum of a sample is always below $\\theta$. The Pareto with unknown lower limit $c$, which appears in Part 11, has exactly the same problem.</p><p><b>Why each condition is needed.</b></p><ul><li><b>Shared support.</b> The proofs differentiate under the integral sign, $\\frac{\\partial}{\\partial\\theta}\\int f\\,dx = \\int \\frac{\\partial f}{\\partial\\theta}\\,dx$. If the limits of integration depend on $\\theta$ the interchange is invalid, and with it goes the central identity $\\E[\\ell'(\\theta)]=0$ on which everything rests.</li><li><b>Not on the boundary.</b> Asymptotic normality says the estimator is approximately normal <i>around</i> the true value — it needs room on both sides. At a boundary the sampling distribution is truncated and cannot be normal. This matters in practice: testing $\\lambda=0$ for \"no jumps\", or $\\alpha=0$ in a GARCH, puts the null on the edge of the parameter space, and the likelihood ratio statistic is then a mixture of $\\chi^2$ distributions, not a $\\chi^2_1$. Using the ordinary critical value makes the test conservative.</li><li><b>Identifiability.</b> If two parameter values give the same distribution, the likelihood has a ridge of equal maxima and no consistent estimator can exist — there is nothing in the data to distinguish them. Mixture models are the standard offender, since relabelling the components leaves the likelihood unchanged.</li><li><b>Smoothness.</b> The whole apparatus — score, Hessian, Fisher information, the quadratic approximation that gives standard errors — is built out of first and second derivatives of $\\ell$. Without them there is no information matrix and no variance formula.</li></ul><p>The honest summary is the one Casella and Berger give: these are technical conditions that hold in most problems you will meet, but the exceptions are not exotic — boundary problems in particular turn up constantly in exactly the models this course fits.</p>" },
  ],
},

/* ============================================================ rank 45 */
{
  id:"n72", rank:45, part:"Part 3",
  source:"Part 3: Differencing and Over-differencing",
  page:[
    {kind:"h", text:"How much differencing"},
    {kind:"p", text:"A series that becomes stationary after differencing $d$ times is $I(d)$. Prices are typically $I(1)$; returns are $I(0)$."},
    {kind:"out", text:"ADF on log prices        stat = -1.23   p = 0.661\nADF on log returns       stat = -14.87  p = 0.000\nADF on differenced returns stat = -31.44  p = 0.000\n\nACF of differenced returns, lag 1:  -0.497"},
    {kind:"hand", text:"the third row \"passes\" too — but look at the ACF\nlag-1 autocorrelation near $-0.5$ is the signature of OVER-differencing"},
    {kind:"ex", text:"Why does a passing ADF test not settle the question?"},
  ],
  questions:[
    { q:"Answer the Exercise, and explain where the $-0.5$ comes from.",
      short:"Because the ADF null is only there is a unit root, and differencing an already-stationary series keeps rejecting it — the giveaway is a lag-1 autocorrelation near $-0.5$, which over-differencing creates.",
      model:"<p><b>Why the test does not settle it.</b> The ADF null is \"there is a unit root\". Rejecting it says the series is not $I(1)$ — it does <b>not</b> say the series is a well-behaved stationary process suitable for modelling. Differencing an already-stationary series will also give a stationary series, so the test keeps passing no matter how many times you difference. It can tell you when you have differenced <i>enough</i>; it cannot tell you when you have differenced <i>too much</i>.</p><p><b>Where the $-0.5$ comes from.</b> Suppose $r_t$ is white noise with variance $\\sigma^2$ and we difference it anyway, forming $z_t = r_t - r_{t-1}$. Then</p><ul><li>$\\Var(z_t) = 2\\sigma^2$ — the variance has <b>doubled</b>;</li><li>$\\Cov(z_t, z_{t-1}) = \\Cov(r_t-r_{t-1},\\,r_{t-1}-r_{t-2}) = -\\sigma^2$;</li><li>so $\\rho_1 = -\\sigma^2/2\\sigma^2 = -\\tfrac12$, and $\\rho_h=0$ for $h\\ge 2$.</li></ul><p>That is exactly an MA(1) with a unit coefficient, and $-0.497$ in the output is that value within sampling noise. It is the fingerprint of over-differencing, and it is unmistakable once you know to look for it.</p><p><b>Why it is harmful, not merely untidy.</b> Two things.</p><ul><li>You have <b>injected</b> autocorrelation into a series that had none, and now have to model it — fitting an MA(1) to undo damage you caused.</li><li>The noise variance has doubled, so any forecast built on $z_t$ is strictly worse than one built on $r_t$. You have thrown away precision for nothing.</li></ul><p><b>The right procedure</b> is to difference the minimum number of times, and to check the result rather than trusting the test alone: run ADF, look at the ACF of what you get, and stop as soon as the series is stationary and shows no large negative lag-1 autocorrelation. For financial prices that means <b>exactly one</b> difference on the log scale — which is the log return, and is where the course works.</p>" },
  ],
},

/* ============================================================ rank 46 */
{
  id:"n73", rank:46, part:"Part 6",
  source:"Part 6: Simulating a Poisson Process",
  page:[
    {kind:"h", text:"Two ways to simulate"},
    {kind:"p", text:"**By inter-arrival times.** Draw $X_1,X_2,\\ldots$ iid Exponential$(\\lambda)$ and set the event times to be the partial sums $T_k = X_1+\\cdots+X_k$, stopping when $T_k > T$."},
    {kind:"p", text:"**By conditioning on the count.** Draw $N\\sim$ Poisson$(\\lambda T)$, then draw $N$ points independently and uniformly on $(0,T)$ and sort them."},
    {kind:"code", text:"# method 1\ngaps = rng.exponential(1/lam, size=200)\ntimes = np.cumsum(gaps)\ntimes = times[times < T]\n\n# method 2\nN = rng.poisson(lam * T)\ntimes = np.sort(rng.uniform(0, T, size=N))"},
    {kind:"hand", text:"both give the SAME process\nmethod 2 needs the count first; method 1 needs no upper bound in advance"},
    {kind:"ex", text:"Why does the second method work?"},
  ],
  questions:[
    { q:"Answer the Exercise, and say which method you would use to simulate the Merton jump diffusion over a year of daily steps.",
      short:"Because given the total count, Poisson events are distributed as independent uniforms — the process has no preference for any location in time; for Merton over daily steps you draw a Poisson count per day.",
      model:"<p><b>Why method 2 works.</b> It is the conditional uniformity property of the Poisson process: <i>given</i> that exactly $N$ events occur in $(0,T)$, those events are distributed as $N$ independent Uniform$(0,T)$ draws, sorted.</p><p>The reason is that the Poisson process has <b>no preference for any location in time</b>. Its rate is constant, and counts in disjoint intervals are independent, so once you know the total, each event is as likely to have landed in one sub-interval as in any other of the same length. Formally, for an interval of length $s$ inside $(0,T)$, the count in it given the total $N$ is binomial$(N, s/T)$ — which is exactly what $N$ independent uniforms would give.</p><p>This also explains why the two methods must agree: method 1 builds the process from its gaps, method 2 from its count plus positions, and these are two complete descriptions of the same object.</p><p><b>Which to use for Merton over a year of daily steps.</b> Neither quite as stated — in practice you use a <b>third</b> form that is really method 2 applied step by step.</p><p>You need the return on each of 252 days, so you want the jump contribution per day, not a list of jump times. Within day $t$:</p><ul><li>draw $N_t \\sim$ Poisson$(\\lambda\\,\\Delta)$ with $\\Delta = 1/252$;</li><li>draw $N_t$ jump sizes $Y_i\\sim N(\\mu_J,\\sigma_J^2)$ and add them to the diffusion increment $(\\nu-\\lambda\\kappa)\\Delta + \\sigma\\sqrt{\\Delta}\\,Z_t$.</li></ul><p>This is method 2 restricted to one day, and it exploits the fact that counts in disjoint intervals are independent, so the 252 draws can be made independently. It is also vectorisable — one array of Poisson draws, one array of normals — whereas method 1 produces an unpredictable number of gaps that then have to be bucketed into days.</p><p>Method 1 is the better choice when the <b>times themselves</b> matter: path-dependent payoffs, barrier options, or any question about when the first jump occurs. And a practical caution on the code above: drawing a fixed 200 gaps and truncating silently fails if $\\lambda T$ is large enough that 200 gaps do not reach $T$. Either draw in a loop until $T$ is passed, or use method 2 where the count is exact by construction.</p>" },
  ],
},

/* ============================================================ rank 47 */
{
  id:"n74", rank:47, part:"Part 1",
  source:"Part 1: Annualization",
  page:[
    {kind:"h", text:"Converting to annual terms"},
    {kind:"p", text:"Volatility is conventionally quoted in annual terms. From $n$ daily log returns,"},
    {kind:"tex", text:"\\widehat\\sigma_{\\text{ann}} = \\sqrt{252\\cdot\\widehat{\\Var}(r_t)}, \\qquad \\widehat\\nu_{\\text{ann}} = 252\\cdot\\bar r"},
    {kind:"hand", text:"252 = trading days per year, NOT 365\nmean scales by 252, SD by $\\sqrt{252}\\approx 15.87$"},
    {kind:"out", text:"PG daily log returns\n  mean   0.00042   ->  annualized  0.1058\n  sd     0.01187   ->  annualized  0.1884"},
    {kind:"ex", text:"State the assumption behind this conversion, and whether it holds."},
  ],
  questions:[
    { q:"Answer the Exercise, and explain why the two quantities scale differently.",
      short:"That daily log returns are iid: means then add, giving a factor of 252, and variances add, giving $\\sqrt{252}$ for the volatility — and independence is exactly what volatility clustering destroys.",
      model:"<p><b>The assumption.</b> That daily log returns are <b>iid</b>. Under that assumption, the annual log return is a sum of 252 daily ones, so means add and — because of <i>independence</i> — variances add:</p><p>$\\E[r_{\\text{ann}}] = 252\\nu, \\qquad \\Var(r_{\\text{ann}}) = 252\\sigma^2, \\qquad \\mathrm{SD} = \\sigma\\sqrt{252}.$</p><p><b>Why they scale differently.</b> The mean is linear in the sum and so picks up the full factor 252. The standard deviation is the square root of a variance, and it is the <i>variance</i> that adds, so the standard deviation picks up only $\\sqrt{252}\\approx 15.87$. In the output, 0.00042 becomes 0.106 (a factor of 252) while 0.01187 becomes 0.188 (a factor of 15.87).</p><p>The economic consequence is worth stating: expected return grows faster than risk as the horizon lengthens. The ratio $\\nu\\sqrt{T}/\\sigma$ — a Sharpe-like quantity — improves with $T$, which is the quantitative form of the argument for holding equities over long horizons.</p><p><b>Does the assumption hold?</b> No, and the course spends four Parts demonstrating it.</p><ul><li><b>Independence fails.</b> Volatility clusters, so $\\Var$ of the sum is not $252\\sigma^2$ — it is that plus a sum of covariances between $r_t^2$ terms. Where volatility is persistent, long-horizon variance is typically <i>understated</i> by the square-root rule in calm periods and overstated after a crisis, because the rule assumes today's level will persist unchanged.</li><li><b>Identical distribution fails</b> for the same reason: the conditional variance changes daily, so the 252 terms are not draws from one distribution.</li><li>The <b>252</b> itself is a convention. It is the approximate number of trading days; using 365 would be wrong, because returns do not accumulate when markets are shut. Whether volatility accrues over weekends at all is a real question — the evidence is that Monday's variance is higher than a typical day's but nothing like three times.</li></ul><p>And a specific caution about the mean: 0.106 annualised from a sample mean of 0.00042 is an <b>extremely</b> noisy estimate. The standard error of the annualised mean is $\\sigma_{\\text{ann}}/\\sqrt{\\text{years}} = 0.188/\\sqrt{10} = 0.059$, so a 95% interval runs from roughly $-1\\%$ to $+22\\%$. Means are hard to estimate and variances are easy; the square-root rule is also why.</p>" },
  ],
},

/* ============================================================ rank 48 */
{
  id:"n75", rank:48, part:"Part 7",
  source:"Part 7: Residual Sum of Squares and R-squared",
  page:[
    {kind:"h", text:"Summaries of fit"},
    {kind:"out", text:"            coef   std err       t    P>|t|\nconst     0.0003     0.000   1.214    0.225\nmktrf     1.1842     0.021  56.388    0.000\n\nR-squared:          0.558\nAdj. R-squared:     0.558\nNo. Observations:   2516\nDurbin-Watson:      1.982\nResidual Std Err:   0.0079"},
    {kind:"hand", text:"$R^2 = 1 - \\mathrm{RSS}/\\mathrm{TSS}$\nRSS can only FALL as predictors are added $\\Rightarrow$ $R^2$ can only RISE\nso $R^2$ cannot be used to choose between models of different size"},
    {kind:"ex", text:"What does this output tell you, and what does it not?"},
  ],
  questions:[
    { q:"Answer the Exercise: what does this regression output tell you, and what does it not tell you?",
      short:"A beta of 1.18 estimated very precisely, no abnormal return, 56% of variation explained; it says nothing about heteroskedasticity or tail shape, and $R^2$ cannot compare models of different size.",
      model:"<p><b>What it tells you.</b></p><ul><li>The slope on the market factor is $1.18$ with a standard error of $0.021$, so $t=56$. This asset moves about 1.18 times the market, and the estimate is extremely precise.</li><li>The intercept is $0.0003$ with $p=0.225$: no detectable abnormal return, which is the usual finding and the expected one.</li><li>$R^2=0.558$: the market explains about 56% of the variation in this asset's returns, leaving 44% idiosyncratic. For a single large-cap stock this is a high figure.</li><li>Durbin-Watson at 1.98 is essentially 2, so no first-order autocorrelation in the residuals — consistent with returns being serially uncorrelated.</li></ul><p><b>What it does not tell you.</b> Rather a lot, and this is the substance of the page.</p><ul><li><b>$R^2$ cannot compare models of different size.</b> Since $R^2 = 1-\\mathrm{RSS}/\\mathrm{TSS}$ and RSS is non-increasing as predictors are added, $R^2$ is non-decreasing — add noise variables and it still rises. Adjusted $R^2$ patches this with a small penalty, but it is a weak one and it is not derived from any model-selection principle. For choosing between models, use AIC or BIC on the likelihood, or out-of-sample error.</li><li><b>Nothing about heteroskedasticity.</b> Durbin-Watson tests the <i>mean</i> structure for autocorrelation; it is silent about the variance. Run Ljung-Box on the <b>squared</b> residuals and it will reject decisively on daily financial data. The reported standard errors assume constant error variance, so they are wrong — not catastrophically, but the right fix is heteroskedasticity-robust standard errors, or an explicit GARCH on the residuals.</li><li><b>Nothing about distributional shape.</b> The $t$-statistics and $p$-values rest on asymptotic normality; the residuals here will be heavy-tailed. With $n=2516$ and $t=56$ this makes no practical difference to the market slope, but it matters for the intercept, which is the borderline one.</li><li><b>Nothing causal, and nothing out of sample.</b> $R^2$ is computed on the data used to fit, so it is an optimistic measure of predictive performance by construction.</li></ul>" },
  ],
},

/* ============================================================ rank 49 */
{
  id:"n76", rank:49, part:"Part 2",
  source:"Part 2: Probability Plots Against Other Reference Distributions",
  page:[
    {kind:"h", text:"Changing the reference"},
    {kind:"p", text:"There is nothing special about the normal in a probability plot. Plotting ordered sample values against the quantiles of *any* reference distribution tests the sample against that distribution."},
    {kind:"out", text:"Reference distribution       correlation of plot points with the line\n  Normal                          0.9731\n  Student-t, nu = 3               0.9918\n  Student-t, nu = 5               0.9986\n  Student-t, nu = 8               0.9954\n  Student-t, nu = 20              0.9812"},
    {kind:"hand", text:"the plot is testing SHAPE, so any location-scale family works\nmaximizing the straightness over $\\nu$ is a crude estimate of $\\nu$"},
    {kind:"ex", text:"What does the pattern in this table tell you, and how does it relate to maximum likelihood?"},
  ],
  questions:[
    { q:"Answer the Exercise: what does the pattern in this table tell you, and how does it relate to maximum likelihood?",
      short:"Straightness peaks at $\\nu=5$, so the data are about as heavy-tailed as a $t_5$; it is a crude estimator of $\\nu$, with no standard error and no likelihood behind it, unlike the MLE.",
      model:"<p><b>Reading the table.</b> Straightness is maximised at $\\nu=5$ (0.9986) and falls away on both sides. Against the normal — which is the $\\nu\\to\\infty$ limit — the correlation is only 0.9731. So the sample is clearly heavy-tailed, and the degree of heaviness corresponds to about <b>five degrees of freedom</b>.</p><p>The shape of the falloff is informative too. At $\\nu=3$ the reference is <i>heavier</i> than the data, so the plot bends the other way; at $\\nu=20$ it is too light and the plot bends like the normal one, only less. The maximum in between is a genuine turning point, not a monotone trend.</p><p><b>Why this works at all.</b> A probability plot tests <b>shape</b>, not location or scale. If $X = \\mu + \\sigma T$ with $T$ a standard $t_\\nu$, then the $q$-quantile of $X$ is $\\mu+\\sigma t_{\\nu,q}$ — a straight line in the reference quantile with intercept $\\mu$ and slope $\\sigma$. So any location-scale family can serve as the reference, and straightness is evidence for the family regardless of the fitted $\\mu$ and $\\sigma$. The normal is only the conventional default.</p><p><b>The relation to maximum likelihood.</b> Scanning $\\nu$ and keeping the straightest plot is an <b>estimator</b> of $\\nu$ — a crude one. Compare it with the MLE:</p><ul><li>Both are looking for the member of the family that best matches the data, but by different criteria. The MLE maximises $\\sum\\log f(x_i\\mid\\nu)$; this maximises a correlation between order statistics and reference quantiles.</li><li>The MLE is <b>asymptotically efficient</b> and comes with a standard error from the curvature of $\\ell$. The straightness criterion has no such theory attached — the correlations above differ in the fourth decimal place, and nothing tells you whether 0.9986 is significantly better than 0.9954.</li><li>The MLE also feeds into AIC/BIC, which is how the GED, nonstandard $t$ and skewed $t$ are actually compared in Part 10. Straightness gives you no likelihood and so cannot be used for model selection.</li></ul><p>What the plot does better: it shows you <b>where</b> the fit fails. A likelihood gives one number; a probability plot shows whether the discrepancy is in the left tail, the right tail or the shoulders — which is exactly the information you need to decide whether to reach for a skewed distribution rather than a symmetric one.</p>" },
  ],
},

/* ============================================================ rank 50 */
{
  id:"n77", rank:50, part:"Part 4",
  source:"Part 4: Realized Volatility on a Rolling Window",
  page:[
    {kind:"h", text:"Measuring volatility as it moves"},
    {kind:"p", text:"Computed on a *rolling window* of $m$ days, the annualized volatility estimate"},
    {kind:"tex", text:"\\widehat\\sigma_t = \\sqrt{\\frac{252}{m-1}\\sum_{i=t-m+1}^{t}\\left(r_i - \\bar r\\right)^2}"},
    {kind:"p", text:"gives a series showing how volatility itself moves over time."},
    {kind:"out", text:"window m = 21    sd of the resulting volatility series = 0.0912\nwindow m = 63    sd of the resulting volatility series = 0.0604\nwindow m = 252   sd of the resulting volatility series = 0.0291"},
    {kind:"hand", text:"short window: responsive but noisy\nlong window: smooth but SLOW to react\nand every estimate uses a FLAT weight on the last $m$ days, then zero"},
    {kind:"ex", text:"What are the drawbacks of this estimator, and what replaces it?"},
  ],
  questions:[
    { q:"Answer the Exercise: what are the drawbacks of the rolling-window estimator, and what replaces it?",
      short:"The window length is arbitrary, the weights are flat and then zero (which creates ghost drops), it only looks backward, and it has no likelihood — all of which GARCH fixes.",
      model:"<p><b>Drawbacks.</b> Four, in increasing order of seriousness.</p><ul><li><b>The window length is arbitrary</b> and the answer depends on it. The output shows the resulting series becoming three times smoother as $m$ goes from 21 to 252 — and there is no principle in the estimator for choosing $m$. It is the bias-variance trade-off again: short windows track changes but are noisy, long windows are stable but lag.</li><li><b>The weights are flat, then zero.</b> A return 20 days ago counts exactly as much as yesterday's, and a return 22 days ago counts for nothing at all. Neither is plausible, and the discontinuity has a visible consequence: when a large return finally drops out of the window, $\\widehat\\sigma_t$ falls sharply on a day when nothing happened. These are <b>ghost features</b> in the volatility series, and they are artefacts of the estimator.</li><li><b>It is backward-looking only.</b> It reports the volatility that <i>was</i> realised and offers no forecast. Using $\\widehat\\sigma_t$ as a prediction of tomorrow implicitly assumes volatility is constant — the assumption the whole exercise was undertaken to refute.</li><li><b>There is no model and so no inference.</b> No standard error for $\\widehat\\sigma_t$, no way to compare one window choice against another, no likelihood.</li></ul><p><b>What replaces it: GARCH.</b> Every one of the four is addressed.</p><ul><li>$\\sigma_t^2 = \\omega+\\alpha a_{t-1}^2+\\beta\\sigma_{t-1}^2$ unrolls to an <b>exponentially declining</b> weighted sum of all past squared returns, $\\sigma_t^2 = \\frac{\\omega}{1-\\beta} + \\alpha\\sum_{j\\ge 0}\\beta^{j}a_{t-1-j}^2$. Weights decay smoothly rather than dropping off a cliff, so there are no ghost features.</li><li>The effective memory, governed by $\\beta$, is <b>estimated from the data</b> rather than chosen — that is the window-length problem solved.</li><li>It is a genuine model with a likelihood, so it produces standard errors, AIC/BIC comparisons, and <b>forecasts</b>: $\\E[\\sigma_{t+h}^2]$ reverting geometrically to $\\omega/(1-\\alpha-\\beta)$.</li></ul><p>That said, the rolling estimate is still worth plotting. It is model-free, it is what motivates GARCH in the first place by making clustering visible, and it is a useful reality check on a fitted $\\widehat\\sigma_t$ series — if the two disagree badly, something is wrong with the fit.</p>" },
  ],
},

];

export const NOTES_SETS_3 = [...SETS].sort((a, b) => a.rank - b.rank);
