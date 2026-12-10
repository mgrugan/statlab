/* StatLab — Section 1, Paper D: reading code.
 *
 * Every question here hands you a chunk from the Parts 12-16 notebooks and
 * asks what it does, what it returns, or why it is written that way. That
 * is the only way code has ever appeared on a paper in this course:
 *
 *   "You will not be asked to write or debug Python. Code appears only to
 *    be read, and what is tested is whether you can interpret it and its
 *    output."
 *
 * Same scope as the other Section 1 papers — Parts 12 through 16, the
 * material neither midterm covered — and the same weighting, 5/5/4/5/3.
 */

export const S1D_META = {
  title: "Section 1 · Paper D — code",
  subtitle: "Final exam · Parts 12-16 · every question is a code chunk",
  minutes: 45,
  pointsPer: 3,
  rules: [
    "22 questions, 3 points each. Exactly one correct response each.",
    "Covers Parts 12 through 16 — the material neither midterm covered.",
    "You are never asked to write or debug Python. Every chunk is from the notes, and the question is whether you can say what it does.",
    "No notes, books, calculator, laptop or phone.",
    "Where a chunk's output is shown, it is the output the notes actually print.",
    "On the real paper this section is handed to you together with Section 2, and the 180 minutes covers both.",
  ],
};

export const S1D = [
/* ----------------------------------------------- Part 12: yield curves */
{ id: "d1", ref: "f19", topic: "Reading the data in",
  q: "```python\nYCdata = pd.read_csv(url)\nYCdata['Date'] = YCdata['Date'].astype('datetime64[ns]')\nYCdata = YCdata.set_index(\"Date\")\n```\nAfter these three lines, what does a single **row** of `YCdata` hold?",
  choices: [
    "One maturity's rate, tracked across every date in the file",
    "The whole yield curve on one date — one rate per maturity, across the columns",
    "One rate, for one maturity on one date, since the frame has been flattened",
    "The daily change in the yield curve, since setting a date index differences the frame",
  ], answer: 1,
  why: "The file has one line per trading day and one column per maturity, so after indexing by date a row is a single day's curve: 1 month, 3 month, 6 month, 1 year and so on out to 30 years. That is exactly why `YCdata.loc[\"2026-10-01\"]` can be handed straight to `plt.plot` as the $y$ values against `maturities`. A single maturity across time would be a *column*, and `set_index` only moves a column into the index — it computes nothing." },

{ id: "d2", ref: "f19", topic: "Plotting one day's curve",
  q: "```python\nmaturities = np.array([1/12, 1.5/12, 2/12, 3/12, 4/12, 6/12,\n                       1, 2, 3, 5, 7, 10, 20, 30])\nplt.plot(maturities, YCdata.loc[\"2026-10-01\"], marker='o', linestyle='--')\nplt.xlabel(\"Time to Maturity (Years)\")\n```\nWhy is `maturities` written with entries like `1/12` and `6/12` rather than `1` and `6`?",
  choices: [
    "To put every maturity on a common scale of years, matching the axis label",
    "To convert the quoted annual rates into monthly rates before plotting",
    "Because `plt.plot` requires its first argument to be strictly less than one",
    "To weight the short maturities down, since they are measured less precisely",
  ], answer: 0,
  why: "The horizontal axis is time to maturity **in years**, so a one-month maturity has to be entered as $1/12$ of a year. Spacing them as 1, 2, 3, … instead would put the one-month and the thirty-year points equally far apart and destroy the shape of the curve. Note the conversion is applied to the *maturities*, not to the rates — the rates stay as the quoted annual percentages." },

{ id: "d3", ref: "f19", topic: "Building a curve from parameters",
  q: "```python\nimport nelson_siegel_svensson as nss\nyld = nss.NelsonSiegelCurve(4.0, -3.0, -3.0, 2)\nt = np.linspace(0, 30, 100)\nplt.plot(t, yld(t))\n```\nThe resulting curve rises from about 1.0 at the short end toward about 3.6 at thirty years. Where does the value at the short end come from?",
  choices: [
    "From $\\tau=2$ alone, since that parameter pins the curve to $\\beta_0/\\tau$ as $t\\to 0$",
    "From $\\beta_2=-3.0$ alone, since curvature is the only factor active at short maturities",
    "From $\\beta_0+\\beta_1 = 4.0 + (-3.0) = 1.0$, since the slope factor is at full strength at $t=0$",
    "From the average of all four arguments, $(4.0-3.0-3.0+2)/4$, which the package reports as the base level",
  ], answer: 2,
  why: "The arguments are $\\beta_0,\\beta_1,\\beta_2,\\tau$ in that order. As $t\\to 0$ the slope factor $(1-e^{-t/\\tau})/(t/\\tau)\\to 1$ and the curvature factor $\\to 0$, so $y(0^+)=\\beta_0+\\beta_1$. At the long end both of those factors decay to zero and only $\\beta_0=4.0$ survives — which is why the curve approaches 4 and why $\\beta_0$ is the level factor." },

{ id: "d4", ref: "f19", topic: "What the fit returns",
  q: "```python\nfrom nelson_siegel_svensson.calibrate import calibrate_ns_ols\nyobs = np.array(YCdata.loc[\"2026-03-03\"])\nyld  = calibrate_ns_ols(maturities, yobs)[0]\n```\nWhich of the following is a valid thing to do with `yld` on the next line?",
  choices: [
    "`yld[0]`, to read off the fitted $\\beta_0$ from the parameter array",
    "`yld(1)`, to evaluate the fitted yield curve at one year",
    "`yld.sum()`, to total the fitted residuals from the least squares fit",
    "`yld.predict(maturities)`, following the usual scikit-learn interface",
  ], answer: 1,
  why: "The professor annotates exactly this line in the margin: the output is a function. So you call it, `yld(1)`, to evaluate the fitted curve at a maturity — and `yld.forward(t)` gives the implied forward rate function from the same fitted parameters. It is not an array, so indexing or summing it is meaningless, and this package is not a scikit-learn estimator, so there is no `.predict`." },

{ id: "d5", ref: "f19", topic: "Which routine fits which model",
  q: "```python\nfrom nelson_siegel_svensson.calibrate import calibrate_nss_ols\nyobs = np.array(YCdata.loc[\"2026-10-05\"])\nyld  = calibrate_nss_ols(maturities, yobs)[0]\n```\nComparing this with `calibrate_ns_ols`, what has changed?",
  choices: [
    "It fits the Svensson extension — one extra term, six parameters rather than four",
    "It fits the same model, but by maximum likelihood rather than ordinary least squares",
    "It fits the forward rate function directly instead of the yield curve",
    "It fits the same model to several dates at once rather than to a single curve",
  ], answer: 0,
  why: "The extra `s` is Svensson: an additional term of the same curvature form with its own decay parameter $\\tau_2$, so six parameters instead of four, which lets the curve put a second bend in and track the short end more closely. The `ols` in the name is unchanged in both — Nelson-Siegel and its Svensson extension are both mean models, so both are fitted by **ordinary least squares**." },

/* ------------------------------------------------------ Part 13: PCA */
{ id: "d6", ref: "f20", topic: "What PCA is run on",
  q: "```python\nYCdelta = YCdata.diff()[1:]\n```\nWhat does the `[1:]` do, and why is it needed?",
  choices: [
    "It drops the first column, since the one-month rate is too noisy to include",
    "It keeps every row from the second onward, dropping the `NaN` that differencing leaves in the first row",
    "It selects the first principal component, which `diff()` has already computed",
    "It shifts the index forward by one day so the changes line up with the dates they were computed from",
  ], answer: 1,
  why: "`diff()` subtracts the previous row from each row, and the first row has no predecessor, so it comes out all `NaN`. The slice discards it. `[1:]` on a DataFrame selects **rows**, not columns, and nothing here is being reindexed. The line as a whole is the examinable one: PCA on yield curves is run on the day-to-day **changes**, not on the curves themselves." },

{ id: "d7", ref: "f20", topic: "Choosing the number of components",
  q: "```python\nfrom sklearn.decomposition import PCA\npcaout = PCA(n_components=10)\npcaout.fit(YCdelta)\n```\nThe notes say this choice \"should be relatively large\" at this point. Why?",
  choices: [
    "Because the scree plot can only ever be drawn once, so every component has to be computed up front",
    "Because fewer than ten components would leave $\\hat\\Sigma$ singular and the decomposition would fail outright",
    "Because you decide where to truncate after seeing the scree plot, and you can only truncate components you computed",
    "Because scikit-learn requires that `n_components` exactly match the number of columns present in the data",
  ], answer: 2,
  why: "`n_components` has to be specified before fitting, but the evidence for how many to keep — the explained variance ratios and the scree plot — only exists afterwards. So you compute generously, look at the drop-off, and keep the first few. The decomposition does not fail for small `n_components`, and it does not have to equal the number of columns; here it is 10 against 11 maturities." },

{ id: "d8", ref: "f20", topic: "Reading the output",
  q: "```python\nnp.round(pcaout.explained_variance_ratio_, 4)\n```\n```\narray([0.6787, 0.1635, 0.0545, 0.0416, 0.0208,\n       0.0164, 0.011 , 0.0047, 0.0036, 0.0028])\n```\nWhat does the fourth entry, `0.0416`, mean?",
  choices: [
    "The fourth component is correlated 0.0416 with the first component",
    "The fourth maturity contributes about 4% of the first component's loading",
    "About 4% of the variability is still unexplained once four components are kept",
    "The fourth component accounts for about 4% of the total variability in the data",
  ], answer: 3,
  why: "Each entry is $\\lambda_j/\\sum_k\\lambda_k$ — one component's share of the total variance — so they are shares of the whole, in decreasing order, and they sum to one across all ten. The components are orthogonal, so their correlation is zero by construction, and the leftover after four components is $1-(0.6787+0.1635+0.0545+0.0416)\\approx 6\\%$, not 4%." },

{ id: "d9", ref: "f20", topic: "Reading the loadings",
  q: "```python\nMaturity = [1/12, 1/4, 1/2, 1, 2, 3, 5, 7, 10, 20, 30]\nplt.plot(Maturity, pcaout.components_[0])\nplt.ylabel('Weight')\n```\nWhat is being plotted?",
  choices: [
    "The projection of each separate observation onto the first component, plotted against maturity",
    "The proportion of the variance that each separate maturity contributes, against maturity",
    "The fitted Nelson-Siegel level factor evaluated at each maturity, against maturity",
    "The first component's weight on each maturity — the shape that component applies to the curve",
  ], answer: 3,
  why: "`components_` holds the loadings — the eigenvectors — so `components_[0]` is a length-11 vector of weights, one per maturity, and plotting it against maturity shows the **shape** the first component imposes on a change in the curve. Here it is near zero at the very short end and roughly flat at 0.4 from a few years out, which is why this component is called a parallel shift. The projections of observations are what `transform` returns, and the Nelson-Siegel factors are imposed rather than learned." },

{ id: "d10", ref: "f20", topic: "Projecting a new observation",
  q: "```python\nnewycdelta = np.array([0., -0.01, 0., -0.02, -0.01, -0.02,\n                       -0.03, -0.04, -0.05, -0.06, -0.06])\nnewycdelta = pd.DataFrame(newycdelta.reshape(1,-1),\n                          columns = YCdata.columns)\npcaout.transform(newycdelta)\n```\nWhy is `reshape(1,-1)` applied before the array is wrapped in a DataFrame?",
  choices: [
    "To turn one flat vector of 11 numbers into a frame of one row and 11 columns, which is the shape `transform` expects",
    "To transpose the data so that the maturities run down the rows rather than across, as PCA requires",
    "To normalise all 11 of the values so that they sum to one before the projection is taken, as PCA expects",
    "To repeat the single observation 11 times over, since `transform` will not accept a frame of one row",
  ], answer: 0,
  why: "`transform` expects a two-dimensional array of observations by features, and a bare length-11 array is one-dimensional, so it is ambiguous whether it is one observation of 11 features or 11 of one. `reshape(1,-1)` makes it explicit: one row, and `-1` lets numpy infer the 11 columns. This is the \"Python is a little picky on the format\" the notes warn about; the columns are then named to match the training data." },

/* ------------------------------------------- Part 14: interest rates */
{ id: "d11", ref: "f21", topic: "Lagged and current series",
  q: "```python\ndef VasicekMLE(r, dt):\n    S0  = np.mean(r[:-1]);    S1  = np.mean(r[1:])\n    S00 = np.mean(r[:-1]**2); S01 = np.mean(r[:-1]*r[1:])\n```\nWhat is `S01` computing?",
  choices: [
    "The variance of the rate series, since squaring and averaging gives a second moment",
    "The mean of the whole series, with the first and last observations trimmed",
    "The average of each observation multiplied by the one that follows it",
    "The autocorrelation of the series at lag one, already normalised",
  ], answer: 2,
  why: "`r[:-1]` is the series with the last value dropped and `r[1:]` is the same series with the first dropped, so multiplying them elementwise pairs each observation with its **successor**, and `np.mean` averages those products. That is the lag-one cross moment $\\frac1n\\sum r_{t_{i-1}}r_{t_i}$ from the theorem. It is not normalised, so it is not a correlation; `S00` is the one built from squares." },

{ id: "d12", ref: "f21", topic: "Closed form, not optimisation",
  q: "```python\n    rbar  = (S1*S00-S0*S01)/(S0*S1-(S0**2)-S01+S00)\n    kappa = np.log((S0-rbar)/(S1-rbar))/dt\n    ...\n    return rbar, kappa, sigma2\n```\nWhat does the absence of any call to an optimizer in this function tell you?",
  choices: [
    "That these are method-of-moments estimates rather than maximum likelihood estimates of the parameters",
    "That the likelihood has been maximised elsewhere and the results hard-coded",
    "That the parameters are being estimated by ordinary least squares here, exactly as for a mean model",
    "That the MLEs have closed form expressions, which is possible because the transition density is normal",
  ], answer: 3,
  why: "Theorem 1 in Fergusson and Platen derives explicit expressions for the MLEs, so the estimates can be written down directly from four sample moments — this function is algebra, not a search. That is a consequence of Vasicek's transition density being **normal**. Compare CIR, whose density is non-central chi-square: no closed form, which is why a package such as `pymle` is needed to fit it." },

{ id: "d13", ref: "f21", topic: "The time step",
  q: "```python\nTNXdata = yf.download(\"^TNX\", start=\"2012-01-01\",\n                      end=\"2025-01-01\", progress=False, auto_adjust=True)\nTnoteMLE = VasicekMLE(np.array(TNXdata['Close']), 1/252)\n```\nWhy is the second argument `1/252` rather than `1`?",
  choices: [
    "Because `dt` is the gap between observations measured in years, and the data is daily",
    "Because the rate is quoted as a percentage and must be divided by the trading days in a year",
    "Because 252 observations are used to estimate each parameter",
    "Because the function requires `dt` to be strictly less than one for the logarithm to be defined",
  ], answer: 0,
  why: "`dt` is the spacing between successive observations, in the same time units the parameters are quoted in. Rates and their parameters are annualised and there are about 252 trading days in a year, so each daily step advances time by $1/252$ of a year. Pass 1 instead and $\\kappa$ comes out scaled by 252 — the code runs perfectly happily and the answer is meaningless, which is why this is worth checking every time." },

{ id: "d14", ref: "f21", topic: "Reading the fitted output",
  q: "```\nMLE for rbar:   3.4985\nMLE for kappa:  0.1864\nMLE for sigma2: 0.6816\n```\nThe ten-year note spends most of 2012-2025 well away from 3.5%. Is that consistent with this fit?",
  choices: [
    "No — a fitted $\\bar r$ of 3.5 would mean the series has to cross 3.5 roughly as often as not",
    "Yes — $\\kappa=0.19$ is small, so the pull back toward $\\bar r$ is weak and excursions last for years",
    "No — excursions that long would require a $\\sigma^2$ well below 0.1, and the fitted value is 0.68",
    "Yes — $\\bar r$ describes only the final year of the sample, not the whole of it",
  ], answer: 1,
  why: "$\\kappa$ is the speed of mean reversion, and on an annual time scale 0.19 is slow: the drift $\\kappa(\\bar r-r_t)$ pulls only weakly, so the rate can sit far from 3.5% for years at a time. That is exactly the behaviour in the plotted series. $\\bar r$ is the long-run level for the whole sample, not a recent average, and a larger $\\sigma^2$ makes wandering more likely rather than less." },

/* ------------------------------------------------------ Part 15: CAPM */
{ id: "d15", ref: "f22", topic: "Aggregating the risk-free rate",
  q: "```python\nIRXdat.index  = IRXdat.index.strftime('%Y %m')\nIRXdatByMonth = IRXdat.groupby(level=0).mean()\n```\nWhat do these two lines achieve?",
  choices: [
    "They keep the last observation of each month, since `strftime` discards the day",
    "They replace each month's rate with the average of the daily observations within that month",
    "They convert the annual rate into a monthly one by dividing by twelve",
    "They reindex the frame so it can be merged with the monthly stock returns, leaving the values unchanged",
  ], answer: 1,
  why: "Rewriting the index as `'%Y %m'` makes every day in a month share one index label; grouping on that label and taking `.mean()` then averages all the observations within each calendar month. The notes describe it in exactly those words. Taking the last value of the month would be `.take([-1])`, as in the returns helper, and the annual-to-monthly conversion is the separate `/1200` later." },

{ id: "d16", ref: "f22", topic: "The 1200",
  q: "```python\nstockExReturns  = (stockreturns  - IRXdatByMonth['Close']/1200).dropna()\nmarketExReturns = (marketreturns - IRXdatByMonth['Close']/1200).dropna()\n```\nWhat is the `1200` doing?",
  choices: [
    "100 to convert from a percentage, and 12 to put an annual rate on a monthly footing",
    "100 to convert from a percentage, and 12 because the bill is reissued twelve times a year",
    "It is the number of monthly observations in the sample, used to take an average",
    "It converts the 13-week bill rate to a daily rate across roughly 1200 trading days",
  ], answer: 0,
  why: "The bill rate is quoted as an **annual percentage**, while `stockreturns` are monthly fractions. Dividing by 100 makes it a fraction and dividing by 12 makes it monthly, so the subtraction is comparing like with like. This is the \"rates are almost always expressed in annual terms, so returns over shorter periods have to be scaled appropriately\" warning from Part 12 showing up in code — five years of monthly data is 60 observations, not 1200." },

{ id: "d17", ref: "f22", topic: "Which variance is in the denominator",
  q: "```python\ncovmat = np.cov(marketExReturns, stockExReturns)\nbeta   = covmat[1,0]/covmat[0,0]\n```\nWhat would `covmat[1,1]` be, and why is `covmat[0,0]` the right denominator for $\\beta$?",
  choices: [
    "`covmat[1,1]` is the covariance of the two series; `covmat[0,0]` is used because it is larger",
    "`covmat[1,1]` is the variance of the market's excess returns; `covmat[0,0]` is the stock's, which is the correct denominator",
    "`covmat[1,1]` is the variance of the stock's excess returns; $\\beta$ needs the **market's** variance, which is `covmat[0,0]`",
    "`covmat[1,1]` is the correlation between the two; $\\beta$ needs a covariance, so the diagonal is used instead",
  ], answer: 2,
  why: "`np.cov` returns the covariance matrix of its arguments in the order given, so entry $(0,0)$ is the variance of the **first** argument — the market — and $(1,1)$ the variance of the second, the stock. Since $\\beta_j=\\operatorname{Cov}(R_M,R_j)/V(R_M)$, the market's variance is the denominator, matching the least squares slope with the market on the horizontal axis. Dividing by `covmat[1,1]` instead would reverse the regression." },

{ id: "d18", ref: "f22", topic: "The intercept",
  q: "```python\nalpha = np.mean(stockExReturns) - beta*np.mean(marketExReturns)\n```\n```\nThe value of beta is 1.124\nThe value of alpha is 0.004\n```\nWhat is this line computing, and what does strict CAPM predict for it?",
  choices: [
    "The residual standard error of the fit; CAPM predicts it should equal the market's own $\\sigma$",
    "The average tracking error; CAPM makes no prediction about it",
    "The least squares intercept $\\bar Y - \\hat\\beta\\bar X$; CAPM predicts it should be zero",
    "The stock's excess return per unit of risk; CAPM predicts it should equal the market Sharpe ratio",
  ], answer: 2,
  why: "This is the standard formula for the intercept of a fitted line once the slope is known — it forces the line through $(\\bar X,\\bar Y)$. CAPM says $E(R_j)-r_0=\\beta_j(E(R_M)-r_0)$ with no constant term, so the predicted intercept is **zero**; a non-zero alpha is excess return the model does not account for. Here 0.004 a month is small but positive." },

{ id: "d19", ref: "f22", topic: "Drawing the fitted line",
  q: "```python\nx1 = min(marketExReturns); x2 = max(marketExReturns)\ny1 = alpha + x1*beta;      y2 = alpha + x2*beta\nplt.plot(marketExReturns, stockExReturns, marker=\".\", linestyle=\"none\")\nplt.plot([x1,x2], [y1,y2], color=\"red\")\n```\nWhy are only two points computed for the red line?",
  choices: [
    "Because only the two most extreme months were actually used when the line was fitted",
    "Because `plt.plot` draws its own regression line automatically from any two endpoints",
    "Because the fitted values at all of the other months in the sample would not themselves lie on the line",
    "Because a straight line is determined by two points, so the ends of the observed range suffice",
  ], answer: 3,
  why: "The fitted relationship $\\hat y=\\alpha+\\beta x$ is a straight line, and two points determine one — so evaluating it at the smallest and largest observed market return and joining them draws the whole fit across the range of the data. Every month's fitted value lies on that same line. All 60 observations went into estimating $\\alpha$ and $\\beta$; the two endpoints are only for drawing." },

/* ------------------------------------- Part 16: portfolio optimization */
{ id: "d20", ref: "f23", topic: "Simple mean versus CAGR",
  q: "```python\nAAPLret = (np.array(stockdat['AAPL'][1:]) - np.array(stockdat['AAPL'][:-1])) \\\n          / np.array(stockdat['AAPL'][:-1])\nAAPLretest = np.mean(AAPLret)*252\n```\n```\nThe average daily return for AAPL is 0.2995.\n```\nThe notes then show this estimate is too high. What is wrong with it?",
  choices: [
    "The denominator should be the later price, so every daily return is slightly overstated",
    "252 overstates the trading days in the sample, which actually contains 1256 over five years",
    "Averaging daily returns and scaling by 252 ignores compounding, so the implied growth overshoots",
    "The returns should have been computed as differences of logs, which would make the mean smaller",
  ], answer: 2,
  why: "Scaling a daily mean by 252 treats each period's return as earned on the original capital, when in reality the first period's gain itself earns a return thereafter. Testing it, $P_0(1+r)^5=267.67$ against an actual 250.19 — too high, so the rate must be too high. The fix is the CAGR, 0.2821. The trading-day count is a small separate refinement the notes mention, not the cause." },

{ id: "d21", ref: "f23", topic: "What the package returns by default",
  q: "```python\nmu = pypfopt.expected_returns.mean_historical_return(stockdat)\n```\n```\nAAPL  0.283132     JPM   0.144552\nAVGO  0.533304     TSLA  0.711297\n```\nWhich change would make this function return the **worse** of the two estimators discussed in the notes?",
  choices: [
    "Passing `frequency=1`, which stops the resulting figures from being annualised at all",
    "Passing `compounding=False`, which returns the simple mean instead of the CAGR",
    "Passing `log_returns=True`, which switches the calculation over to log returns throughout",
    "Nothing — this function only ever computes the CAGR",
  ], answer: 1,
  why: "`mean_historical_return` calculates the **CAGR by default**, and setting `compounding=False` gives the simple mean — the estimator the previous question showed to overshoot. The other arguments change the horizon or the return definition rather than reintroducing the compounding error, and the function plainly does have the option, since the notes name it." },

{ id: "d22", ref: "f23", topic: "The risk matrix",
  q: "```python\nS = pypfopt.risk_models.risk_matrix(stockdat, method=\"ledoit_wolf\")\npypfopt.plotting.plot_covariance(S, plot_correlation=True)\n```\nCompared with the default call, the heat map is visibly less extreme off the diagonal. What has been done and why is it wanted?",
  choices: [
    "The matrix has been truncated to its first three principal components, discarding noisy directions",
    "Pairs whose correlation is not statistically significant have been set to exactly zero",
    "The returns were winsorised before the covariance was computed, removing the outlier months",
    "The sample covariance has been shrunk toward a structured target, trading a little bias for stability",
  ], answer: 3,
  why: "`method=\"ledoit_wolf\"` applies shrinkage to the covariance estimate, pulling the noisy sample correlations toward a structured target — the same bargain as James-Stein for the mean, now applied to $\\Sigma$. With ten assets there are 45 distinct correlations estimated from one limited stretch of data, so the most extreme are the least trustworthy, and a stabler matrix is what the optimizer needs. Note the naming: in `PyPortfolioOpt` the covariance matrix is called the **risk matrix**." },
];
