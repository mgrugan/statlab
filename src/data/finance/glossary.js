/* 36-466/666 — a one-breath refresher for every named object in the model
 * answers. The answers name things (Jarque-Bera, KDE, APARCH) without
 * stopping to say what they are; this is what gets attached to them.
 *
 * Each entry has:
 *   what  — what the thing IS, in one sentence.
 *   tells — what it tells you, or what it is for. For a diagnostic, this
 *           is the part that matters: what a rejection or a shape MEANS.
 *   trap  — optional: the mistake people make with it.
 *
 * `alt` lists other spellings that should also be marked up.
 */

export const GLOSSARY = {
  /* ---------------------------------------------------------- diagnostics */
  normalProbabilityPlot: {
    term: "normal probability plot", alt: ["QQ plot", "QQ plots", "normal probability plots", "probability plot"],
    part: "Part 2",
    what: "The sorted sample values plotted against the quantiles a standard normal would give. Also called a QQ plot.",
    tells: "If the data are normal the points fall on a straight line. Both ends bending AWAY from the line means heavy tails; both bending TOWARD it means light tails; one end off and the other on means skew.",
    trap: "A straight line is enough — it need not be the line y = x, because any normal gives a straight line with intercept μ and slope σ.",
  },
  excessKurtosis: {
    term: "excess kurtosis", alt: ["kurtosis", "leptokurtosis", "leptokurtic"],
    part: "Part 2",
    what: "The fourth standardized moment, E[((X−μ)/σ)⁴], minus 3. Every normal has kurtosis exactly 3, so subtracting it puts the normal at zero.",
    tells: "Above zero means fatter tails than a normal — more probability far from the mean. Daily equity returns typically come in around +4 to +8, which is enormous.",
    trap: "It is driven almost entirely by a handful of extreme observations, so it is a noisy statistic even at large n.",
  },
  skewness: {
    term: "skewness", alt: ["skew", "skewed"],
    part: "Part 2",
    what: "The third standardized moment, E[((X−μ)/σ)³]. Zero for any symmetric distribution.",
    tells: "Negative means a longer left tail — occasional large losses not matched by equally large gains. For equities it is usually mildly negative, and it is the distributional footprint of the leverage effect.",
  },
  kde: {
    term: "KDE", alt: ["kernel density estimate", "kernel density estimation", "kernel density"],
    part: "Part 2",
    what: "Kernel density estimation: a smooth estimate of a density built by placing a small bump (the kernel) at every observation and adding them up.",
    tells: "Overlay it on a fitted model density to see where the model is wrong. Plotted on a LOG scale it exposes the tails, which is where the normal fails and where a linear plot shows nothing.",
    trap: "The bandwidth matters enormously and the choice of kernel barely matters at all. Too small and you fit noise; too large and you wash out the shape.",
  },
  jarqueBera: {
    term: "Jarque-Bera", alt: ["Jarque–Bera", "JB statistic"],
    part: "Part 2",
    what: "A normality test built from exactly two numbers — the sample skewness and the sample excess kurtosis — combined into a statistic that is χ² with 2 df under normality.",
    tells: "A large value says the SHAPE of the data is not normal. It does not say in which direction; read the skewness and kurtosis themselves for that.",
    trap: "It has a factor of n in front, so at n in the thousands it rejects for departures far too small to matter. Treat it as confirmation of an effect you have already seen, never as the evidence itself.",
  },
  shapiroWilk: {
    term: "Shapiro-Wilk", alt: ["Shapiro–Wilk"],
    part: "Part 2",
    what: "Another test of normality, based on how well the ordered sample matches the expected normal order statistics — essentially a formal version of the normal probability plot.",
    tells: "Same role as Jarque-Bera, and the same caveat: at large n it rejects almost automatically.",
  },
  acf: {
    term: "ACF", alt: ["autocorrelation function", "autocorrelations", "autocorrelation"],
    part: "Part 3",
    what: "The autocorrelation function: the correlation between the series and itself h steps back, plotted against h.",
    tells: "For returns it should show nothing — returns are uncorrelated. For SQUARED returns a slow decay over many lags is volatility clustering. For PRICES a decay so slow it looks linear is the signature of a unit root.",
    trap: "A flat ACF does not mean independence. It rules out LINEAR dependence only, and GARCH is the standard counterexample.",
  },
  ljungBox: {
    term: "Ljung-Box", alt: ["Ljung–Box", "portmanteau test"],
    part: "Part 3",
    what: "A single test that pools the first m sample autocorrelations into one χ² statistic, instead of eyeballing m separate bars on an ACF plot.",
    tells: "Run on the returns it should NOT reject. Run on the SQUARED returns it rejects hard on real data, and that pair of results is the formal diagnosis of volatility clustering.",
    trap: "The answer depends on m. Choose m in advance — trying several and reporting the smallest p-value is multiple testing.",
  },
  adf: {
    term: "ADF test", alt: ["Augmented Dickey-Fuller", "Augmented Dickey–Fuller", "ADF"],
    part: "Part 3",
    what: "The Augmented Dickey-Fuller test. Its null hypothesis is that the series HAS a unit root — i.e. that it is a random walk and non-stationary.",
    tells: "Failing to reject on prices and rejecting decisively on returns is the expected pattern, and it is why the course models returns rather than prices.",
    trap: "Rejecting says 'not a unit root'. It does not say the series is well behaved, and it will keep rejecting if you over-difference.",
  },
  durbinWatson: {
    term: "Durbin-Watson", alt: ["Durbin–Watson"],
    part: "Part 7",
    what: "A regression diagnostic for first-order autocorrelation in the residuals. Roughly 2 means none.",
    tells: "It checks the MEAN structure only. It is completely silent about the variance, so it will look fine on financial data that is riddled with volatility clustering.",
  },
  standardizedResiduals: {
    term: "standardized residuals", alt: ["standardised residuals", "standardized residual", "standardised residual"],
    part: "Part 4",
    what: "After fitting a variance model, the returns divided by their own fitted conditional standard deviation: ε̂ₜ = aₜ / σ̂ₜ.",
    tells: "They are what the model CLAIMS is iid. Re-run the ACF, Ljung-Box and the normality checks on them: if clustering is gone but heavy tails remain, the variance model worked and the innovation distribution did not.",
  },

  /* ------------------------------------------------------------- the models */
  lognormalModel: {
    term: "lognormal model", alt: ["lognormal", "geometric Brownian motion", "GBM"],
    part: "Part 1",
    what: "The baseline: prices follow geometric Brownian motion, so log returns are independent and identically distributed Normal(ν, σ²).",
    tells: "It is the model everything else is measured against. Black-Scholes is built on it, and the whole course is a catalogue of the four ways it fails.",
  },
  ged: {
    term: "GED", alt: ["generalized error distribution", "generalised error distribution"],
    part: "Part 10",
    what: "The Generalized Error Distribution — a symmetric family with one extra shape parameter β controlling tail weight. β = 2 is exactly the normal; β < 2 is heavier-tailed.",
    tells: "One of the four candidate innovation distributions compared by AIC/BIC. It beats the normal enormously and loses narrowly to the t.",
  },
  nonstandardT: {
    term: "nonstandard t", alt: ["nonstandard", "Student-t", "Student t", "t innovations", "t distribution", "degrees of freedom"],
    part: "Part 10",
    what: "A Student's t rescaled to have a chosen mean and variance, with the degrees of freedom ν left free as a shape parameter.",
    tells: "Small ν means heavy tails; ν → ∞ recovers the normal. Fitted to daily equity returns it typically lands around ν = 4 to 6, which is very heavy.",
  },
  skewedT: {
    term: "skewed t", alt: ["skewed $t$"],
    part: "Part 10",
    what: "A t distribution with one more parameter allowing the two tails to differ in weight.",
    tells: "Fits best of the four candidates by raw likelihood, as it must — it has the most parameters. Whether that is worth the parameter is exactly what AIC and BIC are there to decide.",
  },
  arch: {
    term: "ARCH", alt: ["ARCH(1)"],
    part: "Part 4",
    what: "Autoregressive Conditional Heteroskedasticity: σₜ² = ω + α aₜ₋₁². Today's variance is driven by yesterday's squared return.",
    tells: "It is the first model in which the variance is allowed to change over time, and it is the repair for volatility clustering. Stationary provided α < 1.",
    trap: "An ARCH series is uncorrelated but NOT independent — the returns have a flat ACF while their squares do not.",
  },
  garch: {
    term: "GARCH", alt: ["GARCH(1,1)", "GARCH model"],
    part: "Part 4",
    what: "σₜ² = ω + α aₜ₋₁² + β σₜ₋₁². ARCH plus a term carrying yesterday's VARIANCE forward, which gives long memory without a huge α.",
    tells: "α + β is the persistence — how slowly a volatility shock dies away. On daily equity data it is typically 0.98 or higher. The long-run variance is ω / (1 − α − β), and forecasts revert to it at rate (α+β)^h.",
    trap: "It drives the variance with aₜ₋₁², and a square is blind to sign — so plain GARCH structurally cannot produce the leverage effect.",
  },
  aparch: {
    term: "APARCH", alt: ["GJR-GARCH", "asymmetric GARCH"],
    part: "Part 5",
    what: "An asymmetric GARCH variant. The shock enters as (|Xₜ₋₁| − γXₜ₋₁)^δ, so a γ > 0 makes a negative shock count for more than a positive one of the same size.",
    tells: "This is the repair for the leverage effect. The γ is exactly the dial that plain GARCH does not have.",
  },
  mertonModel: {
    term: "Merton jump diffusion", alt: ["Merton model", "Merton"],
    part: "Part 7",
    what: "Geometric Brownian motion plus a compound Poisson jump term. Jumps arrive at rate λ and their sizes are Normal(μ_J, σ_J²) on the log scale.",
    tells: "Repairs two deficiencies at once: discontinuities directly, and heavy tails as a side effect, because a mixture over the number of jumps has excess kurtosis even with normal components.",
    trap: "Its jump sizes are SYMMETRIC about μ_J. It can shift the jumps down but cannot make the down side a different shape from the up side, so it produces no skew.",
  },
  dejd: {
    term: "DEJD", alt: ["Kou model", "Kou's model", "double exponential jump diffusion", "DEJD / Kou"],
    part: "Part 11",
    what: "Double Exponential Jump Diffusion (Kou). A jump is up with probability p and exponential with mean 1/η₁, or down with probability 1−p and exponential with mean 1/η₂, on the log scale.",
    tells: "Separating frequency (p) from magnitude (1/η₁, 1/η₂) on each side lets the model be asymmetric, so it produces SKEW as well as heavy tails — which Merton cannot.",
  },
  poissonProcess: {
    term: "Poisson process", alt: ["Poisson", "compound Poisson"],
    part: "Part 6",
    what: "Events arriving in continuous time at constant rate λ, independently. Counts in an interval of length T are Poisson(λT) and the gaps between events are Exponential(λ).",
    tells: "It is the arrival model for jumps. The gaps being exponential makes it memoryless — how long since the last jump tells you nothing about when the next one comes.",
    trap: "Constant rate is clearly false for real jumps, which bunch around announcements and crises. That bunching is volatility clustering again, and no Poisson model captures it.",
  },

  /* ----------------------------------------------------------- the pricing */
  blackScholes: {
    term: "Black-Scholes", alt: ["Black–Scholes"],
    part: "Part 5",
    what: "The closed-form price of a European option under geometric Brownian motion. It takes five inputs: S₀, K, T, r and σ.",
    tells: "Four of the five can be read off a screen. σ cannot — it is about the future — which is the entire reason implied volatility exists.",
    trap: "μ, the expected return on the stock, is nowhere in it. Risk-neutral pricing replaces the drift with r, so two investors who disagree about μ must still agree on the price.",
  },
  impliedVolatility: {
    term: "implied volatility", alt: ["implied volatilities"],
    part: "Part 5",
    what: "The σ you must put into Black-Scholes to make it reproduce the option's observed market price. Found by inverting the formula numerically.",
    tells: "It is the market's own σ, read back out of the price through the model — so it is only as meaningful as the model.",
  },
  volatilitySmile: {
    term: "volatility smile", alt: ["smile"],
    part: "Part 5",
    what: "Implied volatility plotted against strike for a single expiration. Under Black-Scholes it would be a flat line, since there is only one underlying and so only one σ.",
    tells: "It is U-shaped, and for equity indices the left wing is higher. That says the market prices FATTER TAILS than lognormal on both sides, and fatter still on the downside — heavy tails and negative skew, measured in dollars rather than estimated from a return series.",
  },
  riskNeutral: {
    term: "risk-neutral pricing", alt: ["risk-neutral", "risk neutral measure", "risk-neutral measure"],
    part: "Part 5",
    what: "Pricing a claim as its discounted expected payoff under a measure in which every asset drifts at the risk-free rate r rather than at its real-world μ.",
    tells: "It is justified by REPLICATION and no-arbitrage, not by anyone being indifferent to risk. The hedge inherits the drift, so μ cancels; it does not inherit the volatility, so σ survives.",
  },
  vix: {
    term: "VIX", alt: ["fear index"],
    part: "Part 5",
    what: "An index built from the implied volatilities of S&P 500 options over roughly a 30-day horizon.",
    tells: "Plotted against the index it moves the opposite way, and asymmetrically: sharp falls produce large spikes, comparable rallies produce only mild declines. That asymmetry is the leverage effect.",
  },
  leverageEffect: {
    term: "leverage effect",
    part: "Part 5",
    what: "The empirical fact that volatility rises MORE after a fall than it falls after an equal-sized rise.",
    tells: "It is the third deficiency of the lognormal model. The name comes from one proposed mechanism — as equity falls, debt-to-equity rises, making the remaining equity riskier.",
    trap: "The asymmetry is the point, not the negative relationship. A symmetric negative relationship is something GARCH can already produce.",
  },
  payoff: {
    term: "payoff function", alt: ["payoff"],
    part: "Part 1",
    what: "What the contract is worth at expiration as a function of the underlying price. For a European call it is (P_T − K)⁺ = max(P_T − K, 0).",
    tells: "The (·)⁺ encodes the right, not the obligation: the holder walks away when exercising would lose money, so the payoff is bounded below by zero.",
    trap: "Payoff is not profit. The profit curve is the payoff shifted DOWN by the premium paid, and confusing the two is the standard error.",
  },
  putCallParity: {
    term: "put-call parity", alt: ["put–call parity"],
    part: "Part 1",
    what: "C − P = S₀ − K e^(−rT), for a European call and put at the same strike and expiry.",
    tells: "It needs NO model — no GBM, no normality, no volatility. It follows from an algebraic identity between the two payoffs plus no-arbitrage, so every sensible model satisfies it.",
  },

  /* ------------------------------------------------------- estimation theory */
  likelihood: {
    term: "likelihood", alt: ["likelihood function", "L(θ)"],
    part: "Part 8",
    what: "The joint density of the data, read as a function of the PARAMETER with the data held fixed at what was observed.",
    tells: "It ranks parameter values by how unsurprising they make the data. The MLE is the value that maximises it.",
    trap: "It is not a probability distribution over θ — it does not integrate to 1, and L(θ) is not 'the probability that θ is right'.",
  },
  logLikelihood: {
    term: "log likelihood", alt: ["log-likelihood", "ℓ(θ)", "negative log likelihood", "negative log-likelihood"],
    part: "Part 8",
    what: "The log of the likelihood, which turns the product over observations into a sum.",
    tells: "Same maximiser, because log is increasing. Used instead of the likelihood because a product of thousands of densities underflows to zero in floating point, and because sums are far easier to differentiate.",
  },
  mle: {
    term: "MLE", alt: ["maximum likelihood", "maximum likelihood estimate", "maximum likelihood estimator"],
    part: "Part 8",
    what: "The maximum likelihood estimate: the parameter value that maximises the likelihood for the observed data.",
    tells: "Under regularity conditions it is consistent, asymptotically normal and asymptotically efficient — and it is exactly invariant, so the MLE of g(θ) is g(θ̂) at any sample size.",
  },
  fisherInformation: {
    term: "Fisher information", alt: ["information matrix", "observed information"],
    part: "Part 9",
    what: "The expected curvature of the log likelihood at its maximum, I(θ) = E[−ℓ″(θ)].",
    tells: "Curvature IS information. A sharply peaked log likelihood means the data pin the parameter down; a flat one means they do not. The asymptotic variance of the MLE is its inverse, so SE ≈ 1/√(n I).",
  },
  hessian: {
    term: "Hessian",
    part: "Part 9",
    what: "The matrix of second partial derivatives of the log likelihood, used when θ is a vector.",
    tells: "Invert the negative Hessian at θ̂ and you get the estimated covariance matrix: diagonal gives variances (square-root them for standard errors), off-diagonal gives covariances between the estimates.",
    trap: "The off-diagonals are not decoration. Any question about a COMBINATION of parameters — α + β, say — needs them, or the standard error comes out wrong.",
  },
  deltaMethod: {
    term: "delta method",
    part: "Part 9",
    what: "A way to get the variance of a function of estimates: Var(g(θ̂)) ≈ ∇g ᵀ · Var(θ̂) · ∇g.",
    tells: "It is how you attach a standard error to anything you compute FROM a fit — the persistence α+β, the long-run variance, an annualised figure — without refitting anything.",
  },
  leastSquares: {
    term: "least squares", alt: ["ordinary least squares", "OLS", "RSS", "residual sum of squares"],
    part: "Part 7",
    what: "Choosing parameters to minimise the sum of squared differences between observed and fitted values.",
    tells: "It needs only a MEAN specification, so it works where no distribution is credible. Under homoskedastic normal errors it coincides exactly with maximum likelihood.",
    trap: "No likelihood means no standard errors, no AIC, no BIC. And RSS always falls as you add parameters, so it cannot be used to choose between models.",
  },
  weightedLeastSquares: {
    term: "weighted least squares", alt: ["WLS"],
    part: "Part 7",
    what: "Least squares with a weight wᵢ on each term, so some observations count for more than others.",
    tells: "Ideally wᵢ = 1/σᵢ². Used when observations are known to differ in reliability — option quotes at illiquid strikes, for example, where volume stands in as a proxy for precision.",
  },
  meanModel: {
    term: "mean model",
    part: "Part 7",
    what: "A model that specifies only E[Yᵢ] = m(θ, xᵢ), with no distributional assumption attached.",
    tells: "The freedom is that you can fit it with no distributional story. The cost is that you have no likelihood — hence no standard errors, no information criteria, no efficiency claim.",
  },

  /* ------------------------------------------------------ model selection */
  aic: {
    term: "AIC",
    part: "Part 10",
    what: "−2 log L + 2k, where k is the number of free parameters. Smaller is better.",
    tells: "It estimates expected out-of-sample predictive loss. It charges 2 per parameter regardless of n, so it is the more permissive of the two criteria and will never choose a smaller model than BIC.",
  },
  bic: {
    term: "BIC",
    part: "Part 10",
    what: "−2 log L + k log n. Smaller is better.",
    tells: "It approximates the posterior probability of the model and is CONSISTENT — if the true model is among the candidates it finds it eventually. Its penalty grows with n, so it is the stricter criterion for any n above about 7.",
  },
  overfitting: {
    term: "overfitting", alt: ["overfit"],
    part: "Part 10",
    what: "Fitting the noise in this particular sample rather than the structure in the population.",
    tells: "It happens because a larger model can never fit worse — the maximised likelihood is non-decreasing in the number of parameters — so ranking by likelihood alone always picks the most complex candidate. Penalised criteria exist to stop it.",
  },
  nested: {
    term: "nested", alt: ["nested models"],
    part: "Part 10",
    what: "Model A is nested in model B when A is a special case of B, reached by fixing one of B's parameters.",
    tells: "When A is nested in B, B's maximised likelihood is automatically at least as large — so a higher likelihood for B is arithmetic, not evidence.",
  },

  /* ------------------------------------------------------------ time series */
  stationarity: {
    term: "stationarity", alt: ["stationary", "weakly stationary", "weak stationarity"],
    part: "Part 3",
    what: "Weak stationarity asks three things: constant mean, constant finite variance, and a covariance that depends only on the lag h, not on where you are in the series.",
    tells: "It is what makes standard inference valid. Regressions between non-stationary series produce spurious relationships with large R² and significant t-statistics between series that have nothing to do with each other.",
    trap: "A GARCH series IS weakly stationary even though its variance changes daily — the condition is about the UNCONDITIONAL variance, which is constant.",
  },
  unitRoot: {
    term: "unit root", alt: ["random walk", "I(1)", "integrated of order one"],
    part: "Part 3",
    what: "A series like Pₜ = Pₜ₋₁ + εₜ, with no force pulling it back. Its variance grows as t σ², so it is not stationary.",
    tells: "Prices behave this way and returns do not, which is why the course models returns. Differencing once turns I(1) into I(0).",
  },
  whiteNoise: {
    term: "white noise",
    part: "Part 3",
    what: "Mean zero, constant variance, and zero autocorrelation at every lag — but NOT necessarily independence.",
    tells: "iid implies white noise implies weakly stationary, and none of the arrows reverse. Financial returns are the standard example of white noise that is not iid.",
  },
  volatilityClustering: {
    term: "volatility clustering", alt: ["clustering"],
    part: "Part 4",
    what: "Quiet periods and turbulent periods arrive in runs rather than being scattered at random.",
    tells: "It means the MAGNITUDE of a return is predictable from recent magnitudes even though the SIGN is not. It is the second deficiency and the reason ARCH and GARCH exist.",
  },
  persistence: {
    term: "persistence",
    part: "Part 4",
    what: "In a GARCH(1,1), the sum α + β.",
    tells: "It governs how slowly a volatility shock decays. At 0.987 the half-life of a shock is about 54 trading days. It must be below 1 for a long-run variance to exist at all.",
  },
  realizedVolatility: {
    term: "realized volatility", alt: ["realised volatility", "rolling window"],
    part: "Part 4",
    what: "The sample standard deviation of returns over a rolling window of m days, annualised by √252.",
    tells: "Model-free and it is what makes clustering visible in the first place. But the window length is arbitrary, the weights are flat then zero, and it only looks backward — all of which GARCH fixes.",
  },

  /* --------------------------------------------------------------- returns */
  logReturn: {
    term: "log return", alt: ["log returns", "simple return", "simple returns"],
    part: "Part 1",
    what: "rₜ = log(Pₜ / Pₜ₋₁), against the simple return Rₜ = (Pₜ − Pₜ₋₁)/Pₜ₋₁, with rₜ = log(1 + Rₜ).",
    tells: "Log returns TELESCOPE: the k-period log return is the sum of the one-period ones, because the intermediate prices cancel. Simple returns compound multiplicatively and have no such simple mean or variance.",
  },
  sqrtRule: {
    term: "square-root rule", alt: ["√k", "annualized", "annualised", "annualization", "annualisation"],
    part: "Part 1",
    what: "Under iid returns, the mean over k periods scales by k and the standard deviation by √k. Annualising daily figures uses 252 and √252 ≈ 15.87.",
    tells: "Means add and, because of INDEPENDENCE, variances add — and volatility is a square root of a variance. So risk grows more slowly than expected return as the horizon lengthens.",
    trap: "It rests on independence, which Part 4 destroys. It is a lognormal-model result, used everywhere, and known to be wrong at long horizons.",
  },
  brownianMotion: {
    term: "Brownian motion", alt: ["Wiener process"],
    part: "Part 1",
    what: "A continuous process starting at 0, with independent increments, Wₜ − Wₛ ~ N(0, t−s), and continuous paths.",
    tells: "Prices use GEOMETRIC Brownian motion — the exponential of it — because Wₜ itself goes negative and a price cannot, and because what behaves stably is the proportional change, not the absolute one.",
  },
  mixture: {
    term: "mixture",
    part: "Part 7",
    what: "A distribution formed by drawing from one of several component distributions at random.",
    tells: "This is why jump models give heavy tails for free: the return is a mixture over the number of jumps, and a variance mixture of normals has excess kurtosis above zero even though every component is normal.",
  },
  memoryless: {
    term: "memoryless", alt: ["memorylessness", "memoryless property"],
    part: "Part 6",
    what: "P(X > a + b | X > b) = P(X > a). The exponential is the only continuous distribution with this property.",
    tells: "It means the process forgets how long it has been waiting. For jump arrivals it says a long quiet spell does not make a jump any more due.",
  },
  pca: {
    term: "PCA", alt: ["principal components", "principal component analysis"],
    part: "Part 13",
    what: "New orthogonal axes through the sample mean, ordered by how much variance each explains.",
    tells: "On yield curves it compresses the rates for ONE DAY — eleven maturities down to three weights on three fixed shapes (level, slope, curvature). The component variances are the eigenvalues, deliberately unequal and decreasing.",
    trap: "The new coordinates have sample correlation zero and their variances are deliberately UNEQUAL and decreasing — never 'each component explains the same proportion'.",
  },

  /* ------------------------------------------- Section 1, Parts 12 to 16 */
  yieldCurve: {
    term: "yield curve", alt: ["term structure"],
    part: "Part 12",
    what: "The yield to maturity of zero-coupon bonds plotted against maturity, for one issuer on one day.",
    tells: "It is a whole curve rather than a single rate because money has a different price at every horizon. Its usual shapes are upward-sloping, flat and inverted, and its moves decompose into level, slope and curvature.",
  },
  nelsonSiegel: {
    term: "Nelson-Siegel", alt: ["Nelson–Siegel"],
    part: "Part 12",
    what: "A four-parameter parametric form for the whole yield curve: a level term, a slope term and a hump term, plus a decay parameter λ.",
    tells: "It gives a smooth curve from a handful of noisy bond quotes, and its three coefficients line up with the same level, slope and curvature that PCA finds empirically.",
  },
  screePlot: {
    term: "scree plot", alt: ["scree"],
    part: "Part 13",
    what: "The proportion of variance explained by each principal component, plotted in order.",
    tells: "On yield curves the first three bars take roughly 90% between them and the rest is flat — which is the evidence for using three factors and no more.",
  },
  eigenvalue: {
    term: "eigenvalue", alt: ["eigenvalues", "eigenvector", "eigenvectors"],
    part: "Part 13",
    what: "For PCA: the eigenvectors of the covariance matrix are the new axes, and each eigenvalue is the variance along its axis.",
    tells: "Sorting the eigenvalues largest-first is what orders the components, and the proportion each one takes of their total is what the scree plot shows.",
  },
  vasicek: {
    term: "Vasicek",
    part: "Part 14",
    what: "A short-rate model: drₜ = κ(r̄ − rₜ)dt + σ dWₜ. Mean-reverting drift, CONSTANT diffusion.",
    tells: "The constant σ means the random kick is the same size however low the rate is, so a big negative shock near zero takes the rate straight through — Vasicek rates can go negative.",
  },
  cir: {
    term: "CIR", alt: ["Cox-Ingersoll-Ross", "Cox–Ingersoll–Ross"],
    part: "Part 14",
    what: "Same mean-reverting drift as Vasicek, but diffusion σ√rₜ: drₜ = κ(r̄ − rₜ)dt + σ√rₜ dWₜ.",
    tells: "The noise vanishes exactly at r = 0, leaving only the upward drift, so the rate is pushed back up. For strict positivity you need the Feller condition κ r̄ > σ²/2 — all three parameters appear.",
  },
  meanReversion: {
    term: "mean reversion", alt: ["mean-reverting", "mean reverting"],
    part: "Part 14",
    what: "A drift term κ(r̄ − rₜ) that pulls the process back toward a long-run level r̄ at speed κ.",
    tells: "Larger κ means a tighter leash — the path stays nearer r̄ and returns faster after a shock. It is what makes a rate process stationary, unlike a random walk.",
  },
  capm: {
    term: "CAPM",
    part: "Part 15",
    what: "The Capital Asset Pricing Model: E(Rᵢ) − r₀ = βᵢ (E(R_M) − r₀). An asset's expected excess return is proportional to its beta.",
    tells: "Only the risk you CANNOT diversify away is rewarded. Idiosyncratic risk earns nothing, because the market portfolio has already diversified it.",
  },
  beta: {
    term: "beta", alt: ["β"],
    part: "Part 15",
    what: "βᵢ = Cov(Rᵢ, R_M) / Var(R_M) — the slope of the asset's return regressed on the market's.",
    tells: "It measures sensitivity to the market, and under CAPM it is the ONLY thing that determines expected return. The market itself has β = 1 by construction.",
  },
  sml: {
    term: "SML", alt: ["security market line"],
    part: "Part 15",
    what: "Expected excess return plotted against BETA. Its slope is the market risk premium E(R_M) − r₀.",
    tells: "CAPM predicts every asset lies exactly on it. A question whose axis is β is about this line.",
  },
  cml: {
    term: "CML", alt: ["capital market line"],
    part: "Part 16",
    what: "In σ–E(R) space, the line from the risk-free point F that is TANGENT to the efficient frontier at the tangency portfolio T.",
    tells: "Every point on it is a mix of F and T and is an efficient portfolio. Its slope is the Sharpe ratio, and since it is a straight line that slope is the same everywhere on it.",
    trap: "It runs F → T, not MV → T. MV is just the leftmost point of the frontier, and the line has to start at F.",
  },
  sharpeRatio: {
    term: "Sharpe ratio",
    part: "Part 16",
    what: "(E(R) − r₀) / SD(R): excess return per unit of total risk.",
    tells: "The tangency portfolio is the one that maximises it, which is why the CML — whose slope IS that ratio — is tangent there.",
  },
  efficientFrontier: {
    term: "efficient frontier", alt: ["frontier", "minimum variance portfolio"],
    part: "Part 16",
    what: "The upper branch of the set of achievable (σ, E(R)) pairs from risky assets: for each level of risk, the highest attainable expected return.",
    tells: "The lower branch is never chosen, because for the same σ the upper branch gives more return. The leftmost point is the minimum-variance portfolio.",
  },
  portfolioVariance: {
    term: "portfolio variance",
    part: "Part 16",
    what: "For two assets, V(R) = w²σ₁² + (1−w)²σ₂² + 2w(1−w)σ₁σ₂ρ₁₂.",
    tells: "The mean is linear in the weights but the variance is not, because V(cX) = c²V(X) — which is where the squares come from. The cross term IS diversification: for ρ < 1 the risk curve bends below the straight line.",
    trap: "Dropping the cross term assumes ρ = 0; writing (wσ₁+(1−w)σ₂)² assumes ρ = +1.",
  },
  ledoitWolf: {
    term: "Ledoit-Wolf", alt: ["Ledoit–Wolf", "shrinkage"],
    part: "Part 16",
    what: "A shrinkage estimator: pull the sample covariance matrix toward a simple structured target, by an amount chosen to minimise expected error.",
    tells: "The sample covariance matrix is badly estimated when you have many assets relative to observations, and optimisers love to exploit exactly those errors. Shrinking stabilises the weights.",
  },
  zeroCoupon: {
    term: "zero-coupon bond", alt: ["zero coupon", "discount bond"],
    part: "Part 12",
    what: "A bond that pays a single amount at maturity and nothing before it.",
    tells: "Its yield IS the interest rate for that one horizon, with no reinvestment assumption, which is why the yield curve is defined on zeros rather than on coupon bonds.",
  },
  sde: {
    term: "SDE", alt: ["stochastic differential equation"],
    part: "Part 14",
    what: "An equation of the form dXₜ = (drift) dt + (diffusion) dWₜ, describing an increment over an instant.",
    tells: "Read it as two parts: the dt term is where the process is pulled on average, the dWₜ term is how big the random kick is. Nearly every exam question about an SDE is asking about one of those two terms.",
  },
};

/* longest first, so "normal probability plot" is matched before "plot" */
export const GLOSS_KEYS = Object.entries(GLOSSARY).flatMap(([key, g]) =>
  [g.term, ...(g.alt || [])].map((s) => ({ key, s }))
).sort((a, b) => b.s.length - a.s.length);
