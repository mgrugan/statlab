/* StatLab — end-of-module quizzes for Parts 12 through 16.
 *
 * Five questions per module, same rules as the rest: a perfect 5/5 passes,
 * anything less sends you back. These are harder than the inline
 * self-checks — they test whether you can reason with the idea, not
 * whether you remember the sentence it was stated in.
 *
 * No question here duplicates one on the Section 1 practice papers.
 *
 * Fields: q, choices, answer (index), why.
 */

export const QUIZZES_4 = {

/* ================================================================ f19 */
f19: [
  { q: "You are quoted an annual rate of 12% on an investment held for six months. Which calculation gives the correct value of \\$1000 at the end, if compounding is monthly?",
    choices: [
      "$1000\\times\\left(1+\\frac{0.12}{12}\\right)^{6}$",
      "$1000\\times\\left(1+\\frac{0.12}{6}\\right)^{6}$",
      "$1000\\times\\left(1+\\frac{0.12}{2}\\right)$",
      "$1000\\times\\left(1+0.12\\right)^{1/2}$",
    ], answer: 0,
    why: "In $(1+r/n)^{nT}$ the quantity $n$ is the number of compounding periods **per year** — monthly, so 12 — and $T$ is the holding period **in years**, here $1/2$. That gives an exponent of $12\\times\\tfrac12=6$ and a rate of $0.12/12$ per period. Dividing by 6 confuses the number of periods elapsed with the number per year, which is exactly the slip the \"rates are quoted annually\" warning exists to prevent." },

  { q: "Two bonds have the same issuer, the same par value and the same maturity. One is a treasury bill and the other is a ten-year treasury bond held to its final six months. What distinguishes the cash flows you receive?",
    choices: [
      "The bill pays a coupon in its final six months; the bond does not",
      "The bond pays a coupon alongside its par value; the bill pays par alone",
      "Both pay par plus a final coupon, since both exceed one year at issue",
      "Neither pays a coupon, since coupons stop in the final year before maturity",
    ], answer: 1,
    why: "Coupon status is fixed by what the instrument *is*, not by how much time is left. Treasury bills are issued with maturity of a year or less and never pay coupons; bonds and notes pay every six months for their whole life, including the last one. Nothing about approaching maturity switches coupons off — the final payment is par plus that period's coupon." },

  { q: "A colleague says: \"The yield at maturity $T$ is just the short rate you will be able to borrow at in $T$ years.\" What is wrong with this?",
    choices: [
      "Nothing — that is exactly what $y(T)$ denotes in the notes",
      "The yield is the short rate at $T$ only once it has been discounted back to today",
      "The short rate at a future time is $r(T)$; the yield $y(T)$ averages $r$ over all of $[0,T]$",
      "The yield is observable from market prices, whereas the short rate is the theoretical average",
    ], answer: 2,
    why: "$y(T)=\\frac1T\\int_0^T r(t)dt$ is an average of the short rate over the whole interval, not its value at the endpoint — the value at the endpoint is $r(T)$, part of the forward rate function. The last choice also inverts which quantity is theoretical: it is the **short rate** that is a theoretical construct, while the yield curve is what gets estimated from observed bond prices." },

  { q: "You fit Nelson-Siegel to today's yields and obtain a good fit. A colleague proposes reporting a standard error for each fitted $\\beta$ by maximum likelihood. What is the obstacle?",
    choices: [
      "The model has four parameters but only three factors, so it is not identifiable",
      "Maximum likelihood requires the yields to be independent, and consecutive maturities are not",
      "The model is a mean model: it specifies no distribution for the scatter about the curve",
      "The parameter $\\tau$ enters nonlinearly, so no likelihood can be written for it",
    ], answer: 2,
    why: "A likelihood needs a density, and Nelson-Siegel supplies only the mean yield at each maturity — which is precisely why the notes fit it by least squares and the package function is `calibrate_ns_ols`. You could *add* an error distribution and then do maximum likelihood, but that is an extra assumption you are importing, not something the model already contains. Nonlinearity in $\\tau$ is no obstacle to likelihood in principle; it just means the fit is numerical." },

  { q: "The yield curve estimated this morning is lower at every maturity than yesterday's. What does this imply about the fair value of a zero-coupon bond maturing in five years?",
    choices: [
      "It has risen, since $P(T)=\\text{Par}\\times e^{-Ty(T)}$ and the exponent is now less negative",
      "It has fallen, since a lower yield means the bond generates less return for its holder",
      "It is unchanged, since the par value repaid at maturity has not changed",
      "It depends on whether the five-year point moved more than the thirty-year point did",
    ], answer: 0,
    why: "Price depends on the yield at that one maturity through $e^{-Ty(T)}$, so a smaller $y(5)$ makes the discount factor larger and the price higher. This is the familiar \"rates down, bond prices up\" seen in the formula. What happens at thirty years is irrelevant to a five-year zero — it would matter for a coupon bond, whose payments land at several maturities." },
],

/* ================================================================ f20 */
f20: [
  { q: "A PCA is run on eleven yield-curve maturities and the first two components explain 84% of the variance. A colleague concludes the original eleven rates must have been highly correlated. Are they right?",
    choices: [
      "No — explained variance measures scale, not correlation, so nothing follows about dependence",
      "No — a high first eigenvalue arises whenever one variable has much larger variance than the rest",
      "Yes — concentration of variance in a few components reflects strong linear dependence among the rates",
      "Yes, but only because the variables were standardised before the decomposition",
    ], answer: 2,
    why: "If the variables were close to uncorrelated and comparably scaled, the eigenvalues would be spread out and no small set of components could capture most of the variance. Concentration in a couple of components is the signature of strong linear dependence — which is exactly the structure yield curves have. The scale objection has some bite in general, but these rates are all in the same units and of similar magnitude, and nothing was standardised." },

  { q: "You run PCA on the *levels* of the yield curves rather than the day-to-day changes. What is most likely to happen to the first component?",
    choices: [
      "It will fail to converge, since level data is non-stationary",
      "It will be dominated by the overall level of rates across the sample period",
      "It will be identical, since PCA is invariant to differencing",
      "It will explain less variance, since levels are noisier than changes",
    ], answer: 1,
    why: "Over a year, rates drift up and down by far more than they move on any single day, so the dominant source of variation in the levels is simply where the whole curve sat at the time — and the first component will track that. The notes' reason for differencing is that the interesting question is how the curve *changes*. PCA is an eigen-decomposition and converges regardless of stationarity, and it is certainly not invariant to differencing: that is the whole point of the choice." },

  { q: "Which situation most clearly calls for scaling the variables to sample variance one before running PCA?",
    choices: [
      "Eleven treasury yields, all quoted as annual percentages",
      "A firm's daily share price in dollars alongside its daily trading volume in shares",
      "Day-to-day changes in eleven treasury yields, all quoted as annual percentages",
      "Monthly excess returns on ten large-cap stocks, all expressed as fractions",
    ], answer: 1,
    why: "Scaling matters when the variables are on genuinely different scales, and a price in dollars against a volume in millions of shares is the clear case — without scaling, volume's enormous raw variance would dictate every component. The other three sets are each internally in the same units, where the recommendation is *not* to scale, especially where the relative variance across variables encodes something real." },

  { q: "The first three components of yield-curve changes are called parallel shift, twist and butterfly. What is the relationship between these and the Nelson-Siegel level, slope and curvature factors?",
    choices: [
      "They are the same three functions, since PCA recovers the Nelson-Siegel basis exactly",
      "They play analogous roles, but PCA learns its shapes from data while Nelson-Siegel imposes them",
      "They are unrelated: Nelson-Siegel describes yields and PCA describes changes in prices",
      "They are the same, except that the PCA shapes are constrained to be orthogonal",
    ], answer: 1,
    why: "The motivating question in the notes was whether better, *data-driven* factors exist than the assumed functional forms — so PCA is the answer to Nelson-Siegel, not a restatement of it. The resulting shapes resemble level, slope and curvature closely enough to earn parallel names, but they are eigenvectors of a particular sample covariance matrix and will differ from one dataset to the next. Orthogonality is a real difference too, but it is not the main one." },

  { q: "You have 500 daily yield-curve changes on 11 maturities and you want a representation that keeps most of the information in three numbers per day. Which quantity tells you whether three is enough?",
    choices: [
      "The sum of the first three entries of `explained_variance_ratio_`",
      "The sum of the first three eigenvalues of $\\hat\\Sigma$",
      "The magnitude of the largest loading in `components_[2]`",
      "The ratio of 3 to 11, the fraction of the original dimensions retained",
    ], answer: 0,
    why: "The explained variance ratios are already normalised by the total, so adding the first three directly answers \"what fraction of the variability do these capture?\" — about 0.90 in the notes' data. The raw eigenvalues sum to a number in the units of the data, which means nothing until you divide by the trace. The size of a loading says how a component is shaped, not how much it matters, and the dimension ratio ignores the data entirely." },
],

/* ================================================================ f21 */
f21: [
  { q: "Why does the existence of a transition density make a continuous-time model estimable from data sampled once a day?",
    choices: [
      "Because it lets the continuous path between observations be reconstructed exactly",
      "Because it gives the density of each observation given the previous one, for any gap between them",
      "Because it guarantees the daily observations are independent, so the likelihood is a product",
      "Because it implies the increments are stationary, so the daily gap can be ignored",
    ], answer: 1,
    why: "$p_X(s,x_s,t,x_t)$ is defined for any $s<t$, so a one-day gap is as usable as any other — that is precisely what lets discretely sampled data speak to a continuously defined model. Nothing is reconstructed between observations, and the observations are certainly not independent: the likelihood is a product of *conditional* densities, which is a different thing and only works because of the Markov property." },

  { q: "A fitted Vasicek model has $\\bar r = 0.04$ and $\\kappa = 3.5$, on an annual time scale. Compared with a fit giving $\\kappa = 0.2$, what does this say?",
    choices: [
      "Rates revert to 4% much more quickly, so excursions away from 4% are short-lived",
      "Rates revert to a much higher long-run level, since $\\kappa$ scales $\\bar r$",
      "Rates are much more volatile, since $\\kappa$ multiplies the Brownian increment",
      "Rates can no longer go negative, since a large $\\kappa$ keeps the drift positive",
    ], answer: 0,
    why: "$\\kappa$ is the speed of mean reversion and multiplies the gap $(\\bar r-r_t)$ in the drift, so a large value means a strong pull back towards $\\bar r$ and short excursions away from it. The long-run level is $\\bar r$ alone and the volatility is $\\sigma$ alone. And no value of $\\kappa$ rules out negative rates: the drift from below pushes up, but a sufficiently large negative shock from the $\\sigma dZ_t$ term can still cross zero, which is Vasicek's standing weakness." },

  { q: "Which single change to the Vasicek model produces CIR, and what does it cost you?",
    choices: [
      "Add a jump term to the drift; the cost is that the rate can now move discontinuously",
      "Make the long-run mean time-varying; the cost is many more parameters to estimate",
      "Multiply the diffusion by $\\sqrt{r_t}$; the cost is that the transition density is no longer normal",
      "Multiply the drift by $\\sqrt{r_t}$; the cost is that mean reversion becomes level-dependent",
    ], answer: 2,
    why: "Only the diffusion term changes, from $\\sigma dZ_t$ to $\\sigma\\sqrt{r_t}dZ_t$, and the drift is untouched — so mean reversion works identically. What you buy is nonnegative rates; what you pay is tractability, because the transition density becomes non-central chi-square rather than normal, so the closed-form MLEs of Theorem 1 no longer apply and a package such as `pymle` is needed. A time-varying drift gives Hull-White, a different extension." },

  { q: "`VasicekMLE(np.array(TNXdata['Close']), 1/252)` is called on daily data. Why is the second argument $1/252$ rather than $1$?",
    choices: [
      "Because $\\kappa$ and $\\sigma$ are expressed per year, so the gap between observations must be in years",
      "Because 252 is the number of trading days used to annualise the returns afterwards",
      "Because the function requires the time step to be strictly less than one for stability",
      "Because the data has been thinned to roughly one observation in every 252",
    ], answer: 0,
    why: "`dt` is the spacing between successive observations measured in the same time units the parameters are quoted in. Rates and their parameters are annualised, and there are about 252 trading days in a year, so each daily step advances time by $1/252$ of a year. Get this wrong and $\\kappa$ comes out scaled by 252 — the estimate would be meaningless even though the code runs without complaint." },

  { q: "Under what circumstance would CIR and Vasicek give practically indistinguishable fits?",
    choices: [
      "When the sample is long enough that both likelihoods are dominated by the data",
      "When rates stay well away from zero throughout the sample, so $\\sqrt{r_t}$ is nearly constant",
      "When $\\kappa$ is close to zero, so neither model exhibits mean reversion",
      "When $\\sigma$ is large, so the diffusion term dominates the drift in both models",
    ], answer: 1,
    why: "The two models differ only in whether the diffusion scales with $\\sqrt{r_t}$. If the rate oscillates around, say, 4% and never approaches zero, $\\sqrt{r_t}$ barely moves and CIR's diffusion is effectively a constant — which is Vasicek. The difference bites precisely when rates get near zero, which is also exactly when Vasicek's ability to go negative becomes a practical embarrassment. A large $\\sigma$ makes the two *more* distinguishable, not less, by driving the rate toward zero more often." },
],

/* ================================================================ f22 */
f22: [
  { q: "A fund reports a Sharpe ratio of 0.8 and a competitor reports 1.2, both computed over the same period with the same risk-free rate. What does this say?",
    choices: [
      "The competitor earned a higher return; the Sharpe ratio measures return, adjusted for scale",
      "The competitor earned more excess return per unit of standard deviation taken on",
      "The competitor's portfolio is closer to the minimum variance portfolio",
      "The competitor took on more risk, since a higher Sharpe ratio requires a higher SD",
    ], answer: 1,
    why: "The Sharpe ratio is $(E(R_P)-r_0)/SD(R_P)$ — excess return per unit of standard deviation, which is the slope of the line from the risk-free point to the portfolio. A fund can post a higher raw return with a worse Sharpe ratio by taking disproportionately more risk, so the first and last choices both confuse the ratio with its numerator or denominator alone. Minimum variance is a specific portfolio and has no special claim on the Sharpe ratio." },

  { q: "CAPM predicts $E(R_j)-r_0=\\beta_j(E(R_M)-r_0)$. A stock has $\\beta_j=0$. What does the model predict for its expected return?",
    choices: [
      "Zero, since the whole right-hand side vanishes",
      "The market return, since a $\\beta$ of zero means no deviation from the market",
      "The risk-free rate, since the excess return is predicted to be zero",
      "It is undefined, since $\\beta=0$ would require zero market variance",
    ], answer: 2,
    why: "With $\\beta_j=0$ the right-hand side is zero, so $E(R_j)-r_0=0$, i.e. $E(R_j)=r_0$. The equation constrains the **excess** return, not the return, and failing to add $r_0$ back is the standard slip. A $\\beta$ of zero means zero covariance with the market — plausible for an asset whose risk is entirely idiosyncratic — and says nothing about the market's own variance, which sits in the denominator of $\\beta$ and is positive." },

  { q: "You regress a stock's excess returns on the market's and obtain a slope of 1.3 and an intercept of 0.002. Which reading matches the notes?",
    choices: [
      "The stock's $\\beta$ is 1.3; the intercept is its alpha, the part CAPM does not account for",
      "The stock's $\\beta$ is 0.002; the slope measures the market's own excess return",
      "The stock's $\\beta$ is 1.3 only if the intercept is first subtracted from each observation",
      "The stock's $\\beta$ is 1.302, the slope and intercept combined",
    ], answer: 0,
    why: "Because $\\beta_j=\\operatorname{Cov}(R_M,R_j)/V(R_M)$ has exactly the form of a least squares slope with the market on the horizontal axis, the slope *is* $\\beta$ — in the notes' code, `covmat[1,0]/covmat[0,0]`. The intercept is computed separately as $\\bar Y-\\hat\\beta\\bar X$ and labelled alpha; strict CAPM predicts it should be zero, so a non-zero alpha is excess return the model does not explain. The two are not added together." },

  { q: "Why is CAPM described as a mean model rather than as a full probability model for returns?",
    choices: [
      "Because it applies to average returns across many stocks rather than to one stock",
      "Because it is estimated from sample means rather than from the full return distribution",
      "Because it specifies the expected excess return but leaves the error distribution unspecified",
      "Because it describes the mean of the market portfolio but not of individual securities",
    ], answer: 2,
    why: "The defining feature is what the model *claims*: it pins down $E(R_j)-r_0$ as a function of $E(R_M)-r_0$ and is silent on how observations scatter about that line. Nelson-Siegel in Part 12 is a mean model for the same reason, and in both cases the consequence is that least squares, not maximum likelihood, is the natural fit. The model applies to individual stocks, and how you happen to estimate it does not determine what kind of model it is." },

  { q: "Two investors hold efficient portfolios on the capital market line. One wants more expected return. What must they accept, and what stays the same?",
    choices: [
      "A higher standard deviation; the Sharpe ratio stays the same",
      "A higher standard deviation; the Sharpe ratio rises in proportion",
      "A lower weight on the risk-free asset; the standard deviation stays the same",
      "A higher $\\beta$ on every individual holding; the tangency portfolio changes",
    ], answer: 0,
    why: "Moving up the CML means shifting weight out of the risk-free asset and into the tangency portfolio, which raises both expected return and standard deviation together — and because the Sharpe ratio is the *slope* of that line, it is identical at every point on it. That constancy is the notes' explicit observation about efficient portfolios. The tangency portfolio itself is fixed by the risky assets and the risk-free rate; an investor's preferences move them along the line, not the line itself." },
],

/* ================================================================ f23 */
f23: [
  { q: "A stock doubles over four years. Which is its compound annual growth rate?",
    choices: [
      "$2^{1/4}-1$, roughly 19%",
      "$100\\%/4=25\\%$",
      "$2^{4}-1$, roughly 1500%",
      "$\\log(2)/4$, roughly 17%",
    ], answer: 0,
    why: "CAGR is $(P_{\\text{end}}/P_0)^{1/n}-1$, here $2^{1/4}-1\\approx 0.189$. The 25% figure is the simple average, which ignores that each year's growth compounds on the previous year's — the very error the notes diagnose when the naive calculation overshot AAPL's actual price. The log version is the annualised continuously-compounded return, a related quantity that answers a slightly different question." },

  { q: "An analyst extends the estimation window for $\\boldsymbol\\mu$ from five years to twenty-five. What does the notes' framing predict?",
    choices: [
      "Both the bias and the variance of the estimate fall, since more data is strictly better",
      "The variance falls but the bias may grow, because the market itself has changed",
      "The bias falls but the variance grows, because older returns are more volatile",
      "Neither changes materially, since the sample mean is unbiased at every sample size",
    ], answer: 1,
    why: "This is the bias/variance tradeoff the notes set out: going too far back in time introduces significant bias *because of market changes*, even though the variance is small, while using too little data makes the variance large. The last choice has a genuine-looking appeal — the sample mean is unbiased *for the mean of the distribution that generated the data* — but when that distribution shifts over the window, the thing being estimated is no longer the thing you want." },

  { q: "The notes obtain $SE(\\hat r)\\approx 0.121$ for an estimated annual return. Roughly how long a sample would be needed to halve that standard error, all else equal?",
    choices: [
      "Twice as long",
      "Four times as long",
      "Sixteen times as long",
      "It cannot be reduced by lengthening the sample",
    ], answer: 1,
    why: "The variance of the annualised log return is $\\sigma^2/n$, so the standard error falls like $1/\\sqrt{n}$ and halving it needs four times the data — twenty years instead of five. That is the sting in the notes' conclusion: the uncertainty is large and expensive to reduce, and the extra two decades of data would bring exactly the bias problem of the previous question. The standard error does fall with $n$, so it is not irreducible, just stubborn." },

  { q: "Why does the James-Stein result matter for a portfolio of ten stocks specifically?",
    choices: [
      "Because ten assets make $\\Sigma$ singular, so the mean must be shrunk to regularise it",
      "Because inadmissibility of $\\bar X$ requires $d\\ge 3$, and here $d=10$",
      "Because shrinkage only improves on $\\bar X$ when the assets are uncorrelated",
      "Because with ten assets the sample mean becomes biased and needs correcting",
    ], answer: 1,
    why: "James-Stein says that once the dimension is at least three, the sample mean is inadmissible — some estimator beats it in mean squared error everywhere — and with ten stocks we are comfortably past that threshold. Note what it does not say: $\\bar X$ stays unbiased at every dimension, and the shrinkage estimator deliberately *introduces* a little bias to buy a larger drop in variance. Singularity of $\\Sigma$ is a separate issue, and it is addressed by shrinking $\\Sigma$ itself." },

  { q: "After switching to `method=\"ledoit_wolf\"`, the plotted correlation matrix looks less extreme off the diagonal than the sample version. Is this a problem?",
    choices: [
      "Yes — shrinkage has destroyed the genuine correlation structure the optimizer needs",
      "Yes — the correlations are now biased, so the optimizer's weights will be biased too",
      "No — this is shrinkage working: noisy sample correlations are pulled toward a structured target",
      "No — the plot only looks different because `plot_correlation=True` rescales the colour map",
    ], answer: 2,
    why: "The sample correlations between ten assets are estimated from limited data and carry a great deal of noise, particularly at the extremes; pulling them toward a structured target gives a more stable matrix to optimize against. The estimates are indeed biased, which is the admitted price — exactly as with James-Stein for the mean — and the whole argument is that the reduction in variance is worth more than the bias costs. The colour map is not the explanation: both plots use the same call." },
],

};
