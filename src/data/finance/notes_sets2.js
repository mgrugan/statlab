/* StatLab — further Section 2 practice sets.
 *
 * Section 2 of the final gives you a page or two from the post-lecture
 * notes and asks one or two questions on that material, over Parts 1
 * through 11 inclusive. The professor's own sample questions show the
 * register: "What conclusion do you draw from the figures shown in these
 * pages?" and "In my response to the provided Exercise, I wrote X —
 * explain, in your own words, why this is the case."
 *
 * These sets exist so that every Part is covered topic by topic rather
 * than once each. Pages are reproduced from the notes; `hand` blocks are
 * the professor's margin annotations.
 */

export const NOTES_SETS_2 = [

/* ============================================================== Part 1 */
{
  id:"n13", part:"Part 1",
  source:"Part 1: Geometric Brownian Motion",
  page:[
    {kind:"h", text:"Geometric Brownian Motion"},
    {kind:"p", text:"Let $B(t)=\\nu t+\\sigma W(t)$ be a Brownian motion with drift $\\nu$ and scale $\\sigma$, where $W(t)$ is a standard Brownian motion. Define"},
    {kind:"tex", text:"S(t)=S(0)\\,e^{B(t)},\\qquad S(0)>0"},
    {kind:"p", text:"Then $\\{S(t)\\}$ is a *geometric Brownian motion*. Writing $\\mu \\equiv \\nu+\\sigma^2/2$, the process has the following properties:"},
    {kind:"ul", items:[
      "$S(t)>0$ for all $t$;",
      "$\\log S(t) - \\log S(0) \\sim \\text{Normal}(\\nu t,\\ \\sigma^2 t)$;",
      "$\\E\\big(S(t)\\big)=S(0)e^{\\mu t}$;",
      "ratios $S(t)/S(s)$ over disjoint intervals are independent.",
    ]},
    {kind:"hand", text:"TWO drifts, and they are not equal:\n$\\nu$ is the drift on the LOG scale\n$\\mu = \\nu + \\sigma^2/2$ is the growth rate of the MEAN price"},
    {kind:"ex", text:"Why is $\\mu$ larger than $\\nu$, and what does it mean that the two differ?"},
  ],
  questions:[
    { q:"Explain why geometric Brownian motion — rather than Brownian motion itself — is the natural model for a stock price. Give at least two distinct reasons that the page supports.",
      short:"Because exponentiating keeps the price strictly positive, makes proportional rather than absolute changes the stable object, and delivers exactly the iid normal log returns the lognormal model assumes.",
      model:"<p>Three reasons, and they come straight off the page.</p><ul><li><b>Prices cannot go negative.</b> $S(t)=S(0)e^{B(t)}$ is an exponential, so it is strictly positive whatever $B(t)$ does. Plain Brownian motion is normal, so it assigns positive probability to every negative value — fatal for a limited-liability asset, which can go to zero but no further.</li><li><b>Returns, not differences, are what behave stably.</b> A \\$1 move means something quite different for a \\$10 stock than for a \\$1000 one; a 1% move means the same for both. Because $S(t)/S(s)=e^{B(t)-B(s)}$, GBM makes the <b>multiplicative</b> change the object with nice distributional behaviour, which matches how prices actually scale.</li><li><b>Independent, identically distributed log returns.</b> Ratios over disjoint intervals are independent, so the log returns are iid normal. That is exactly the structure a random-walk view of markets implies, and it is what makes everything downstream — the lognormal pricing model, Black-Scholes — tractable.</li></ul><p>Note what the model is <i>claiming</i>, though, since that is where Parts 2 to 5 go: iid normal log returns with constant $\\sigma$ means no heavy tails, no volatility clustering and no leverage effect. All three are false in data, and each one motivates a later Part.</p>" },
    { q:"The handwritten note stresses that $\\nu$ and $\\mu=\\nu+\\sigma^2/2$ are different drifts. Explain where the extra $\\sigma^2/2$ comes from and why it matters in practice.",
      short:"The extra $\\sigma^2/2$ is the lognormal mean correction from $\\E(e^X)=e^{a+b^2/2}$: $\\nu$ is the drift of the log price while $\\mu$ is the growth rate of the expected price, and they differ whenever $\\sigma>0$.",
      model:"<p><b>Where it comes from.</b> It is the lognormal mean correction. If $X\\sim N(a, b^2)$ then $\\E(e^X)=e^{a+b^2/2}$, not $e^a$. Here $\\log S(t)-\\log S(0)\\sim N(\\nu t, \\sigma^2 t)$, so</p><p>$\\E(S(t)) = S(0)\\,\\E\\!\\left(e^{\\nu t+\\sigma W(t)}\\right) = S(0)e^{\\nu t + \\sigma^2 t/2} = S(0)e^{\\mu t}.$</p><p><b>Why it is there, intuitively.</b> The exponential is <b>convex</b>, so by Jensen's inequality $\\E(e^X)>e^{\\E(X)}$. Large positive shocks to the log price are magnified more by exponentiating than equally large negative shocks are shrunk, so the <i>mean</i> price drifts upward faster than the <i>typical</i> price does. The gap is exactly $\\sigma^2/2$ per unit time, and note that it <b>grows with volatility</b>: a more volatile stock has a larger wedge between its mean and its median path.</p><p><b>Why it matters.</b> Two things follow:</p><ul><li>The mean and the median of $S(t)$ are different, and $\\mu$ describes the mean while $\\nu$ describes the median path. Quoting one when you mean the other is a real error, not a technicality — it overstates or understates expected growth by $\\sigma^2 t/2$.</li><li>It explains why estimating returns is delicate, which is the theme of Part 16: whether you average log returns or price ratios, you are estimating different quantities that differ by this term.</li></ul>" },
  ],
},
{
  id:"n14", part:"Part 1",
  source:"Part 1: Log Returns and Simple Returns",
  page:[
    {kind:"h", text:"Log Returns"},
    {kind:"p", text:"The *simple return* and the *log return* over one period are"},
    {kind:"tex", text:"R_t=\\frac{P_t-P_{t-1}}{P_{t-1}},\\qquad r_t=\\log\\!\\left(\\frac{P_t}{P_{t-1}}\\right)=\\log(P_t)-\\log(P_{t-1})"},
    {kind:"p", text:"The $k$-period log return *telescopes* into a sum of one-period log returns:"},
    {kind:"tex", text:"r_t(k)=\\log\\!\\left(\\frac{P_t}{P_{t-k}}\\right)=\\sum_{i=0}^{k-1}r_{t-i}"},
    {kind:"p", text:"Under the geometric Brownian motion model the one-period log returns are iid Normal$(\\nu,\\sigma^2)$, so"},
    {kind:"tex", text:"r_t(k)\\sim\\text{Normal}\\big(\\nu k,\\ \\sigma^2 k\\big)"},
    {kind:"hand", text:"mean scales with $k$, variance scales with $k$\n$\\Rightarrow$ SD scales with $\\sqrt{k}$"},
    {kind:"ex", text:"Why does volatility scale with $\\sqrt{k}$ rather than with $k$?"},
  ],
  questions:[
    { q:"Explain, in your own words, why the $k$-period log return telescopes but the $k$-period simple return does not — and why that single fact is the main reason log returns are used.",
      short:"Taking logs turns the product of one-period price ratios into a sum in which every intermediate price cancels, whereas simple returns compound multiplicatively and a product has no comparably simple mean or variance.",
      model:"<p><b>Why logs telescope.</b> Write the $k$-period price ratio as a product of one-period ratios:</p><p>$\\dfrac{P_t}{P_{t-k}} = \\dfrac{P_t}{P_{t-1}}\\cdot\\dfrac{P_{t-1}}{P_{t-2}}\\cdots\\dfrac{P_{t-k+1}}{P_{t-k}}$</p><p>Taking logs turns that product into a sum, and every intermediate price cancels. So $r_t(k)=\\sum_{i=0}^{k-1}r_{t-i}$ — the multi-period log return is literally the <b>sum</b> of the single-period ones.</p><p><b>Why simple returns do not.</b> Simple returns <b>compound</b> rather than add: over two periods the total is $(1+R_t)(1+R_{t-1})-1 = R_t+R_{t-1}+R_tR_{t-1}$. The cross term does not vanish, so there is no clean additive structure.</p><p><b>Why this is decisive.</b> Almost all of statistics is built for <b>sums</b> of random variables, not products:</p><ul><li>The mean of a sum is the sum of the means, and for independent terms the variance of a sum is the sum of the variances — which is exactly what gives $\\text{Normal}(\\nu k, \\sigma^2 k)$ in one line.</li><li>The normal family is closed under addition, so a sum of iid normal log returns is still exactly normal at every horizon. A product of lognormals is lognormal, but a <i>sum</i> of simple returns is not any standard distribution.</li><li>The central limit theorem applies to sums, which is the usual argument for why log returns might be approximately normal in the first place.</li></ul><p>The cost is small: for returns near zero, $\\log(1+R)\\approx R$, so the two measures nearly coincide day to day and diverge only for large moves.</p>" },
    { q:"Answer the Exercise: why does volatility scale with $\\sqrt{k}$ rather than with $k$? State what would have to be true for the $\\sqrt{k}$ rule to fail.",
      short:"Because under independence it is the variances that add, not the standard deviations — so variance scales with $k$ and volatility with $\\sqrt{k}$; it needs iid returns, which volatility clustering destroys.",
      model:"<p><b>The derivation.</b> The $k$-period log return is a sum of $k$ one-period log returns, which under this model are <b>independent</b>, each with variance $\\sigma^2$. For independent terms variances add:</p><p>$\\Var\\big(r_t(k)\\big)=\\sum_{i=0}^{k-1}\\Var(r_{t-i})=k\\sigma^2.$</p><p>Volatility is the <b>standard deviation</b>, so it is the square root of that: $\\sigma\\sqrt{k}$. The mean scales with $k$ because expectations add directly; the standard deviation scales with $\\sqrt{k}$ because it is the square root of something that adds. That mismatch is the whole answer, and it is why the annualisation factor in the notes is $\\sqrt{252}$ and not $252$.</p><p><b>A useful consequence.</b> Returns grow linearly with the horizon while risk grows only as its square root, so the <b>return-to-risk ratio improves like $\\sqrt{k}$</b> as you lengthen the holding period. That is the mathematical core of \"time in the market\" arguments.</p><p><b>What would break it.</b> The step that did the work was independence. If the one-period log returns were <b>autocorrelated</b>, the variance of the sum would pick up covariance terms:</p><p>$\\Var\\!\\left(\\sum r_{t-i}\\right)=k\\sigma^2 + 2\\sum_{i<j}\\Cov(r_{t-i},r_{t-j})$</p><p>Positive autocorrelation (trending) would make risk grow <b>faster</b> than $\\sqrt{k}$; negative autocorrelation (mean reversion) <b>slower</b>. Note that volatility clustering, from Part 4, does <i>not</i> break the rule by itself: squared returns are strongly autocorrelated while the returns themselves are close to uncorrelated, and it is the latter that this argument needs.</p>" },
  ],
},

/* ============================================================== Part 2 */
{
  id:"n15", part:"Part 2",
  source:"Part 2: Kernel Density Estimation",
  page:[
    {kind:"h", text:"The Kernel Density Estimator"},
    {kind:"p", text:"Given data $x_1,\\ldots,x_n$, a kernel $K$ and a bandwidth $h>0$, the *kernel density estimator* is"},
    {kind:"tex", text:"\\widehat{f}_h(x)=\\frac{1}{nh}\\sum_{i=1}^{n}K\\!\\left(\\frac{x-x_i}{h}\\right)"},
    {kind:"p", text:"This is a *nonparametric* estimator: no functional form is assumed for $f$. Place a small bump of area $1/n$ at each observation and add them up."},
    {kind:"p", text:"For any estimator $\\widehat\\theta$ of $\\theta$,"},
    {kind:"tex", text:"\\text{MSE}(\\widehat\\theta)=\\E\\big[(\\widehat\\theta-\\theta)^2\\big]=\\text{bias}^2(\\widehat\\theta)+\\Var(\\widehat\\theta)"},
    {kind:"hand", text:"choice of kernel: barely matters\nchoice of bandwidth $h$: matters enormously"},
    {kind:"ex", text:"Describe the effect of making $h$ too small, and of making it too large."},
  ],
  questions:[
    { q:"Using the bias-variance decomposition on the page, explain what happens to $\\widehat f_h$ as $h\\to 0$ and as $h\\to\\infty$, and why the kernel matters so much less than the bandwidth.",
      short:"As $h\\to 0$ the bias vanishes but the variance explodes into a spike at each observation; as $h\\to\\infty$ the variance vanishes but the bias washes out all structure — so the best $h$ minimises their sum.",
      model:"<p><b>Small $h$: low bias, high variance.</b> Each bump is narrow, so the estimate at $x$ is built from only the handful of observations very close to $x$. It therefore tracks the true density's shape faithfully — <b>little bias</b> — but it is estimated from very few points, so it is <b>highly variable</b>: the result is spiky and undersmoothed, with a bump at every observation. Resample the data and the picture changes completely.</p><p><b>Large $h$: low variance, high bias.</b> Each bump is wide, so every estimate pools information from nearly the whole sample. That makes it <b>stable</b> across resamples, but it <b>smooths away real features</b> — a genuine second mode, or sharp peaks and thin tails, get flattened into a single broad blob. The estimate is biased toward whatever shape the kernel itself has.</p><p><b>The tradeoff.</b> Since $\\text{MSE} = \\text{bias}^2 + \\text{variance}$ and $h$ moves the two in opposite directions, neither extreme minimises MSE; the best $h$ is interior. That is the whole content of the handwritten note.</p><p><b>Why the kernel barely matters.</b> Any sensible kernel is a symmetric, unimodal density integrating to one, so once you have fixed how <i>wide</i> the bumps are, their precise shape changes the sum very little — differences between Gaussian, Epanechnikov and triangular kernels wash out when $n$ bumps are added together. The bandwidth, by contrast, directly controls how many observations influence each point, which is precisely the bias-variance dial. Choose $h$ carefully; take whatever kernel is the default.</p>" },
    { q:"The notes use a KDE overlaid against a fitted normal density to argue that returns are not normal. Why is a nonparametric estimate the right tool for that particular job?",
      short:"Because the question is whether the parametric family fits at all, and a fit from inside that family cannot answer it — you need an estimate free to show a shape the family cannot produce.",
      model:"<p>Because the question being asked is <b>whether a parametric family fits at all</b>, and you cannot answer that from inside the family.</p><ul><li>A <b>parametric</b> estimate assumes the shape and estimates a few parameters. Fit a normal to heavy-tailed returns and you get a normal — a poor one, but still a bell curve. The fit itself cannot reveal that the family is wrong; it will simply inflate $\\hat\\sigma$ to cover the tails, and in doing so misfit the peak.</li><li>A <b>nonparametric</b> estimate makes no assumption about the shape, so it is free to show whatever the data actually look like. Overlay the two and the mismatch becomes visible directly: for log returns, the KDE is <b>taller and narrower at the centre</b> and <b>heavier in the tails</b> than the fitted normal — the signature of leptokurtosis.</li></ul><p>That picture is also diagnostic rather than merely negative. It says <i>how</i> the normal fails, which is what points toward the $t$ and GED alternatives in Part 10. And it pairs naturally with the QQ plot and the Jarque-Bera test: the KDE shows the shape, the QQ plot localises the failure to the tails, and the test puts a p-value on it.</p>" },
  ],
},

/* ============================================================== Part 3 */
{
  id:"n16", part:"Part 3",
  source:"Part 3: Stationarity",
  page:[
    {kind:"h", text:"Stationarity"},
    {kind:"p", text:"For a time series $\\{X_t\\}$ the *autocovariance function* is"},
    {kind:"tex", text:"\\gamma_X(r,s)=\\Cov(X_r,X_s)=\\E(X_rX_s)-\\E X_r\\,\\E X_s"},
    {kind:"p", text:"The series is *(weakly) stationary* if all three of the following hold:"},
    {kind:"ul", items:[
      "$\\E(X_t)=\\mu$ does not depend on $t$;",
      "$\\Var(X_t)<\\infty$ does not depend on $t$;",
      "$\\gamma_X(t, t+h)$ depends only on the lag $h$, not on $t$.",
    ]},
    {kind:"p", text:"When the third condition holds we write $\\gamma_X(h)$, and the *autocorrelation function* is $\\rho_X(h)=\\gamma_X(h)/\\gamma_X(0)$."},
    {kind:"hand", text:"stationary $\\ne$ independent\nstationary $\\ne$ constant\nthe DISTRIBUTION is stable; the path still moves"},
    {kind:"ex", text:"Is a series with volatility clustering stationary?"},
  ],
  questions:[
    { q:"State what stationarity does and does not say, and explain why each of the three conditions is needed.",
      short:"It says the unconditional mean, variance and lag-$h$ covariance do not move over time; it says nothing about the conditional ones, which is why a GARCH series is stationary even though its variance changes daily.",
      model:"<p><b>What each condition does.</b></p><ul><li><b>Constant mean.</b> Without it there is no single $\\mu$ to estimate — a trending series has a different target at every $t$, so averaging across time estimates nothing meaningful.</li><li><b>Constant, finite variance.</b> Finiteness is needed for covariances to exist at all. Constancy means the scale of the fluctuations does not drift, so a sample variance computed over the whole record describes every part of it.</li><li><b>Autocovariance depending only on the lag.</b> This is the one that makes estimation possible. It says the relationship between two observations depends only on <b>how far apart</b> they are, not on <b>when</b> they occurred — so every pair a distance $h$ apart is an observation of the same quantity $\\gamma_X(h)$, and we can average over them. Without it there would be one observation per $(r,s)$ pair and nothing could be estimated.</li></ul><p><b>What it does not say</b>, and the handwritten note flags both:</p><ul><li><b>Stationary does not mean independent.</b> An AR(1) with $|\\phi|<1$ is stationary and strongly autocorrelated. Stationarity constrains how the dependence varies with $t$, not whether there is dependence.</li><li><b>Stationary does not mean constant, or flat.</b> The <i>path</i> wanders as much as ever; it is the <i>distribution</i> generating it that is stable. A stationary series can look quite dramatic.</li></ul><p>Also note it is only <b>weak</b> stationarity: conditions on the first two moments only. It says nothing about higher moments or the full joint distribution.</p>" },
    { q:"Answer the Exercise: is a series with volatility clustering — say an ARCH(1) — stationary?",
      short:"Yes, provided $\\alpha<1$ — the conditional variance moves daily, but the unconditional mean, variance and autocovariances are all constant, which is all weak stationarity asks for.",
      model:"<p><b>Yes, it can be</b>, and seeing why is a good test of what the definition actually requires.</p><p>Take $a_t=\\sigma_t\\epsilon_t$ with $\\sigma_t^2=\\omega+\\alpha a_{t-1}^2$ and $\\epsilon_t$ iid mean 0, variance 1. Then:</p><ul><li><b>Mean.</b> $\\E(a_t)=\\E(\\sigma_t)\\E(\\epsilon_t)=0$ for every $t$, since $\\sigma_t$ depends only on the past and $\\epsilon_t$ is independent of it with mean zero. Constant. ✓</li><li><b>Variance.</b> $\\Var(a_t)=\\E(\\sigma_t^2)=\\omega/(1-\\alpha)$, finite and the same for all $t$ provided $\\alpha<1$. Constant. ✓</li><li><b>Autocovariance.</b> $\\Cov(a_t,a_{t+h})=0$ for all $h\\ne0$ — the returns themselves are <b>uncorrelated</b>. Depends only on $h$. ✓</li></ul><p>So all three conditions hold and the series is weakly stationary.</p><p><b>The point being made.</b> Volatility clustering is <b>dependence in the squares</b>, not in the levels: $a_t$ and $a_{t+h}$ are uncorrelated, but $a_t^2$ and $a_{t+h}^2$ are strongly correlated. Weak stationarity only looks at the first two moments of the levels, so it is entirely blind to this. That is exactly why the notes diagnose clustering using the <b>ACF of the squared</b> log returns: the ACF of the raw returns shows nothing, because there is nothing there to show.</p><p>It is also why these models are legitimate: they are stationary, so they have a well-defined unconditional variance to revert to, while the <i>conditional</i> variance moves from period to period.</p>" },
  ],
},
{
  id:"n17", part:"Part 3",
  source:"Part 3: Unit Root Tests",
  page:[
    {kind:"h", text:"The Dickey-Fuller Test"},
    {kind:"p", text:"Consider the model"},
    {kind:"tex", text:"Y_t=\\phi Y_{t-1}+\\epsilon_t"},
    {kind:"p", text:"If $|\\phi|<1$ the series is stationary; if $\\phi=1$ it is a random walk, said to have a *unit root*. The Dickey-Fuller test sets"},
    {kind:"tex", text:"H_0:\\ \\phi=1 \\quad\\text{(unit root, non-stationary)} \\qquad H_1:\\ |\\phi|<1 \\quad\\text{(stationary)}"},
    {kind:"p", text:"The *Augmented* Dickey-Fuller test adds lagged difference terms, and allows for a constant mean or a linear deterministic trend:"},
    {kind:"tex", text:"Y_t=\\beta_0+\\phi Y_{t-1}+\\delta_t,\\qquad Y_t=\\beta_0+\\beta_1 t+\\phi Y_{t-1}+\\delta_t"},
    {kind:"code", text:"from statsmodels.tsa.stattools import adfuller\nadfuller(logPrices)   # p-value 0.62\nadfuller(logReturns)  # p-value 0.00"},
    {kind:"hand", text:"non-stationarity is the NULL\n$\\Rightarrow$ failing to reject is NOT evidence of a unit root"},
    {kind:"ex", text:"What do you conclude from the two outputs above?"},
  ],
  questions:[
    { q:"Answer the Exercise, and explain why it matters which of stationarity and non-stationarity is placed in the null hypothesis.",
      short:"Log prices fail to reject the unit-root null and log returns reject it decisively, the expected $I(1)\\to I(0)$ pattern; which hypothesis is the null matters because the null is what you keep when the data are uninformative.",
      model:"<p><b>The conclusions.</b> For the log <b>prices</b>, $p=0.62$: we <b>fail to reject</b> the null of a unit root. The data are consistent with log prices being a random walk — which is exactly what geometric Brownian motion claims. For the log <b>returns</b>, $p\\approx 0$: we <b>reject</b> the unit root null, so the returns are consistent with stationarity. Together: prices are non-stationary, differencing them once gives something stationary, and that is why all the modelling in this course is done on returns rather than prices.</p><p><b>Why the arrangement matters.</b> Hypothesis testing is asymmetric. You can reject a null, but failing to reject is never positive evidence for it — it may only mean the test lacked power. So which claim you can actually establish depends on which side it sits.</p><ul><li>Here, <b>non-stationarity is the null</b>. So rejecting it, as with the returns, is genuine evidence <b>of stationarity</b>. That is the useful direction, and it is why the test is set up this way.</li><li>But the price result must be phrased carefully. $p=0.62$ means we <b>cannot rule out</b> a unit root — not that we have shown one exists. The handwritten note says exactly this. Unit root tests are known to have low power against $\\phi$ close to but below 1, so a large p-value is weak information.</li></ul><p><b>Phrasing.</b> \"We fail to reject the null of a unit root in log prices\" — never \"we accept that log prices have a unit root,\" and never \"log prices are a random walk\" as though it were established.</p>" },
    { q:"Why does the Augmented Dickey-Fuller test offer a version with a linear deterministic trend, and what goes wrong if you choose the wrong specification?",
      short:"Because a series can drift from a stochastic trend or from a deterministic one and the two need different models; omitting a real trend term leaves the test unable to reject, and including a spurious one throws away power.",
      model:"<p><b>Why the option exists.</b> There are two quite different reasons a series might drift upward over time, and they call for different models:</p><ul><li><b>A stochastic trend</b> — a unit root. Shocks are permanent; the series has no level to return to and wanders indefinitely.</li><li><b>A deterministic trend</b> — the series is stationary <i>around</i> a sloping line. Shocks are temporary; the series returns to the trend line.</li></ul><p>Both produce a chart that rises. Without the trend term in the regression, the test has no way to express the second possibility, so it must attribute any upward drift to the unit root.</p><p><b>What goes wrong.</b></p><ul><li><b>Omitting a trend that is really there:</b> the test is <b>biased toward failing to reject</b>. The genuine deterministic drift is the only way the fitted model can explain the rise, which pushes $\\hat\\phi$ toward 1 — so you conclude \"unit root\" for a series that is actually trend-stationary, and go on to difference data that did not need differencing.</li><li><b>Including a trend that is not there:</b> you spend a degree of freedom and <b>lose power</b>, making it harder to reject a unit root even when the series is stationary.</li></ul><p>So the specification is a modelling decision taken before the test, informed by a plot of the series and by what the quantity is — and the result should be reported together with which version was run, since the conclusion can hinge on it.</p>" },
  ],
},
{
  id:"n18", part:"Part 3",
  source:"Part 3: The ACF and the Ljung-Box Test",
  page:[
    {kind:"h", text:"The Ljung-Box Test"},
    {kind:"p", text:"The sample ACF plots $\\widehat\\rho(h)$ against $h$, with bands marking the values consistent with white noise. The *Ljung-Box* test asks about several lags at once:"},
    {kind:"tex", text:"H_0:\\ \\rho_X(h)=0 \\ \\text{ for \\textbf{all} } h=1,\\ldots,H"},
    {kind:"tex", text:"H_1:\\ \\rho_X(h)\\ne0 \\ \\text{ for \\textbf{at least one} } h=1,\\ldots,H"},
    {kind:"out", text:"Ljung-Box on log returns      (H=10):  p = 0.31\nLjung-Box on SQUARED returns  (H=10):  p = 0.00"},
    {kind:"hand", text:"one test for the whole set of lags\n$\\Rightarrow$ avoids the multiple-comparisons problem\nof eyeballing 20 bars and finding \"a\" significant one"},
    {kind:"ex", text:"What do these two results, taken together, tell you?"},
  ],
  questions:[
    { q:"Answer the Exercise. What do the two Ljung-Box results together establish, and which Part of the course does that lead into?",
      short:"The returns are uncorrelated but their squares are not, so returns are uncorrelated yet dependent — which rules out iid and leads straight into Part 4, ARCH and GARCH.",
      model:"<p><b>Reading them together.</b></p><ul><li>On the <b>log returns</b>, $p=0.31$: we fail to reject at every lag up to 10, so there is no evidence of autocorrelation in the returns themselves. Returns are close to <b>unforecastable from their own past</b> — the weak-form efficiency result, and consistent with the iid assumption of geometric Brownian motion.</li><li>On the <b>squared returns</b>, $p\\approx 0$: we decisively reject. The squares <b>are</b> autocorrelated.</li></ul><p><b>What that combination means.</b> Squared (de-meaned) returns estimate the conditional variance, since $\\E[(X-\\mu)^2]=\\Var(X)$. So dependence in the squares with none in the levels says: <b>the direction of tomorrow's move is unpredictable, but its magnitude is not</b>. A large move today makes a large move tomorrow more likely, whichever way it goes. That is <b>volatility clustering</b>, and it leads directly into Part 4 and the ARCH/GARCH models built to capture it.</p><p>It also shows that \"uncorrelated\" and \"independent\" are genuinely different. The returns are uncorrelated but plainly <b>not independent</b> — if they were, no function of them, squares included, could be autocorrelated.</p>" },
    { q:"Why use Ljung-Box at all, when the ACF plot already has significance bands drawn on it?",
      short:"Because reading twenty bands is an informal multiple comparison with an inflated error rate, and because many individually small autocorrelations can be collectively decisive — which Ljung-Box pools into a single test.",
      model:"<p>Because reading the bands off the plot is an <b>informal multiple comparison</b>, and the test fixes that.</p><ul><li>The bands are calibrated for <b>one</b> lag at a time at (say) 5%. Scan twenty bars of a genuine white-noise series and you should <i>expect</i> about one to poke outside the band. Treating that as a finding is a false positive manufactured by looking at many lags.</li><li>Ljung-Box aggregates $\\widehat\\rho(1),\\ldots,\\widehat\\rho(H)$ into a <b>single statistic with a single p-value</b>, testing the joint null that all of them are zero. One test, one error rate. The handwritten note makes exactly this point.</li><li>It is also <b>more powerful against diffuse dependence</b>: many small autocorrelations, none individually past its band, can together produce a decisive Ljung-Box statistic — a pattern the eye will miss entirely.</li></ul><p>The two are complements rather than substitutes. The test tells you <i>whether</i> there is dependence; the plot tells you <i>where</i> and <i>what shape</i> — a spike at lag 1 only, slow geometric decay, or seasonal spikes — which is what you need to choose a model. And a caution that applies to both: with the long samples typical in finance, a statistically significant autocorrelation can still be far too small to trade on.</p>" },
  ],
},

/* ============================================================== Part 4 */
{
  id:"n19", part:"Part 4",
  source:"Part 4: Volatility and Volatility Clustering",
  page:[
    {kind:"h", text:"Realized Volatility"},
    {kind:"p", text:"Volatility is the standard deviation of returns, conventionally annualized. From $n$ daily log returns,"},
    {kind:"tex", text:"\\widehat\\sigma_{\\text{ann}}=\\sqrt{252\\cdot\\widehat{\\Var}(r_t)}"},
    {kind:"p", text:"Computed on a *rolling window* this gives a series showing how volatility itself moves over time."},
    {kind:"fig", draw:"clustering", text:"Daily log returns for a US equity, 2015–2025. Long calm stretches where the returns barely leave $\\pm1\\%$, interrupted by clusters — early 2020 especially — where several $\\pm5\\%$ days arrive in succession."},
    {kind:"p", text:"Since $\\E[(X-\\mu)^2]=\\Var(X)$, the squared log returns are a proxy for the conditional variance, so clustering is diagnosed from the ACF of the *squared* returns."},
    {kind:"hand", text:"ACF of returns: nothing\nACF of SQUARED returns: slow decay over many lags\n$\\Rightarrow$ the magnitude is persistent, the sign is not"},
    {kind:"ex", text:"What conclusion do you draw from the figure and the note?"},
  ],
  questions:[
    { q:"What conclusion do you draw from the figure and the handwritten note, and why does this constitute a failure of the geometric Brownian motion model?",
      short:"Volatility is not constant — big days cluster, so magnitude is predictable while sign is not — and that is impossible under GBM, which assumes iid normal returns with a single constant $\\sigma$.",
      model:"<p><b>The conclusion.</b> Volatility is <b>not constant</b>. Quiet periods and turbulent periods arrive in runs rather than being scattered at random, and the slow decay in the ACF of the squared returns confirms formally what the figure shows informally: the <b>magnitude</b> of a return is strongly predictable from recent magnitudes, even though the <b>sign</b> is not predictable at all.</p><p><b>Why GBM fails.</b> Geometric Brownian motion assumes log returns are iid Normal$(\\nu,\\sigma^2)$ with a <b>single, constant</b> $\\sigma$. Under that model:</p><ul><li>every day is drawn from the same distribution, so a $\\pm5\\%$ day is exactly as likely in a calm stretch as in a turbulent one;</li><li>the returns are <b>independent</b>, so no function of them — squares included — can be autocorrelated.</li></ul><p>Both predictions are contradicted. The clustering in the figure is impossible under independence, and the ACF of the squares is the formal rejection.</p><p><b>Two consequences worth stating.</b> First, a single $\\widehat\\sigma_{\\text{ann}}$ computed over ten years is an average of regimes that differ enormously, and describes neither. Second, this is the <b>second</b> of the four deficiencies of the lognormal model listed in the notes — heavy tails, volatility clustering, the leverage effect, and discontinuities — and it is what ARCH and GARCH exist to repair, by letting the variance be <b>conditional</b> on the recent past.</p>" },
  ],
},

/* ============================================================== Part 5 */
{
  id:"n20", part:"Part 5",
  source:"Part 5: Black-Scholes and Risk-Neutral Pricing",
  page:[
    {kind:"h", text:"From Expected Payoff to Price"},
    {kind:"p", text:"The Claim gives the expected payoff of a European call under the lognormal model. But the expected payoff is *not* the price — the payoff arrives at time $t$, so it must be discounted:"},
    {kind:"tex", text:"\\text{price}=e^{-rt}\\,\\E\\big((P_t-K)^+\\big)"},
    {kind:"p", text:"There remains the question of what to use for the drift $\\nu$. *Risk-neutral pricing* sets the drift so that the asset grows at the risk-free rate, i.e. $\\nu = r-\\sigma^2/2$."},
    {kind:"p", text:"The five inputs to Black-Scholes are: the current price $P_0$, the strike $K$, the time to expiry $t$, the risk-free rate $r$, and the volatility $\\sigma$."},
    {kind:"hand", text:"four of the five are OBSERVABLE\n$\\sigma$ is not\n$\\Rightarrow$ invert the formula to get IMPLIED volatility"},
    {kind:"ex", text:"Why is it legitimate to price under a drift nobody believes?"},
  ],
  questions:[
    { q:"Explain the distinction between the expected payoff and the price, and why risk-neutral pricing is permitted even though no one believes the asset really grows at the risk-free rate.",
      short:"A price is money today while an expected payoff is money later and risky, so the two are not comparable; risk-neutral pricing is permitted because the payoff can be replicated, and no-arbitrage forces the price to equal the hedge's cost.",
      model:"<p><b>Expected payoff versus price.</b> The expected payoff $\\E((P_t-K)^+)$ is a sum of money <b>received at time $t$</b>. A price is money <b>paid today</b>. The two live at different dates and so are not comparable until one is moved to the other's date, which is what $e^{-rt}$ does. Quoting the expected payoff as the price overstates it, by exactly the discount factor — and the error grows with maturity. This is the same discounting that opens Part 12.</p><p><b>Why risk-neutral pricing is legitimate.</b> It is not a claim about the world; it is a <b>pricing device</b>, justified by replication and no-arbitrage.</p><ul><li>Under the model, the option's payoff can be <b>replicated</b> by a continuously rebalanced portfolio of the underlying and the risk-free asset. If two things deliver identical payoffs in every state, they must cost the same today, or there is an arbitrage.</li><li>The cost of that replicating portfolio turns out <b>not to depend on the real drift</b> $\\nu$. The hedge cancels the directional exposure, leaving only $\\sigma$, $r$, $K$, $t$ and $P_0$ — which is why $\\nu$ is absent from the five inputs.</li><li>Since the answer does not depend on $\\nu$, we are free to choose whichever $\\nu$ makes the calculation easiest. The convenient choice is the one making the asset drift at $r$, because then the discounted expected payoff is the replication cost directly.</li></ul><p>So the honest summary is: the real drift is irrelevant to the price, and the risk-neutral drift is the bookkeeping choice that exploits that fact. It would be wrong to use it to forecast the stock — but we are not forecasting the stock.</p>" },
    { q:"The handwritten note observes that four of the five inputs are observable but $\\sigma$ is not. Explain what implied volatility is, and what the notes conclude from comparing it with historical volatility.",
      short:"Implied volatility is the $\\sigma$ that makes Black-Scholes reproduce the observed market price — the market's own volatility read back out through the model, which is why it is only as meaningful as the model.",
      model:"<p><b>What implied volatility is.</b> Black-Scholes maps $(P_0,K,t,r,\\sigma)$ to a price. Four of those are observable, and the option's market price is observable too — so the equation can be <b>inverted</b>: find the $\\sigma$ that makes the formula reproduce the price actually trading. That value is the <b>implied volatility</b>. It is not estimated from past returns at all; it is the market's $\\sigma$, backed out of what people are paying.</p><p>Note the inversion is well posed because the price is <b>strictly increasing</b> in $\\sigma$ — more volatility means more chance of finishing deep in the money, while the downside is capped at zero — so there is exactly one solution, found numerically (the notes use <code>vollib</code>).</p><p><b>The empirical finding.</b> Implied volatility is typically <b>higher than historical volatility</b>. Two standard readings:</p><ul><li>Options carry insurance value, so buyers pay a <b>risk premium</b> above the actuarially fair price, which shows up as inflated $\\sigma$.</li><li>Black-Scholes assumes lognormal returns, but real returns are heavy-tailed. Extreme moves are more likely than the model allows, so to match the true price of a tail-sensitive instrument the market must feed in a $\\sigma$ larger than the historical one. The excess is partly the model's error being absorbed by its one free parameter.</li></ul><p>That second reading is also why implied volatility varies with strike — the <b>volatility smile</b> or skew. If the model were correct, one $\\sigma$ would price every option on the same underlying; that it does not is the clearest evidence that the lognormal assumption is wrong, and it connects to the <b>leverage effect</b>: downside protection is bid up relative to upside, so out-of-the-money puts carry the highest implied volatilities.</p>" },
  ],
},
{
  id:"n21", part:"Part 5",
  source:"Part 5: Market Indices, the VIX, and the Leverage Effect",
  page:[
    {kind:"h", text:"The VIX and the Leverage Effect"},
    {kind:"p", text:"A *market index* summarizes a collection of stocks. The Dow Jones is *price-weighted*; the S&P 500 and NASDAQ are *market-capitalization weighted*."},
    {kind:"p", text:"The *VIX* is constructed from the implied volatilities of S&P 500 options over roughly a 30-day horizon. It is often called the \"fear index\"."},
    {kind:"fig", shot:"n21_leverage", draw:"vix", shotnote:"how the notes draw the asymmetry: the APARCH response |x| − γ|x|, far steeper on the downside", drawnote:"the same asymmetry as it appears in the data", text:"The VIX plotted against the S&P 500 over the same period. The two move in opposite directions, and the relationship is visibly asymmetric: sharp market falls produce large VIX spikes, while comparable rallies produce only modest declines in the VIX."},
    {kind:"hand", text:"leverage effect: volatility rises MORE after a fall\nthan it falls after an equal-sized rise\n$\\Rightarrow$ the relationship is ASYMMETRIC"},
    {kind:"ex", text:"What conclusion do you draw from the figure?"},
  ],
  questions:[
    { q:"What conclusion do you draw from the figure, and why is the asymmetry — not merely the negative relationship — the part that matters?",
      short:"The VIX moves opposite to the index and does so asymmetrically; the asymmetry is the leverage effect, and it is the part that matters because a symmetric negative relationship is something GARCH can already produce.",
      model:"<p><b>The conclusion.</b> The VIX and the index are <b>negatively related</b>: when the market falls, expected volatility rises. And the relationship is <b>asymmetric</b> — a 5% fall raises the VIX far more than a 5% rise lowers it. That asymmetry is the <b>leverage effect</b>.</p><p><b>Why the asymmetry is the crucial part.</b> A symmetric negative relationship could be captured by models you already have. GARCH, for instance, drives conditional variance with $a_{t-1}^2$ — a <b>squared</b> shock, which is blind to sign. So standard GARCH can produce volatility clustering, and can produce more volatility around large moves, but it <b>cannot</b> distinguish a 5% fall from a 5% rise. Reproducing the leverage effect requires a model that treats the sign of the shock as informative, which is why asymmetric variants exist.</p><p>The same gap recurs with jumps in Part 11: the Merton model's jump sizes are <b>symmetric</b> on the log scale, so it delivers heavy tails but not skew. The DEJD fixes it by giving up and down jumps separate parameters. The leverage effect is the empirical fact that both repairs are aimed at.</p><p>The name comes from one proposed mechanism: as a firm's equity falls, its debt-to-equity ratio — its leverage — rises, making the remaining equity riskier. Whether or not that is the whole story, the asymmetry is robust in data, and it is the <b>third</b> of the four deficiencies of the lognormal model listed in the notes.</p>" },
  ],
},

/* ============================================================== Part 6 */
{
  id:"n22", part:"Part 6",
  source:"Part 6: The Memoryless Property",
  page:[
    {kind:"h", text:"Interarrival Times"},
    {kind:"p", text:"If events arrive as a Poisson process with rate $\\lambda$, the waiting time $T$ between consecutive events is *exponential* with rate $\\lambda$:"},
    {kind:"tex", text:"f_T(t)=\\lambda e^{-\\lambda t},\\quad t>0,\\qquad \\E(T)=\\frac{1}{\\lambda},\\qquad \\Var(T)=\\frac{1}{\\lambda^2}"},
    {kind:"p", text:"The exponential distribution is *memoryless*:"},
    {kind:"tex", text:"P(T>s+t \\mid T>s)=P(T>t) \\quad\\text{for all } s,t>0"},
    {kind:"hand", text:"the process does not \"age\"\nhaving waited an hour already tells you NOTHING\nabout how much longer you will wait"},
    {kind:"ex", text:"Verify the memoryless property from the survival function, and say what it means for jump modelling."},
  ],
  questions:[
    { q:"Verify the memoryless property from the exponential survival function, and explain what it implies about a Poisson process.",
      short:"$P(T>s+t\\mid T>s)=e^{-\\lambda t}=P(T>t)$, so the process forgets how long it has waited — which is what keeps the Poisson rate constant and the arrivals genuinely unpredictable.",
      model:"<p><b>The verification.</b> The survival function is $P(T>t)=e^{-\\lambda t}$, since $\\int_t^\\infty \\lambda e^{-\\lambda u}du = e^{-\\lambda t}$. Then, because $\\{T>s+t\\}\\subset\\{T>s\\}$,</p><p>$P(T>s+t \\mid T>s)=\\dfrac{P(T>s+t)}{P(T>s)}=\\dfrac{e^{-\\lambda(s+t)}}{e^{-\\lambda s}}=e^{-\\lambda t}=P(T>t).$</p><p>The $e^{-\\lambda s}$ cancels exactly — which is the whole proof, and it works only because the survival function is an exponential.</p><p><b>What it implies.</b> The elapsed waiting time carries <b>no information</b> about the remaining waiting time. A process that has been quiet for an hour is, going forward, statistically indistinguishable from one that has just fired. The process does not age.</p><p>This is the continuous-time face of the assumption built into the Poisson process from its binomial construction: divide time into tiny subintervals and let each one independently decide, with the same probability, whether an event occurs. <b>Independence</b> across subintervals plus a <b>constant</b> rate is precisely memorylessness. It also connects to the Markov property of Part 14 — the past is irrelevant once you know the present — and the exponential is the <i>only</i> continuous distribution with this property.</p>" },
    { q:"For modelling jumps in a price series, is memorylessness a reasonable assumption? Argue both sides.",
      short:"In favour: genuine news has no schedule, and anticipated arrivals would already be priced in. Against: real jumps bunch around announcements and crises, so a constant rate is clearly wrong.",
      model:"<p><b>In favour.</b></p><ul><li>Jumps are driven by <b>news</b>, and genuinely unanticipated news has no schedule. If the arrival of surprise were predictable from how long we had waited, it would be partly anticipated and partly priced in already.</li><li>It is the <b>minimal</b> assumption: a constant rate and independent arrivals, with one parameter $\\lambda$. Starting anywhere else means claiming to know something about jump timing, which needs evidence.</li><li>It makes everything tractable — closed-form counts, exponential waits, the superposition result that lets two jump streams be pooled into one, as in Part 11.</li></ul><p><b>Against.</b></p><ul><li>Real jumps <b>cluster</b>, just as volatility does. A crash is typically followed by more large moves within days, which a constant-rate process cannot produce: under memorylessness the chance of a jump tomorrow is the same whether or not one occurred today.</li><li>Some news is <b>scheduled</b> — earnings dates, central bank meetings, data releases — so the rate is demonstrably higher on known days. That is a deterministic violation of a constant $\\lambda$.</li><li>A constant rate also implies the <b>number</b> of jumps in a fixed window has mean equal to its variance, since the count is Poisson($\\lambda T$). Clustered jumps are overdispersed relative to that.</li></ul><p><b>Where that leaves it.</b> Memorylessness is a deliberate simplification, like constant $\\sigma$ in Part 1. It buys an enormous amount of tractability and is the right starting point, but it is the same kind of assumption that volatility clustering falsified for GBM — and the models that relax it (self-exciting, or Hawkes, processes) do so by letting $\\lambda$ depend on the recent history, which is exactly what memorylessness forbids.</p>" },
  ],
},

/* ============================================================== Part 7 */
{
  id:"n23", part:"Part 7",
  source:"Part 7: The Merton Jump Diffusion Model",
  page:[
    {kind:"h", text:"The Merton Jump Diffusion Model"},
    {kind:"p", text:"The lognormal model is modified by adding a jump component. On the log scale, over a period of length $t$, the log return is"},
    {kind:"tex", text:"r_t = \\nu t + \\sigma W(t) + \\sum_{i=1}^{N(t)} J_i"},
    {kind:"p", text:"where $N(t)$ is a Poisson process with rate $\\lambda$ counting the jumps, and the jump sizes $J_i$ are iid $\\text{Normal}(\\mu_J, \\sigma_J^2)$, independent of $W$ and $N$."},
    {kind:"p", text:"The resulting distribution of $r_t$ is a *mixture* of normals, one component for each possible number of jumps, weighted by the Poisson probabilities."},
    {kind:"hand", text:"a key limitation:\nONE Poisson process for all jumps, and the jump size\ndistribution is SYMMETRIC about zero on the log scale\n$\\Rightarrow$ heavy tails, but no skew"},
    {kind:"ex", text:"Which deficiency of the lognormal model does this fix, and which does it not?"},
  ],
  questions:[
    { q:"Explain how adding a jump term produces heavy tails, using the mixture structure described on the page.",
      short:"Conditioning on the number of jumps makes the return a mixture of normals with different variances, and a variance mixture of normals has excess kurtosis above zero even though every component is normal.",
      model:"<p><b>The mixture.</b> Condition on the number of jumps. Given $N(t)=k$, the log return is</p><p>$\\nu t + \\sigma W(t) + \\sum_{i=1}^{k}J_i \\;\\sim\\; \\text{Normal}\\big(\\nu t + k\\mu_J,\\ \\sigma^2 t + k\\sigma_J^2\\big),$</p><p>a sum of independent normals. So unconditionally $r_t$ is a <b>Poisson mixture of normals</b>: component $k$ has weight $e^{-\\lambda t}(\\lambda t)^k/k!$ and variance $\\sigma^2 t + k\\sigma_J^2$.</p><p><b>Why that is heavy-tailed.</b> A mixture of normals with a <b>common mean but different variances</b> always has kurtosis above 3. Intuitively: most of the time no jump occurs, and the return is drawn from the narrow $k=0$ component, so the centre of the distribution is tall and tight. Occasionally one or more jumps occur and the return is drawn from a much wider component, putting mass far out in the tails. Compared with a single normal matched on overall variance, you get <b>more mass at the centre and more in the tails, and less in between</b> — which is precisely leptokurtosis, the shape the KDE and QQ plots showed in Part 2.</p><p>The mechanism is worth stating generally: <b>randomising the variance creates excess kurtosis</b>. That is also why GARCH, which lets the conditional variance move, produces heavy unconditional tails from conditionally normal innovations.</p>" },
    { q:"Answer the Exercise: of the four listed deficiencies of the lognormal model, which does the Merton model repair and which does it leave untouched?",
      short:"It repairs discontinuities directly and heavy tails as a side effect; it leaves volatility clustering alone, because Poisson arrivals are memoryless, and the leverage effect alone, because its jump sizes are symmetric.",
      model:"<p>The four deficiencies listed in the notes are <b>heavy tails</b>, <b>volatility clustering</b>, the <b>leverage effect</b>, and <b>discontinuities in prices</b>.</p><p><b>Repaired.</b></p><ul><li><b>Discontinuities.</b> Directly and by construction — the model literally adds jumps, which is the deficiency it was built for.</li><li><b>Heavy tails.</b> As a consequence of the mixture structure above.</li></ul><p><b>Not repaired.</b></p><ul><li><b>Volatility clustering.</b> The jumps arrive as a Poisson process with a <b>constant</b> rate $\\lambda$, and the diffusion has a constant $\\sigma$. Nothing in the model lets today's activity raise tomorrow's, so turbulent and calm periods cannot occur in runs. That needs ARCH/GARCH, or a self-exciting jump process.</li><li><b>The leverage effect.</b> This is the one the handwritten note singles out, and it is the motivation for Part 11. There is a single Poisson process describing the occurrence of jumps, and the jump size distribution on the log scale is <b>symmetric</b> about zero — the $J_i$ are Normal$(\\mu_J,\\sigma_J^2)$, which is symmetric about its own mean. So Merton can make the tails heavy on both sides, but it cannot make the <b>downside</b> tail heavier than the upside one. It has no way to say that crashes are both more frequent and larger than rallies.</li></ul><p>That precise gap is what the double exponential jump diffusion of Part 11 is designed to close, by giving up jumps and down jumps separate rates and separate exponential size distributions.</p>" },
  ],
},

/* ============================================================== Part 8 */
{
  id:"n24", part:"Part 8",
  source:"Part 8: The Likelihood Function",
  page:[
    {kind:"h", text:"Maximum Likelihood"},
    {kind:"p", text:"Given iid observations $x_1,\\ldots,x_n$ from a density $f(x\\mid\\theta)$, the *likelihood* and *log-likelihood* are"},
    {kind:"tex", text:"L(\\theta)=\\prod_{i=1}^{n}f(x_i\\mid\\theta),\\qquad \\ell(\\theta)=\\sum_{i=1}^{n}\\log f(x_i\\mid\\theta)"},
    {kind:"p", text:"The *maximum likelihood estimate* $\\widehat\\theta$ is the value of $\\theta$ maximizing $\\ell(\\theta)$. It is found by solving $\\ell'(\\theta)=0$ where possible, and numerically otherwise."},
    {kind:"hand", text:"$L$ is a function of $\\theta$, with the DATA held fixed.\nNot a probability of $\\theta$ — $\\theta$ is not random here.\n\"Which $\\theta$ makes what I saw most plausible?\""},
    {kind:"code", text:"from scipy.optimize import minimize\nnegll = lambda p: -np.sum(t.logpdf(x, df=p[0], loc=p[1], scale=p[2]))\nout = minimize(negll, x0=[5, 0, 1])"},
    {kind:"ex", text:"Why maximize the log-likelihood rather than the likelihood itself?"},
  ],
  questions:[
    { q:"Answer the Exercise: why work with $\\ell(\\theta)$ rather than $L(\\theta)$, given that they have the same maximizer?",
      short:"Same maximiser, but the log avoids numerical underflow, turns a product into a sum that is easy to differentiate, and keeps the numbers in a representable range.",
      model:"<p>They do have the same maximizer — $\\log$ is strictly increasing, so it preserves the location of the maximum. The reasons are entirely practical, and there are three.</p><ul><li><b>Numerical underflow.</b> $L(\\theta)$ is a product of $n$ densities, each typically well below 1. With $n$ in the thousands, that product is around $10^{-3000}$ and evaluates to exactly <code>0.0</code> in floating point — the function becomes flat zero everywhere and no optimizer can find anything. Summing logs keeps every quantity in a representable range. This is the reason that actually bites in code.</li><li><b>Differentiation.</b> Differentiating a product of $n$ terms requires the product rule $n$ times; differentiating a sum is term by term. $\\ell'(\\theta)=\\sum_i \\partial_\\theta \\log f(x_i\\mid\\theta)$ is immediate, which is what makes closed-form MLEs obtainable at all.</li><li><b>Analytic simplification.</b> Most distributions used here are exponential-family, so their densities contain $e^{(\\cdot)}$. Taking logs cancels the exponential outright — for the normal, $\\ell$ reduces to a sum of squares, from which $\\widehat\\mu=\\bar x$ falls out in two lines.</li></ul><p>Note the code reflects all of this: it sums <code>logpdf</code> rather than multiplying <code>pdf</code>, and it <b>negates</b>, because <code>minimize</code> minimizes and we want a maximum.</p>" },
    { q:"The handwritten note insists that $L(\\theta)$ is not a probability of $\\theta$. Explain the distinction and why it matters.",
      short:"Because $\\theta$ is not random here: $L(\\theta)$ is a density in $x$ read backwards, it does not integrate to 1 over $\\theta$, and only ratios of likelihoods carry meaning.",
      model:"<p><b>The distinction.</b> $f(x\\mid\\theta)$ is one formula that can be read in two directions:</p><ul><li>As a <b>density in $x$ with $\\theta$ fixed</b>: this is a probability density. It integrates to 1 over $x$, and asks \"given this parameter, what data are likely?\"</li><li>As a <b>likelihood in $\\theta$ with $x$ fixed</b>: this is what we maximize. It asks \"given the data I actually observed, which parameter would have made that observation most plausible?\"</li></ul><p>The second is <b>not a probability distribution over $\\theta$</b>. It does not integrate to 1 over $\\theta$, and it need not be finite when integrated at all. In this framework $\\theta$ is a <b>fixed unknown constant</b>, not a random variable, so it has no distribution to speak of.</p><p><b>Why it matters.</b></p><ul><li>It fixes how a result may be <b>stated</b>. \"The probability that $\\theta=0.3$ is highest\" is meaningless here. The correct statement is that $\\widehat\\theta=0.3$ is the value under which the observed data are most likely. The same care governs confidence intervals: the interval is random, $\\theta$ is not, so the coverage statement is about the procedure, not about $\\theta$.</li><li>It locates where the randomness lives, which is what makes the sampling theory of Part 9 coherent. $\\widehat\\theta$ is random because the <b>data</b> are random — so it has a sampling distribution, a variance, and an asymptotic normal approximation, all of which are statements about repeated sampling rather than about $\\theta$.</li><li>Assigning probability to $\\theta$ is a <b>Bayesian</b> move, which requires a prior and is a different framework. Mixing the two vocabularies is a standard way to lose marks.</li></ul>" },
  ],
},

/* ============================================================== Part 9 */
{
  id:"n25", part:"Part 9",
  source:"Part 9: Properties of MLEs and the Delta Method",
  page:[
    {kind:"h", text:"Asymptotic Properties"},
    {kind:"p", text:"Under regularity conditions the MLE is *consistent* and *asymptotically normal*:"},
    {kind:"tex", text:"\\widehat\\theta \\ \\dot\\sim\\ \\text{Normal}\\!\\left(\\theta,\\ \\frac{1}{I(\\theta)}\\right)"},
    {kind:"p", text:"where $I(\\theta)$ is the *Fisher information*. In practice $I(\\theta)$ is approximated by the observed information, the negative Hessian of the log-likelihood evaluated at $\\widehat\\theta$."},
    {kind:"p", text:"The MLE is also *equivariant*: if $\\widehat\\theta$ is the MLE of $\\theta$, then $g(\\widehat\\theta)$ is the MLE of $g(\\theta)$. Its standard error follows from the *Delta Method*:"},
    {kind:"tex", text:"\\Var\\big(g(\\widehat\\theta)\\big)\\ \\approx\\ \\big[g'(\\theta)\\big]^2\\,\\Var\\big(\\widehat\\theta\\big)"},
    {kind:"hand", text:"curvature of $\\ell$ at the peak = information\nsharp peak $\\Rightarrow$ large $I$ $\\Rightarrow$ small variance\nflat peak $\\Rightarrow$ small $I$ $\\Rightarrow$ large variance"},
    {kind:"ex", text:"Explain the handwritten note: why is curvature information?"},
  ],
  questions:[
    { q:"Answer the Exercise: explain why the curvature of the log-likelihood at its maximum measures how much information the data carry about $\\theta$.",
      short:"Because curvature measures how fast the fit deteriorates as you move away from $\\widehat\\theta$: a sharp peak means nearby values explain the data much worse, so the data discriminate well between them.",
      model:"<p>Because curvature measures <b>how sharply the data discriminate between nearby parameter values</b>.</p><p><b>The sharp case.</b> If $\\ell$ has a sharp peak at $\\widehat\\theta$, then moving even a little away from $\\widehat\\theta$ makes the observed data markedly less likely. The data are therefore saying something decisive about where $\\theta$ is: only a narrow range of values is consistent with what we saw.</p><p><b>The flat case.</b> If $\\ell$ is nearly flat near its maximum, a wide range of $\\theta$ values explains the data almost equally well. The data barely distinguish between them, so the estimate is correspondingly uncertain — and a small perturbation to the sample could move $\\widehat\\theta$ a long way.</p><p><b>Where the formula comes from.</b> Second-order Taylor expansion of $\\ell$ about $\\widehat\\theta$ gives</p><p>$\\ell(\\theta)\\approx \\ell(\\widehat\\theta)+\\tfrac12\\ell''(\\widehat\\theta)(\\theta-\\widehat\\theta)^2,$</p><p>with no linear term because $\\ell'(\\widehat\\theta)=0$. So the likelihood is locally a <b>Gaussian bump</b> whose width is governed by $|\\ell''|$. Larger $|\\ell''|$ — more curvature — means a narrower bump. Since $I(\\theta)=-\\E[\\ell''(\\theta)]$ and $\\Var(\\widehat\\theta)\\approx 1/I(\\theta)$, more curvature gives smaller variance. The negative sign is just because $\\ell''<0$ at a maximum.</p><p>Note also that $I$ grows with $n$ — each observation contributes — which is where the usual $1/\\sqrt{n}$ shrinkage of the standard error comes from. And since $1/I(\\theta)$ is the <b>Cramér-Rao lower bound</b>, the MLE is asymptotically as precise as any unbiased estimator can be.</p>" },
    { q:"A fitted model gives $\\widehat\\lambda$ with a standard error, and you need a standard error for the mean waiting time $1/\\widehat\\lambda$. Explain how the Delta Method supplies it, and when it should not be trusted.",
      short:"Take $1/\\widehat\\lambda$ by invariance, then apply the delta method: $\\mathrm{SE}(1/\\widehat\\lambda)\\approx \\mathrm{SE}(\\widehat\\lambda)/\\widehat\\lambda^{2}$.",
      model:"<p><b>The estimate itself</b> comes free from <b>equivariance</b>: since $1/\\lambda$ is a function of $\\lambda$, the MLE of $1/\\lambda$ is simply $1/\\widehat\\lambda$. No refitting is required.</p><p><b>The standard error.</b> With $g(\\lambda)=1/\\lambda$ we have $g'(\\lambda)=-1/\\lambda^2$, so</p><p>$\\Var(1/\\widehat\\lambda)\\approx \\dfrac{1}{\\widehat\\lambda^{4}}\\Var(\\widehat\\lambda), \\qquad SE(1/\\widehat\\lambda)\\approx \\dfrac{SE(\\widehat\\lambda)}{\\widehat\\lambda^{2}}.$</p><p><b>Why it works.</b> Take a first-order Taylor expansion of $g$ about $\\theta$: $g(\\widehat\\theta)\\approx g(\\theta)+g'(\\theta)(\\widehat\\theta-\\theta)$. Locally $g$ is a <b>linear</b> function of $\\widehat\\theta$, and a linear function of an approximately normal variable is approximately normal with variance scaled by the squared slope. The derivative is the exchange rate between uncertainty in $\\theta$ and uncertainty in $g(\\theta)$.</p><p><b>When not to trust it.</b></p><ul><li><b>$g$ is strongly curved over the plausible range of $\\widehat\\theta$.</b> The linearisation is only local; if $SE(\\widehat\\theta)$ is large relative to the scale on which $g$ bends, one slope does not describe the map. Here that means a $\\widehat\\lambda$ near zero, where $1/\\lambda$ explodes.</li><li><b>$g'(\\theta)\\approx 0$.</b> The leading term vanishes and the approximation returns a variance near zero, which is spurious — a second-order expansion is needed.</li><li><b>Small $n$.</b> The method inherits the asymptotic normality of $\\widehat\\theta$; if that approximation is poor, so is this one.</li></ul><p>It also tends to give <b>symmetric</b> intervals for quantities whose sampling distribution is genuinely skewed. Where accuracy matters, transforming to a scale on which normality holds better, or bootstrapping, is preferable.</p>" },
  ],
},

/* ============================================================= Part 10 */
{
  id:"n26", part:"Part 10",
  source:"Part 10: AIC and BIC",
  page:[
    {kind:"h", text:"Information Criteria"},
    {kind:"p", text:"Models of differing complexity cannot be compared on likelihood alone, since a larger model can always achieve a higher maximized likelihood. The criteria penalize the number of parameters $p$:"},
    {kind:"tex", text:"\\text{AIC}=-2\\ell(\\widehat\\theta)+2p, \\qquad \\text{BIC}=-2\\ell(\\widehat\\theta)+p\\log n"},
    {kind:"p", text:"In both cases, *smaller is better*."},
    {kind:"out", text:"model        logLik     p    AIC       BIC\nNormal      -4346.11    2   8696.2    8708.6\nGED         -4023.61    3   8053.2    8071.8\nNonstd T    -3982.99    3   7972.0    7990.6\nSkewed T    -3980.38    4   7968.8    7993.6"},
    {kind:"hand", text:"BIC penalty $p\\log n$ grows with $n$; AIC's $2p$ does not\n$\\Rightarrow$ BIC picks SMALLER models as the sample grows"},
    {kind:"ex", text:"Which model do you select, and do AIC and BIC agree?"},
  ],
  questions:[
    { q:"Answer the Exercise using the printed output, and explain why the two criteria can disagree.",
      short:"AIC takes the skewed $t$ and BIC the nonstandard $t$; they disagree because the fourth parameter's gain lands between AIC's penalty of 2 and BIC's penalty of $\\log n \\approx 7.8$.",
      model:"<p><b>Reading the table.</b> By <b>AIC</b>, the smallest value is the skewed $t$ at 7968.8, just below the nonstandardized $t$ at 7972.0. By <b>BIC</b>, the smallest is the nonstandardized $t$ at 7990.6, with the skewed $t$ at 7993.6. <b>So they disagree</b>, and they disagree precisely on whether the fourth parameter — the skewness — earns its place.</p><p><b>Why.</b> Going from the nonstandardized to the skewed $t$ buys a log-likelihood improvement of only $3982.99-3980.38=2.61$, i.e. $-2\\Delta\\ell = 5.2$. AIC charges $2$ for the extra parameter, and $5.2>2$, so it accepts. BIC charges $\\log n$, which for a sample of a few thousand is around 8, and $5.2<8$, so it refuses. The improvement is real but small, and it falls between the two penalties.</p><p><b>The general reason they differ.</b> They are answering different questions. <b>AIC</b> targets <b>predictive accuracy</b> — it estimates out-of-sample performance and is content to keep a parameter that helps prediction even slightly. <b>BIC</b> approximates a <b>Bayesian model-selection</b> criterion and targets identifying the true model; it is consistent, so as $n\\to\\infty$ it selects the correct model with probability 1, which requires a penalty that grows with $n$. The handwritten note states the practical consequence: BIC picks smaller models, increasingly so as the sample grows.</p><p><b>What to report.</b> Both, with the disagreement stated. Either choice is defensible, and which you prefer depends on whether you want the best forecasts or the most parsimonious description. What is clear from the table either way is that <b>all three heavy-tailed alternatives beat the normal by an enormous margin</b> — around 700 AIC units — so the substantive conclusion does not depend on resolving the tie.</p>" },
    { q:"Explain, in your own words, why \"simply maximizing the likelihood leads to overfitting\" — and why the penalty is a sensible remedy.",
      short:"Because nesting makes the maximised likelihood non-decreasing in the number of parameters, so likelihood alone always picks the biggest model; a penalty makes a model win only if its gain exceeds the cost of the parameters that bought it.",
      model:"<p><b>Why the likelihood alone fails.</b> The models being compared are <b>nested</b>, or effectively so: the normal is a limiting case of the $t$, and the $t$ is a special case of the skewed $t$ with the skew parameter set to zero. A larger model can always reproduce whatever the smaller one did, by setting the extra parameters to the values that recover it — and then do at least slightly better by tuning them. So <b>the maximized likelihood is non-decreasing in the number of parameters, automatically</b>. Ranking by likelihood therefore always selects the largest model on offer, whatever the data say, which makes it useless as a criterion.</p><p><b>What goes wrong substantively.</b> The extra flexibility is partly spent fitting the <b>particular noise</b> in this sample rather than structure that will recur. The improvement is real in-sample and illusory out-of-sample, which is the definition of overfitting — and it is why the in-sample fit of a complex model systematically overstates how well it will do on new data.</p><p><b>Why a penalty is the right remedy.</b> It forces every additional parameter to <b>pay its way</b>: a parameter is kept only if it improves $-2\\ell$ by more than it costs. That converts an always-increasing quantity into one with an interior optimum, so the criterion can genuinely prefer a smaller model.</p><p>The specific sizes are not arbitrary. AIC's $2p$ is an estimate of the in-sample optimism — roughly how much the fitted log-likelihood overstates out-of-sample performance — so minimising AIC is approximately minimising expected prediction error. BIC's $p\\log n$ comes from a Laplace approximation to the marginal likelihood, and grows with $n$ because with more data the evidence required to justify extra complexity should rise.</p>" },
  ],
},

/* ============================================================= Part 11 */
{
  id:"n27", part:"Part 11",
  source:"Part 11: The DEJD Model — Kou's Formulation",
  page:[
    {kind:"h", text:"Jump Sizes in the DEJD Model"},
    {kind:"p", text:"In Kou's formulation, jumps arrive as a single Poisson process with rate $\\lambda$. Each jump is an *up* jump with probability $p$ and a *down* jump with probability $1-p$. On the log scale the sizes are exponential:"},
    {kind:"tex", text:"Y \\sim \\begin{cases}\\text{Exponential}(\\eta_1) & \\text{with probability } p \\ \\ (\\text{up})\\\\ -\\text{Exponential}(\\eta_2) & \\text{with probability } 1-p \\ \\ (\\text{down})\\end{cases}"},
    {kind:"p", text:"If $\\eta_1=\\eta_2$ the two-sided exponential is the *double exponential*, or Laplace, distribution — hence the model's name."},
    {kind:"hand", text:"$\\eta_1 \\ne \\eta_2 \\Rightarrow$ asymmetric\nlarger $\\eta \\Rightarrow$ faster decay $\\Rightarrow$ SMALLER typical jumps\nset $\\eta_2 < \\eta_1$ and $p < 1/2$: down jumps both\nmore frequent AND larger"},
    {kind:"ex", text:"How do the parameters encode the leverage effect?"},
  ],
  questions:[
    { q:"Answer the Exercise: explain precisely how $p$, $\\eta_1$ and $\\eta_2$ let this model express the leverage effect, and why the Merton model cannot.",
      short:"Because $p$ controls how often jumps go each way and $1/\\eta_1,1/\\eta_2$ control how big each kind is, so down jumps can be rarer but larger — producing skew, which Merton's symmetric normal jump sizes cannot.",
      model:"<p><b>The two separate controls.</b></p><ul><li><b>Frequency.</b> $p$ splits the jumps into up and down. Setting $p<1/2$ makes <b>down jumps more frequent</b> — the Poisson rate is still $\\lambda$ overall, but a larger share of those arrivals are falls.</li><li><b>Size.</b> An Exponential($\\eta$) has mean $1/\\eta$, so a <b>larger</b> $\\eta$ means <b>faster decay</b> and <b>smaller</b> typical jumps. Setting $\\eta_2<\\eta_1$ therefore makes down jumps <b>larger on average and with a heavier tail</b> than up jumps.</li></ul><p>Choose both together — $p<1/2$ and $\\eta_2<\\eta_1$ — and the model says crashes are both <b>more frequent and larger</b> than rallies, which is the leverage effect. Crucially these are <b>separate parameters</b>, so the model is not forced to couple the two: you could have frequent small falls, or rare large ones.</p><p><b>Why Merton cannot.</b> Merton has one jump size distribution, Normal$(\\mu_J,\\sigma_J^2)$, which is <b>symmetric about its own mean</b>, and one Poisson process. A negative $\\mu_J$ shifts the whole distribution down, but it cannot make the left tail <b>heavier</b> than the right — the two sides decay at the same rate by construction. So Merton can produce heavy tails on both sides and a downward drift, but not genuine tail asymmetry. That precise limitation is what the notes give as the motivation for the DEJD.</p><p>Note the symmetric case is nested: $\\eta_1=\\eta_2$ and $p=1/2$ gives the Laplace distribution, so the DEJD contains a symmetric model and asymmetry is a testable extension rather than an assumption.</p>" },
    { q:"Why exponential jump sizes specifically, rather than, say, normal ones on each side?",
      short:"Because an exponential on the log scale is a power-law tail on the price scale, and its memorylessness is what makes the first-passage problems in option pricing solvable in closed form.",
      model:"<p><b>Tail behaviour.</b> The exponential has a genuinely heavy tail relative to the normal: it decays like $e^{-\\eta y}$ rather than $e^{-y^2/2\\sigma^2}$. Since the whole purpose of the jump component is to produce extreme moves, a jump distribution whose own tail dies off as fast as a normal's partly defeats the point. The exponential makes very large jumps rare but not negligible, which is what the data show.</p><p><b>Memorylessness, which buys tractability.</b> The exponential is the only continuous distribution with the memoryless property, and that is what makes the DEJD analytically convenient. Kou's results on option pricing and first-passage problems depend on it: conditional on a jump exceeding some level, the overshoot is exponential with the same parameter, which keeps the barrier-crossing calculations closed-form. A two-sided normal gives up those closed forms entirely.</p><p><b>Parsimony and interpretability.</b> One parameter per side, each with a clean reading as the reciprocal of the mean jump size, so a four-parameter jump component ($\\lambda, p, \\eta_1, \\eta_2$) spans frequency, direction and the two magnitudes with nothing redundant.</p><p><b>It connects the two formulations.</b> Ramezani and Zeng model jumps <b>multiplicatively</b> on the price scale, with Pareto up jumps on $(1,\\infty)$ and Beta down jumps on $(0,1)$. A Pareto on $(1,\\infty)$ has a log that is <b>exponential</b> on $(0,\\infty)$ — so the exponential choice on the log scale is exactly what makes the two descriptions the same model in different coordinates. That equivalence would not hold for a normal jump size.</p>" },
  ],
},
];
