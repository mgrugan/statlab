/* StatLab — Section 1 of the final: Parts 12 through 16.
 *
 * From the professor's own exam information sheet:
 *
 *   "The first section will be multiple choice questions that cover the
 *    material from Parts 12 and beyond of the lecture notes. (The material
 *    not covered by either of the two midterm exams.) The style of the
 *    questions will be much like the questions from the two midterms."
 *
 * So these are written to the same rules as the midterm papers: one correct
 * response each, no arithmetic you cannot do in your head, code appears only
 * to be read and interpreted, and the test is of understanding rather than
 * recall of formulas.
 *
 * Parts 12-16 are the material in Lectures 19-23 (12 Nov - 3 Dec):
 *   Part 12  Yield Curve Models          -> f19
 *   Part 13  PCA on Yield Curves         -> f20
 *   Part 14  Interest Rate Models        -> f21
 *   Part 15  CAPM                        -> f22
 *   Part 16  Portfolio Optimization      -> f23
 *
 * Each paper is 22 questions, weighted 5/5/4/5/3 across the five Parts.
 * No question appears on two papers. The answer key is balanced across
 * a/b/c/d on every paper, and no explanation names a choice by position.
 */

import { S1D, S1D_META } from "./final_s1d";
import { S1E, S1E_META, S1E_FIGURES } from "./final_s1e";

const RULES = [
  "22 questions, 3 points each. Exactly one correct response each.",
  "Covers Parts 12 through 16 of the lecture notes — the material neither midterm covered.",
  "No notes, books, calculator, laptop or phone.",
  "You will not be asked to write or debug Python. Code appears only to be read and interpreted.",
  "Nothing here needs arithmetic you cannot do in your head.",
  "On the real paper this section is handed to you together with Section 2, and the 180 minutes covers both.",
];

export const S1A_META = {
  title: "Section 1 · Paper A",
  subtitle: "Final exam · Parts 12-16 · multiple choice",
  minutes: 45,
  pointsPer: 3,
  rules: RULES,
};

export const S1A = [
/* ----------------------------------------------- Part 12: yield curves */
{ id: "a1", ref: "f19", topic: "Compounding",
  q: "An investment of \\$500 earns an annual interest rate of 8%, compounded quarterly, and is held for three years. What is its value at the end?",
  choices: [
    "$500\\times\\left(1+\\frac{0.08}{4}\\right)^{12}$",
    "$500\\times\\left(1+\\frac{0.08}{4}\\right)^{3}$",
    "$500\\times\\left(1+\\frac{0.08}{12}\\right)^{36}$",
    "$500\\times\\left(1+0.08\\right)^{12}$",
  ], answer: 0,
  why: "The general form is $(1+r/n)^{nT}$ with $r$ the annual rate, $n$ the compounding periods per year and $T$ the years. Quarterly means $n=4$, so the rate is divided by 4 and the exponent is $4\\times 3=12$. Using $n=12$ would be monthly compounding; leaving the rate undivided ignores that rates are quoted annually; and an exponent of 3 forgets that there are four compounding periods in each of those years." },

{ id: "a2", ref: "f19", topic: "Continuous compounding",
  q: "What is $\\lim_{n\\to\\infty}\\left(1+\\frac{r}{n}\\right)^{nT}$, and what is it called?",
  choices: [
    "$rT$, and it is called the simple annualised return",
    "$e^{Tr}$, and it is called continuous compounding",
    "$e^{-Tr}$, and it is called discounting at the risk-free rate",
    "$T\\log(1+r)$, and it is called the log return over the period",
  ], answer: 1,
  why: "Letting the compounding become infinitely frequent gives exactly $e^{Tr}$ — continuous compounding. It is not an approximation adopted for convenience; it is the exact limit. The negative exponent belongs to discounting, which runs the same machinery backwards to value a future payment today." },

{ id: "a3", ref: "f19", topic: "Discounting",
  q: "Someone offers you a contract that will pay \\$2000 in two years. You believe you can invest at a risk-free rate of 4% over that period, continuously compounded. What is the most you should be willing to pay, and why?",
  choices: [
    "$2000\\,e^{0.04(2)}$, since the contract must grow at the risk-free rate",
    "$2000\\times 0.04\\times 2$, since that is the interest forgone over the period",
    "$2000\\,e^{-0.04(2)}$, since that sum invested risk-free would itself reach \\$2000",
    "\\$2000, since that is the amount the contract is contractually obliged to pay",
  ], answer: 2,
  why: "Ask what $x$ satisfies $xe^{0.04(2)}=2000$; the answer is $x=2000e^{-0.04(2)}$. You are discounting the payment at the risk-free rate. Paying the full \\$2000 ignores that money available today can itself earn a return, and multiplying by $e^{+rT}$ grows the payment forward instead of bringing it back." },

{ id: "a4", ref: "f19", topic: "Bond terminology",
  q: "Which statement about US government debt instruments matches the lecture notes?",
  choices: [
    "Treasury bills mature in a year or less and make no coupon payments",
    "Treasury bills mature in a year or less and pay coupons every six months",
    "\"Notes\" refers to instruments maturing in 10 to 30 years, and \"bonds\" to 1 to 10 years",
    "Zero-coupon bonds pay the par value at maturity and a final coupon with it",
  ], answer: 0,
  why: "Treasury bills have maturity of a year or less and make no coupon payments — they are zero-coupon. Instruments with maturities longer than a year do pay coupons every six months, with \"notes\" running 1 to 10 years and \"bonds\" 10 to 30, so swapping those two labels reverses the convention. A zero-coupon bond pays the par value and nothing else; that is what \"zero-coupon\" means." },

{ id: "a5", ref: "f19", topic: "Short rate and yield",
  q: "The notes define $y(T)=\\frac{1}{T}\\int_0^T r(t)\\,dt$. What is this quantity?",
  choices: [
    "The instantaneous rate prevailing at the single future time $T$, as a forward rate",
    "The total interest accumulated on one dollar between time 0 and time $T$",
    "The present value today of a bond with par value 1 that matures at time $T$",
    "The average value of the short rate over the interval from 0 to $T$",
  ], answer: 3,
  why: "Dividing the integral by $T$ turns it into an average, so $y(T)$ is the average short rate over $[0,T]$ — the yield at maturity $T$. The instantaneous rate at a single time is $r(T)$ itself, the undivided integral would be the accumulation, and the present value is $P(T)=\\text{Par}\\times e^{-Ty(T)}$, which uses $y(T)$ rather than being it." },

/* ------------------------------------------------------ Part 13: PCA */
{ id: "a6", ref: "f20", topic: "Nelson-Siegel factors",
  q: "In the Nelson-Siegel model, what does the factor with coefficient $\\beta_2$ represent?",
  choices: [
    "The baseline yield across all maturities",
    "The difference between short-term and long-term rates",
    "Shifts in the medium-term rates",
    "The rate at which the whole curve decays towards zero",
  ], answer: 2,
  why: "$\\beta_2$ carries the curvature factor, which models shifts in the medium-term rates — its shape is a hump that peaks at intermediate maturities and decays at both ends. The baseline across all maturities is the level factor ($\\beta_0$), the short-versus-long difference is the slope factor ($\\beta_1$), and the decay rate is governed by $\\tau$, which is not one of the three factors at all." },

{ id: "a7", ref: "f20", topic: "First principal component",
  q: "We seek the direction $\\mathbf{u}$, subject to $\\mathbf{u}^T\\mathbf{u}=1$, that maximizes the sample variance of the projections. What is that direction?",
  choices: [
    "The leading eigenvector of the sample covariance matrix $\\hat\\Sigma$",
    "The largest eigenvalue of the sample covariance matrix $\\hat\\Sigma$",
    "The direction along which the sample mean of the projections is largest",
    "The row of the data matrix with the largest sample variance",
  ], answer: 0,
  why: "Since $V(\\mathbf{u}^T\\mathbf{x})=\\mathbf{u}^T\\Sigma\\mathbf{u}$ and $\\hat\\Sigma$ is symmetric positive definite, the maximiser of $\\mathbf{u}^T\\hat\\Sigma\\mathbf{u}$ under the unit-norm constraint is the leading eigenvector. The eigen*value* is the resulting variance, not the direction. The projections are constructed to be mean-corrected, so their mean is zero for every $\\mathbf{u}$ and maximising it is meaningless." },

{ id: "a8", ref: "f20", topic: "What PCA is applied to",
  q: "In the yield curve application the code runs `YCdelta = YCdata.diff()[1:]` before fitting the PCA. Why?",
  choices: [
    "Because PCA requires strictly positive inputs, which differencing the rates guarantees",
    "Because PCA on yield curves is typically run on the day-to-day changes rather than the curves",
    "Because differencing rescales each maturity to have sample variance one, as PCA needs",
    "Because the yield curves are non-stationary, and PCA requires a stationary input series",
  ], answer: 1,
  why: "The notes state directly that PCA is typically run on the day-to-day changes of the yield curves, not on the yield curves themselves; the `[1:]` simply drops the `NaN` that differencing leaves in the first row. Differencing neither guarantees positivity nor rescales anything, and PCA is an eigen-decomposition of a covariance matrix with no stationarity requirement attached." },

{ id: "a9", ref: "f20", topic: "Variance explained",
  q: "With eigenvalues $\\lambda_1\\ge\\cdots\\ge\\lambda_p$ of $\\hat\\Sigma$, what proportion of the original variance does the $j$th component explain?",
  choices: [
    "$\\lambda_j\\big/\\lambda_1$",
    "$\\lambda_j^2\\big/\\sum_k\\lambda_k^2$",
    "$1-\\lambda_j\\big/\\operatorname{tr}(\\hat\\Sigma)$",
    "$\\lambda_j\\big/\\sum_{k=1}^p\\lambda_k$",
  ], answer: 3,
  why: "The total variance in the data is $\\sum_i\\hat V(X_i)=\\operatorname{tr}(\\hat\\Sigma)=\\sum_k\\lambda_k$, and the sample variance of the projections onto the $j$th component is exactly $\\lambda_j$. So the proportion is $\\lambda_j$ over the sum of all the eigenvalues. Dividing by $\\lambda_1$ alone would make the first component explain 100% of the variance however many components there are." },

{ id: "a10", ref: "f20", topic: "Scaling before PCA",
  q: "The eleven treasury rates going into the yield curve PCA are all quoted in the same units. What does the course recommend?",
  choices: [
    "Scale each rate to sample variance one, since PCA always requires standardised inputs",
    "Scale each rate to sample variance one, since otherwise the long maturities dominate",
    "Do not scale them, especially if the relative variance across maturities is informative",
    "Do not scale them, since `PCA()` in scikit-learn scales its inputs automatically",
  ], answer: 2,
  why: "When the variables are in the same units it is typically recommended not to scale, especially if the relative variance of the different variables encodes important information — which it does here. Scaling is equivalent to decomposing the correlation matrix instead of the covariance matrix, and it is crucial only when the variables are on different scales. `PCA()` does not scale for you; if you want it, you do it in advance." },

/* ------------------------------------------- Part 14: interest rates */
{ id: "a11", ref: "f21", topic: "Markov property",
  q: "A process has a transition density $p_X(s,x_s,t,x_t)$. What does its existence imply?",
  choices: [
    "That the process has independent increments over every pair of non-overlapping time intervals",
    "That conditional on the value at time $s$, the distribution at time $t$ ignores the path before $s$",
    "That the process is stationary, so the density depends on $s$ and $t$ only through $t-s$",
    "That the increments of the process over any interval are normally distributed",
  ], answer: 1,
  why: "The existence of a transition density implies a version of the Markov property: once you condition on the value at time $s$, the distribution of $X_t$ is independent of where the process was prior to $s$. Independent increments is a stronger property that Brownian motion happens to have; depending only on $t-s$ is stationarity, which the definition does not require; and normality is specific to particular models such as Vasicek." },

{ id: "a12", ref: "f21", topic: "Vasicek parameters",
  q: "In $dr_t=\\kappa(\\bar r-r_t)\\,dt+\\sigma\\,dZ_t$, what is $\\kappa$?",
  choices: [
    "The long-term mean towards which the rate reverts",
    "The volatility of the changes in the interest rate",
    "The instantaneous rate at the current time",
    "The speed of mean reversion",
  ], answer: 3,
  why: "$\\kappa$ is the speed of mean reversion — it scales how hard the drift pulls the rate back. The long-term mean is $\\bar r$, the volatility is $\\sigma$, and the current instantaneous rate is $r_t$ itself. Note the drift changes sign automatically: above $\\bar r$ it is negative, below it positive." },

{ id: "a13", ref: "f21", topic: "Vasicek's disadvantage",
  q: "What is usually cited as the main disadvantage of the Vasicek model?",
  choices: [
    "It is theoretically possible for the interest rate to become negative",
    "It has no closed-form maximum likelihood estimators, so fitting is slow",
    "It assumes rates rise indefinitely rather than reverting to a long-run level",
    "Its transition density is intractable, so no likelihood can be written down",
  ], answer: 0,
  why: "Under Vasicek the short rate is Gaussian, so negative rates have positive probability — the standard criticism, and the reason CIR was introduced. The other three are the opposite of the truth: Theorem 1 of Fergusson and Platen gives closed-form MLEs, mean reversion is the whole point of the drift term, and the transition density is normal and entirely tractable." },

{ id: "a14", ref: "f21", topic: "The CIR square-root term",
  q: "CIR replaces Vasicek's diffusion term with $\\sigma\\sqrt{r_t}\\,dZ_t$. What is the practical implication?",
  choices: [
    "The rate reverts to its long-run mean more quickly when it is far from that mean",
    "The volatility of the rate becomes constant rather than varying with the level",
    "The rate becomes normally distributed given its previous value",
    "As rates approach zero the increments shrink to zero, so rates stay nonnegative",
  ], answer: 3,
  why: "When $r_t$ gets close to zero the $\\sqrt{r_t}$ factor shrinks the random increments to zero as well, which is precisely what keeps the rate nonnegative — strictly positive provided $\\kappa\\bar r>\\sigma^2/2$. Only the diffusion term changed, so the mean reversion behaves exactly as in Vasicek, the volatility is now level-dependent rather than constant, and the transition density becomes non-central chi-square rather than normal." },

/* ------------------------------------------------------ Part 15: CAPM */
{ id: "a15", ref: "f22", topic: "CAPM as a mean model",
  q: "The notes describe CAPM as \"another example of a mean model used in finance.\" What does that mean here?",
  choices: [
    "It models the average return of a whole portfolio but never that of any individual stock in it",
    "It relates expected excess returns but says nothing about the scatter around that relationship",
    "It assumes every stock's returns are drawn from a distribution with one common mean",
    "It is fitted by maximum likelihood once the mean structure of the returns is specified",
  ], answer: 1,
  why: "A mean model pins down the expected value and leaves the error distribution unspecified: CAPM gives a theoretical relationship between excess returns on an equity and on the market, but does not specify how actual observations will scatter around it. That is also why it is fitted by least squares rather than maximum likelihood — there is no distributional assumption to form a likelihood from. Nelson-Siegel in Part 12 is a mean model for the same reason." },

{ id: "a16", ref: "f22", topic: "Excess returns",
  q: "What is an excess return, and what is commonly used to quantify the risk-free rate?",
  choices: [
    "Return above the market return; the S&P 500 index is used for the market",
    "Return above the previous period's return; the realised return is used",
    "Return above the risk-free rate; the 13-week treasury bill rate is often used",
    "Return above the inflation rate; the published consumer price index is used",
  ], answer: 2,
  why: "Excess Return = Actual Return − Risk-Free Rate of Return, and the risk-free rate is often quantified using something such as the 13-week treasury bill rate. Return above the *market* return is a different quantity; the market's own excess return, $R_M-r_0$, is what a stock's excess return gets regressed on. Adjusting for inflation gives a real return, which is not what CAPM is built on." },

{ id: "a17", ref: "f22", topic: "Sharpe ratio",
  q: "Which statement about the Sharpe ratio and the tangency portfolio is correct?",
  choices: [
    "The tangency portfolio maximizes it among portfolios on the efficient frontier of risky assets",
    "The tangency portfolio minimizes it over the frontier, which is why it is the point of tangency",
    "It rises steadily as you move up the capital market line away from the risk-free portfolio $F$",
    "It is the ratio of the expected excess return to the variance of the portfolio's return",
  ], answer: 0,
  why: "The Sharpe ratio is $(E(R_P)-r_0)/SD(R_P)$, which is the slope of the line from $F$ to the portfolio, so the tangent line is the steepest such line and $T$ is where it touches — the maximum. Because it is a slope, it is constant along the capital market line: every efficient portfolio has the same Sharpe ratio. The denominator is the standard deviation, not the variance." },

{ id: "a18", ref: "f22", topic: "Interpreting beta",
  q: "A stock has $\\beta_j=1.6$. What does CAPM say about it?",
  choices: [
    "Its expected return is 1.6 times the risk-free rate",
    "Its fluctuations are larger than the market's, so it is described as aggressive",
    "It lies 1.6 standard deviations above the security market line",
    "Its returns have 1.6 times the correlation with the market that an average stock has",
  ], answer: 1,
  why: "$\\beta>1$ means the stock's fluctuations are larger than those of the overall market — more risk, and the label \"aggressive\" on the security market line plot. CAPM scales the *excess* return, $E(R_j)-r_0=\\beta_j(E(R_M)-r_0)$, not the risk-free rate itself. Every stock is predicted to lie *on* the SML, and $\\beta$ is a covariance scaled by the market's variance, not a correlation." },

{ id: "a19", ref: "f22", topic: "Estimating beta",
  q: "How is a stock's $\\beta$ estimated in practice, according to the notes?",
  choices: [
    "By taking the ratio of the stock's annual return to the market's, averaged over five years",
    "By maximum likelihood, using the transition density of the stock's monthly excess returns",
    "By regressing the stock's excess returns on the market's, typically five years of monthly data",
    "By computing the stock's Sharpe ratio and then dividing it by the market's Sharpe ratio",
  ], answer: 2,
  why: "Since $\\beta_j=\\operatorname{Cov}(R_M,R_j)/V(R_M)$ has exactly the form of a least squares slope $\\widehat{\\operatorname{Cov}}(X,Y)/\\hat V(X)$, regressing the stock's excess returns ($Y$) on the market's excess returns ($X$) estimates it, and a standard approach uses five years of monthly data. A ratio of raw returns is not a covariance, and there is no likelihood here because CAPM is a mean model." },

/* ------------------------------------- Part 16: portfolio optimization */
{ id: "a20", ref: "f23", topic: "CAGR",
  q: "A stock is held for $n$ years, starting at $P_0$ and finishing at $P_{\\text{end}}$. What is its compound annual growth rate?",
  choices: [
    "$\\left(P_{\\text{end}}/P_0\\right)^{1/n}-1$",
    "$\\left(P_{\\text{end}}-P_0\\right)/(nP_0)$",
    "$\\frac{1}{n}\\log\\!\\left(P_{\\text{end}}/P_0\\right)$",
    "$\\left(P_{\\text{end}}/P_0\\right)^{n}-1$",
  ], answer: 0,
  why: "Solving $P_{\\text{end}}=P_0(1+r)^n$ for $r$ gives $(P_{\\text{end}}/P_0)^{1/n}-1$. The second choice is the simple average growth, which ignores compounding — exactly the mistake the CAGR is introduced to fix. The third is the annualised log return, a related but different quantity, and the fourth raises to $n$ rather than taking the $n$th root." },

{ id: "a21", ref: "f23", topic: "Bias/variance in sample size",
  q: "Why is simply using as much historical data as possible a poor way to estimate $\\boldsymbol\\mu$ and $\\Sigma$?",
  choices: [
    "Older data has larger variance, so including it inflates the standard errors",
    "The optimizer becomes slower as the sample grows, so a cutoff is needed",
    "Because of market changes, going too far back introduces significant bias",
    "Longer samples violate the independence assumption behind the sample covariance",
  ], answer: 2,
  why: "The notes frame this as a bias/variance tradeoff: going too far back in time means the market has changed, so the estimator is significantly biased even though its variance is small, while using too little data makes the variance large. The problem with old data is bias, not variance — the variance argument points the other way, which is what makes the tradeoff a tradeoff." },

{ id: "a22", ref: "f23", topic: "Shrinkage estimators",
  q: "What does the James-Stein result say about estimating a $d$-dimensional mean?",
  choices: [
    "That $\\bar X$ is the unique estimator achieving the Cramér-Rao lower bound when $d\\ge 3$",
    "That $\\bar X$ becomes biased once $d\\ge 3$, so a correction factor is required",
    "That no unbiased estimator of $\\boldsymbol\\mu$ exists once $d\\ge 3$",
    "That for $d\\ge 3$, $\\bar X$ is inadmissible — some estimator has smaller MSE",
  ], answer: 3,
  why: "For $d\\ge 3$ the sample mean is inadmissible: there is an estimator with smaller mean squared error, and the improved estimator is a shrinkage estimator $\\hat\\mu=\\alpha\\bar X+(1-\\alpha)\\mathbf{v}$ with $\\alpha$ a little below 1. Note what the result does *not* say — $\\bar X$ remains unbiased at every dimension. Shrinkage deliberately accepts a little bias to buy a larger reduction in variance." },
];

/* ==================================================================== B */
export const S1B_META = {
  title: "Section 1 · Paper B",
  subtitle: "Final exam · Parts 12-16 · multiple choice",
  minutes: 45,
  pointsPer: 3,
  rules: RULES,
};

export const S1B = [
/* ----------------------------------------------- Part 12: yield curves */
{ id: "b1", ref: "f19", topic: "Why bond prices move",
  q: "Interest rates rise. Why does the value of bonds already in circulation fall?",
  choices: [
    "Because the coupons those bonds pay are contractually reduced whenever market rates rise",
    "Because they become less attractive than the new bonds about to be issued at a higher rate",
    "Because the par value repaid at maturity is adjusted downwards to reflect inflation",
    "Because issuers become substantially more likely to default when borrowing costs rise",
  ], answer: 1,
  why: "The existing bonds are locked into the old, lower rate of return, so a buyer will only take one at a discount that makes it competitive with the new issues. The coupon and par value of a bond are fixed by its terms and do not move with rates, and while default risk is a genuine factor in bond pricing it is not the mechanism behind this particular relationship." },

{ id: "b2", ref: "f19", topic: "Factors in bond pricing",
  q: "Which of the following was NOT among the factors the notes list as determining what you will pay for a one-year zero-coupon bond?",
  choices: [
    "Beliefs about where interest rates are heading",
    "How risky the issuer of the bond is",
    "Expected inflation going forward from today",
    "The historical volatility of the issuer's equity",
  ], answer: 3,
  why: "The four listed factors are the risk-free rate, how risky the issuer is, inflation moving forward, and beliefs about future interest rates. Equity volatility is an input to option pricing in the earlier Parts of the course, not to this one — the issuer's credit risk is what matters here, and it is listed separately." },

{ id: "b3", ref: "f19", topic: "The short rate",
  q: "How do the notes define the short rate $r(t)$?",
  choices: [
    "The rate at which money could be borrowed or loaned at time $t$ for a very short period thereafter",
    "The yield quoted on the shortest-maturity treasury bill trading in the market at time $t$",
    "The lowest borrowing rate available anywhere in the market at time $t$, across all maturities",
    "The rate of return actually realised over the shortest interval present in the observed data",
  ], answer: 0,
  why: "That is the definition verbatim, and the notes stress it is a theoretical construct rather than something you can look up — it is nonetheless an important ingredient in calculations and models of interest rates. The 13-week bill rate is used elsewhere as a practical stand-in for the risk-free rate, but it is not the definition of the short rate." },

{ id: "b4", ref: "f19", topic: "Nelson-Siegel parameters",
  q: "How many parameters does the Nelson-Siegel model have, and what are they?",
  choices: [
    "Three: $\\beta_0$, $\\beta_1$ and $\\beta_2$",
    "Four: $\\beta_0$, $\\beta_1$, $\\beta_2$ and $\\tau$",
    "Five: $\\beta_0$ through $\\beta_3$ and $\\tau$",
    "Six: $\\beta_0$ through $\\beta_3$ and $\\tau_1$, $\\tau_2$",
  ], answer: 1,
  why: "Nelson-Siegel has four parameters — three coefficients and the decay parameter $\\tau$, which controls where the curvature hump sits. The three-factor description is about the *factors* the model combines, not the parameter count. Six parameters belongs to Nelson-Siegel-Svensson, which adds one further term with its own $\\beta_3$ and $\\tau_2$." },

{ id: "b5", ref: "f19", topic: "Fitting the yield curve",
  q: "What is a good choice for fitting the Nelson-Siegel model to observed yields, and why?",
  choices: [
    "Maximum likelihood, since the yields are lognormally distributed about the curve",
    "The method of moments, since the model has as many parameters as there are maturities",
    "Least squares, since this is a mean model with no error distribution specified",
    "Maximum likelihood, since the transition density of the yield curve is available",
  ], answer: 2,
  why: "Nelson-Siegel describes the average yield at each maturity and says nothing about how observations scatter around that curve, so there is no likelihood to maximise — least squares is the natural fit, which is why the package's fitting function is called `calibrate_ns_ols`. Transition densities belong to the continuous-time interest rate models of Part 14, not here." },

/* ------------------------------------------------------ Part 13: PCA */
{ id: "b6", ref: "f20", topic: "Compression",
  q: "The notes describe PCA on yield curves as a compression operation. Compression of what, into what?",
  choices: [
    "Of ten years of history into a single annualised summary statistic",
    "Of a $p$-dimensional covariance matrix into its largest eigenvalue",
    "Of each day's eleven rates into roughly three coefficients on a few shapes",
    "Of eleven separate time series into one index of overall interest rate levels",
  ], answer: 2,
  why: "Instead of storing each yield curve as about ten or eleven values, most of the variability is captured by tracking three numbers — the coefficients on the factors. The compression is across maturities on a given day, not across time, and it keeps three components rather than collapsing everything to a single index." },

{ id: "b7", ref: "f20", topic: "The new coordinate system",
  q: "After a PCA, what is true of the data expressed in the new coordinate system?",
  choices: [
    "Each dimension has sample correlation zero with the others",
    "Each dimension has been scaled to have sample variance one",
    "Each dimension explains the same proportion of the total variance",
    "The coordinate system is centred at the origin of the original axes",
  ], answer: 0,
  why: "The principal components are orthogonal directions, so the projections onto them have sample correlation zero — that is one of the main attractions of the representation. Their variances are the eigenvalues, which are deliberately *unequal* and in decreasing order, and the new system is centred at the sample mean of the data, not at the original origin." },

{ id: "b8", ref: "f20", topic: "Scree plot",
  q: "What does a scree plot show?",
  choices: [
    "The loadings of the first component plotted against maturity",
    "The proportion of variance explained against the component number",
    "The projections of each observation onto the first two components",
    "The cumulative variance explained as components are added, against the cutoff $q$",
  ], answer: 1,
  why: "The scree plot is `explained_variance_ratio_` against component number — in the 2017 yield curve data it starts at about 0.68, drops to about 0.16, and is nearly flat from the fourth component onward. The loadings against maturity is the separate plot of `components_`, and a plot of projections would be a scatter of scores rather than of variances." },

{ id: "b9", ref: "f20", topic: "Naming the components",
  q: "What names are commonly given to the first three principal components of yield curve changes?",
  choices: [
    "Level, slope and curvature",
    "Short end, medium term and long end",
    "Parallel shift, twist and butterfly",
    "Drift, diffusion and jump component",
  ], answer: 2,
  why: "The notes state that the first three components are commonly given the names \"parallel shift,\" \"twist,\" and \"butterfly.\" Level, slope and curvature are the names of the three *Nelson-Siegel* factors, which play an analogous role but are imposed as fixed functional forms rather than learned from the data. Drift and diffusion are terms from the SDEs of Part 14." },

{ id: "b10", ref: "f20", topic: "When PCA fails",
  q: "The notes give an example of data that is genuinely one-dimensional but which PCA will not recover: a set of curves each consisting of a single narrow spike, with the spike in a different position in each curve. Why does PCA fail here?",
  choices: [
    "Because the curves are not well modelled as a linear combination of a few fixed shapes",
    "Because the sample covariance matrix of such data is not positive definite",
    "Because the data has not been shifted to have sample mean zero before the analysis",
    "Because there are more observations than there are variables in this situation",
  ], answer: 0,
  why: "PCA is best suited to find linear structure — it works when the observations are well modelled as a linear combination of a few basis vectors. One number, the spike's position, describes each curve, but that dependence is not linear in any fixed set of shapes, so PCA cannot see it. The mean correction is part of the algorithm and happens regardless; $n$ versus $p$ is irrelevant to the point." },

/* ------------------------------------------- Part 14: interest rates */
{ id: "b11", ref: "f21", topic: "Brownian transition density",
  q: "For a standard Brownian motion observed to be at $z_s$ at time $s$, what is the transition density to time $t>s$?",
  choices: [
    "Normal with mean 0 and variance $t$",
    "Normal with mean $z_s$ and variance $t$",
    "Normal with mean 0 and variance $t-s$",
    "Normal with mean $z_s$ and variance $t-s$",
  ], answer: 3,
  why: "Conditioning on the value at time $s$ is like restarting the process there, except that the initial value is $z_s$ rather than 0. The elapsed time is $t-s$, so $Z(t)\\mid Z(s)=z_s$ is $N(z_s,\\,t-s)$. The unconditional distribution $N(0,t)$ is what you get before conditioning on anything." },

{ id: "b12", ref: "f21", topic: "Likelihood from transition densities",
  q: "Why does the Markov property make the likelihood for discretely observed data tractable?",
  choices: [
    "Because it makes all of the observations mutually independent of one another, so the joint density is a simple product",
    "Because each conditional density depends only on the previous observation, giving a product of transition densities",
    "Because it guarantees the observations are identically distributed at every point in time",
    "Because it means the first observation can be dropped from the product without losing information",
  ], answer: 1,
  why: "The chain rule factors the joint density into conditionals; the Markov property collapses each one to depend on the immediately preceding observation only, so $\\ell(\\theta)=\\sum_i\\log p(t_i,x_i,t_{i+1},x_{i+1})+\\log f(x_0)$. The observations are emphatically *not* independent — a mean-reverting rate is correlated through time — and the $\\log f(x_0)$ term for the first observation stays in the likelihood." },

{ id: "b13", ref: "f21", topic: "Mean reversion",
  q: "Under the Vasicek model with $\\kappa>0$, the rate is currently below its long-term mean $\\bar r$. What happens next?",
  choices: [
    "On average the rate increases in the next time step",
    "On average the rate decreases in the next time step",
    "The rate is equally likely to rise or fall, since the drift is zero below $\\bar r$",
    "The rate is held at $\\bar r$ until a new shock arrives",
  ], answer: 0,
  why: "The drift is $\\kappa(\\bar r-r_t)$, which is positive when $r_t<\\bar r$, so the rate tends upward — and symmetrically it tends downward when the rate is above $\\bar r$. That is mean reversion. The drift is zero only exactly at $\\bar r$, and the $\\sigma\\,dZ_t$ term keeps the process moving in any case." },

{ id: "b14", ref: "f21", topic: "CIR positivity",
  q: "Under what condition are rates generated by the Cox-Ingersoll-Ross model strictly positive?",
  choices: [
    "When $\\kappa>\\sigma$",
    "When $\\bar r>\\sigma^2$",
    "When $\\kappa\\bar r>\\sigma^2/2$",
    "When $\\sigma^2<2\\kappa$, regardless of $\\bar r$",
  ], answer: 2,
  why: "CIR rates are nonnegative in general, and strictly positive provided $\\kappa\\bar r>\\sigma^2/2$ — the drift pulling up from zero has to beat the volatility pushing down. All three quantities enter the condition, so no version that drops $\\bar r$ or $\\kappa$ can be right. This guarantee is the primary advantage of CIR over Vasicek." },

/* ------------------------------------------------------ Part 15: CAPM */
{ id: "b15", ref: "f22", topic: "Portfolio variance",
  q: "A portfolio puts weight $w$ on asset 1 and $1-w$ on asset 2, with standard deviations $\\sigma_1,\\sigma_2$ and correlation $\\rho_{12}$. What is its variance?",
  choices: [
    "$w^2\\sigma_1^2+(1-w)^2\\sigma_2^2$",
    "$w\\sigma_1^2+(1-w)\\sigma_2^2+2w(1-w)\\sigma_1\\sigma_2\\rho_{12}$",
    "$\\left(w\\sigma_1+(1-w)\\sigma_2\\right)^2$",
    "$w^2\\sigma_1^2+(1-w)^2\\sigma_2^2+2w(1-w)\\sigma_1\\sigma_2\\rho_{12}$",
  ], answer: 3,
  why: "Expanding $V(wR_1+(1-w)R_2)$ gives squared weights on the two variances plus a cross term $2w(1-w)\\operatorname{Cov}(R_1,R_2)$, and the covariance is $\\sigma_1\\sigma_2\\rho_{12}$. Dropping the cross term assumes the assets are uncorrelated, and the squared-sum version is what you would get only if they were perfectly correlated. Note that the *mean* does use the weights linearly — it is the variance that squares them." },

{ id: "b16", ref: "f22", topic: "The efficient frontier",
  q: "Why is only part of the mean/standard-deviation curve called the efficient frontier?",
  choices: [
    "Because the remaining portfolios require negative weights, which are not permitted here",
    "Because the remaining portfolios offer smaller expected value for the same or larger SD",
    "Because the remaining portfolios all lie below the minimum variance portfolio in SD",
    "Because the remaining portfolios cannot be mixed with the risk-free asset at all",
  ], answer: 1,
  why: "No investor would choose a portfolio with smaller expected value and larger standard deviation when another on the curve dominates it, so the lower branch is inadmissible — the efficient frontier is what is left. The discarded branch runs from the minimum variance portfolio downward in expected return, not downward in SD; MV is the leftmost point of the whole curve." },

{ id: "b17", ref: "f22", topic: "Capital market line",
  q: "Which statement about the capital market line is correct?",
  choices: [
    "It is the line joining the risk-free portfolio to the tangency portfolio, and portfolios on it are efficient",
    "It is the curve traced by all portfolios of risky assets, and the tangency portfolio is its highest point",
    "It is the line of slope $E(R_M)-r_0$ on which CAPM predicts that all individual stocks will lie",
    "It is the line joining the minimum variance portfolio to the tangency portfolio of risky assets",
  ], answer: 0,
  why: "The CML joins $F$ to $T$, and the portfolios falling on it are called efficient portfolios; its slope is the Sharpe ratio, shared by all of them. The line of slope $E(R_M)-r_0$ on which individual stocks lie is the *security* market line, which is a different plot entirely — its horizontal axis is $\\beta$, not standard deviation." },

{ id: "b18", ref: "f22", topic: "Beta and the market",
  q: "Why does the notes' derivation conclude that $\\sum_j w_j\\beta_j=1$?",
  choices: [
    "Because the weights in any portfolio sum to one, and each $\\beta_j$ is itself one of those weights",
    "Because CAPM constrains every individual stock's $\\beta$ to lie somewhere between zero and one",
    "Because the market portfolio is by construction equally weighted across all of the stocks in it",
    "Because $\\operatorname{Cov}(R_M,R_M)=V(R_M)$, so dividing the decomposition by $V(R_M)$ gives one",
  ], answer: 3,
  why: "Writing $V(R_M)=\\operatorname{Cov}(R_M,R_M)=\\sum_j w_j\\operatorname{Cov}(R_j,R_M)$ and dividing both sides by $V(R_M)$ turns the left side into 1 and each term on the right into $w_j\\beta_j$. The reading is that on average the stocks in the portfolio have $\\beta$ of 1; individual betas are free to exceed 1, as NVDA's $\\approx 2.5$ shows." },

{ id: "b19", ref: "f22", topic: "Reading the regression code",
  q: "The code computes `covmat = np.cov(marketExReturns, stockExReturns)` and then `beta = covmat[1,0]/covmat[0,0]`. What are those two entries?",
  choices: [
    "The variance of the stock's excess returns, over their covariance with the market",
    "The correlation between the two series, over the variance of the stock's excess returns",
    "The covariance of the two series, over the variance of the market's excess returns",
    "The covariance of the two series, over the variance of the stock's excess returns",
  ], answer: 2,
  why: "`np.cov` returns the covariance matrix of the two arguments, so the off-diagonal entry is $\\widehat{\\operatorname{Cov}}(X,Y)$ and `[0,0]` is the variance of the *first* argument, which is the market's excess returns. That matches $\\beta_j=\\operatorname{Cov}(R_M,R_j)/V(R_M)$ and the least squares slope with the market on the horizontal axis. Dividing by the stock's own variance would reverse the regression." },

/* ------------------------------------- Part 16: portfolio optimization */
{ id: "b20", ref: "f23", topic: "Markowitz",
  q: "Mean/variance portfolio optimization selects weights $\\mathbf{w}$ to do what?",
  choices: [
    "Maximize $\\mathbf{w}^T\\Sigma\\mathbf{w}$ subject to a floor on $\\mathbf{w}^T\\boldsymbol\\mu$",
    "Maximize $\\mathbf{w}^T\\boldsymbol\\mu$ while keeping $\\mathbf{w}^T\\Sigma\\mathbf{w}$ small",
    "Minimize both $\\mathbf{w}^T\\boldsymbol\\mu$ and $\\mathbf{w}^T\\Sigma\\mathbf{w}$ simultaneously",
    "Maximize $\\mathbf{w}^T\\boldsymbol\\mu\\big/\\mathbf{w}^T\\Sigma\\mathbf{w}$ with no further constraint",
  ], answer: 1,
  why: "$\\mathbf{w}^T\\boldsymbol\\mu$ is the portfolio's mean return and $\\mathbf{w}^T\\Sigma\\mathbf{w}$ its variance, so you want the first large and the second small — and as the notes stress, there is generally a tradeoff, so no single $\\mathbf{w}$ wins on both counts. Nobody wants to maximise the variance or minimise the expected return." },

{ id: "b21", ref: "f23", topic: "mean_historical_return",
  q: "What does `pypfopt.expected_returns.mean_historical_return(stockdat)` return by default?",
  choices: [
    "The simple mean of the daily returns, annualised by multiplying by 252",
    "The sample covariance matrix of the returns, referred to as the risk matrix",
    "The compound annual growth rate for each asset",
    "The Ledoit-Wolf shrunk estimate of the mean return vector",
  ], answer: 2,
  why: "The function calculates the CAGR by default; passing `compounding=False` gives the simple mean instead. The risk matrix is built by `risk_models.risk_matrix`, which is a different function, and `ledoit_wolf` is a `method` argument to *that* function — it shrinks the covariance matrix, not the mean vector." },

{ id: "b22", ref: "f23", topic: "Ledoit-Wolf",
  q: "What is `risk_matrix(stockdat, method=\"ledoit_wolf\")` doing, compared with the default?",
  choices: [
    "Estimating the covariance matrix from log returns rather than simple returns",
    "Restricting the covariance matrix to its first three principal components",
    "Dropping assets whose correlations with the rest are not statistically significant",
    "Applying shrinkage to the sample covariance matrix to get a more stable estimate",
  ], answer: 3,
  why: "Ledoit and Wolf (2003) applies shrinkage to the covariance estimate, pulling the noisy sample correlations toward a structured target; in the notes the resulting heat map is visibly less extreme off the diagonal. It is the same idea as James-Stein shrinkage for the mean, transferred to $\\Sigma$ — nothing is truncated to a few components and no assets are dropped." },
];

/* ==================================================================== C */
export const S1C_META = {
  title: "Section 1 · Paper C",
  subtitle: "Final exam · Parts 12-16 · the hardest of the three",
  minutes: 45,
  pointsPer: 3,
  rules: RULES,
};

export const S1C = [
/* ----------------------------------------------- Part 12: yield curves */
{ id: "c1", ref: "f19", topic: "Forward rate function",
  q: "What is the forward rate function, and how does it relate to the yield curve?",
  choices: [
    "It is $r(t)$ for future $t$; the yield curve plots the running average of it",
    "It is $y(t)$ for future $t$; the forward rate is the running average of it",
    "It is the derivative of the yield curve with respect to maturity",
    "It is the yield curve shifted forward by the time to the next coupon payment",
  ], answer: 0,
  why: "The function $r(t)$ for values of $t$ in the future is the forward rate function, while $y(T)=\\frac1T\\int_0^T r(t)dt$ averages it over $[0,T]$ — so the yield curve is the running average of the forward rate curve, which is why the fitted forward curve sits above the yield curve wherever the yield curve is rising. The relationship is an integral one, not a derivative or a shift." },

{ id: "c2", ref: "f19", topic: "Typical shape",
  q: "Why does the yield curve typically rise with maturity, and what is made of departures from that shape?",
  choices: [
    "Because expected inflation is always positive over a longer horizon; departures from the shape indicate that the underlying data have been mis-scraped or mis-scaled",
    "Because risks increase with longer maturities and investors demand better return; departures are read as an important financial indicator",
    "Because coupon payments accumulate over a longer horizon; departures from the shape mean that the issuer's credit rating has recently been downgraded",
    "Because longer-dated bonds are less liquid than short ones; departures from the shape are a numerical artefact of the Nelson-Siegel least squares fit",
  ], answer: 1,
  why: "The notes give the reason as risk: longer maturities carry more of it, so investors demand a better return. Other shapes do occur, and these deviations from the \"normal\" shape are often interpreted as an important financial indicator — an inverted curve being the famous case. They are a feature of the market, not an artefact of the data or of the model used to smooth it." },

{ id: "c3", ref: "f19", topic: "Reading the fitting code",
  q: "After `yld = calibrate_ns_ols(maturities, yobs)[0]`, what is `yld`?",
  choices: [
    "A length-four array holding the fitted $\\beta_0,\\beta_1,\\beta_2,\\tau$",
    "The vector of fitted yields at the maturities supplied",
    "A function, so that `yld(1)` evaluates the fitted yield curve at one year",
    "The residual sum of squares achieved by the least squares fit",
  ], answer: 2,
  why: "The professor's margin note on exactly this line reads: the output is a function, i.e. `yld(1)` evaluates the fitted yield curve at 1. That is also why `yld.forward(t)` works — the returned object carries the fitted parameters and knows how to produce both the yield and the forward rate at any maturity you hand it." },

{ id: "c4", ref: "f19", topic: "Price and yield",
  q: "A zero-coupon bond has par value 100 and matures in $T$ years. Holding everything else fixed, the estimated yield $y(T)$ rises. What happens to $P(T)=100\\,e^{-Ty(T)}$?",
  choices: [
    "It rises, since a higher yield means the bond earns more",
    "It is unchanged, since the par value repaid at maturity is fixed at 100",
    "It falls, since the exponent becomes more negative",
    "It falls only if $T>1$; for shorter maturities it rises",
  ], answer: 2,
  why: "A larger $y(T)$ makes $-Ty(T)$ more negative, so the discount factor shrinks and the price falls. This is the same statement as \"interest rates up, bond prices down,\" now visible in the formula: the payment at maturity is fixed at par, so the only way a higher required return can be delivered is by paying less today. The sign of $T$ does not change, so there is no maturity at which the direction reverses." },

{ id: "c5", ref: "f19", topic: "Nelson-Siegel-Svensson",
  q: "How does the Nelson-Siegel-Svensson model differ from Nelson-Siegel?",
  choices: [
    "It fits the forward rate function directly instead of fitting the yield curve",
    "It replaces least squares with maximum likelihood under a normal error model for yields",
    "It adds one further term, bringing in a second $\\beta$ and a second decay parameter",
    "It lets the parameters vary smoothly over time rather than being refitted each day",
  ], answer: 2,
  why: "Svensson adds an additional term of the same curvature form but with its own decay parameter $\\tau_2$, giving six parameters in total rather than four. The extra flexibility lets it track the short end far more closely, as the fitted plots in the notes show. It is still a mean model fitted by least squares — the package function is `calibrate_nss_ols`." },

/* ------------------------------------------------------ Part 13: PCA */
{ id: "c6", ref: "f20", topic: "The constraint in PCA",
  q: "The projections are defined as $v_i=\\sum_j u_j(x_{ij}-\\bar x_j)$ subject to $\\sum_j u_j^2=1$. Why is the constraint needed?",
  choices: [
    "Without it the variance of the projections could be inflated simply by scaling $\\mathbf{u}$ up",
    "Without it the projections $v_1,\\ldots,v_n$ would fail to have sample mean zero",
    "Without it $\\hat\\Sigma$ would not be symmetric positive definite, so no eigenvectors exist",
    "Without it the successive components would not come out orthogonal to one another",
  ], answer: 0,
  why: "The question being asked is which direction maximises the sample variance of the projections. Multiplying $\\mathbf{u}$ by 10 multiplies that variance by 100 without changing the direction at all, so the problem has no solution until the length is pinned down. The mean correction is handled by the $-\\bar x_j$ inside the sum, and orthogonality comes from $\\hat\\Sigma$ being symmetric, not from this constraint." },

{ id: "c7", ref: "f20", topic: "Reading explained variance",
  q: "A PCA on day-to-day yield curve changes reports `explained_variance_ratio_` beginning `[0.6787, 0.1635, 0.0545, 0.0416, ...]`. Roughly what share of the variability do the first two components account for between them?",
  choices: [
    "About 68%, since the second component adds almost nothing",
    "About 84%",
    "About 90%",
    "About 50%, since the entries are standard deviations rather than variances",
  ], answer: 1,
  why: "These entries are already proportions of variance and they simply add: $0.6787+0.1635\\approx 0.84$. Adding the third takes it to about 0.90, which is why the professor's margin note tells you to focus on the first three factors — everything after them is noise at the level of a percent or two. No square roots are involved; the ratios are computed from the eigenvalues, which are variances." },

{ id: "c8", ref: "f20", topic: "Reading the loadings",
  q: "The first loading vector is `[-0.021, 0.048, 0.096, 0.12, 0.252, 0.327, 0.4, 0.429, 0.414, 0.389, 0.37]` across maturities from one month to thirty years. What does its shape say?",
  choices: [
    "That the very short maturities drive almost all of the day-to-day variation in the curve",
    "That this component contrasts movements in short maturities against those in long ones",
    "That the component is dominated by a single maturity, the one near seven years out",
    "That this component moves all the medium and long maturities together in the same direction",
  ], answer: 3,
  why: "The weights are small at the very short end and then settle near 0.4 across everything from a few years out, all with the same sign — so the component shifts the medium and long parts of the curve up or down together. That is exactly why the first component is called a parallel shift. A contrast would need weights of opposite sign at the two ends, which is the twist." },

{ id: "c9", ref: "f20", topic: "Scaling and the correlation matrix",
  q: "Scaling each variable to sample variance one before running PCA is equivalent to what?",
  choices: [
    "Finding the eigenvectors of the correlation matrix rather than the covariance matrix",
    "Dividing each of the eigenvalues by the trace of the sample covariance matrix $\\hat\\Sigma$",
    "Fitting the PCA to the day-to-day changes in the curve rather than to the levels themselves",
    "Forcing all of the loadings within each individual component to sum to one",
  ], answer: 0,
  why: "Standardising the variables turns the covariance matrix into the correlation matrix, so the decomposition is of the latter. Which one you want is a modelling decision: scale when the variables are on different scales, and in the yield curve case — same units throughout, with relative variance across maturities carrying real information — the recommendation is not to scale. Dividing eigenvalues by the trace gives proportions of variance, a separate calculation." },

{ id: "c10", ref: "f20", topic: "Interpreting a transform",
  q: "`pcaout.transform(newycdelta)` returns `[-0.105, 0.0066, 0.0332, -0.024, ...]` for one day's change in the curve. What are those numbers?",
  choices: [
    "The proportion of that day's variance attributable to each component",
    "The weights on each component needed to reconstruct that day's change",
    "The fitted Nelson-Siegel coefficients for that day's yield curve",
    "The eigenvalues of that day's contribution to the sample covariance matrix",
  ], answer: 1,
  why: "`transform` projects a new observation into the principal component coordinate system, so the output is the vector of coefficients $w_1,w_2,w_3,\\ldots$ in $\\Delta YC\\approx w_1(\\text{shape }1)+w_2(\\text{shape }2)+w_3(\\text{shape }3)$. The professor circles the first three for that reason. They are not proportions — note the negative value — and they are not Nelson-Siegel parameters, which come from a different, imposed model." },

/* ------------------------------------------- Part 14: interest rates */
{ id: "c11", ref: "f21", topic: "What characterises a model",
  q: "Why is the transition density such a useful way to characterise a continuous-time model?",
  choices: [
    "Because it is the only such description that does not require the process to be Markov",
    "Because it determines the model's long-run mean and its volatility without further assumptions",
    "Because different models differ in it, and it supplies the likelihood for discrete observations",
    "Because it makes all the parameters identifiable regardless of how often the process is observed",
  ], answer: 2,
  why: "Different interest rate models can be characterised by their differing transition densities, those densities depend on the unknown parameters, and since we only ever observe the process at discrete times the transition density is exactly what lets us write down the likelihood. It presupposes the Markov property rather than avoiding it, and it does not by itself hand you $\\bar r$ or $\\sigma$ — those are parameters to be estimated." },

{ id: "c12", ref: "f21", topic: "Reading the MLE output",
  q: "Fitting Vasicek to the 10-year treasury note rate (`^TNX`, 2012-2025) with `dt = 1/252` returns `rbar: 3.4985`, `kappa: 0.1864`. How should these be read?",
  choices: [
    "The rate reverts towards about 3.5%, and it does so slowly",
    "The rate reverts towards about 0.19%, and 3.5 is the half-life in years",
    "The rate reverts towards about 3.5%, and reaches it within about two months",
    "The rate drifts upward at 3.5% per year with volatility 0.19",
  ], answer: 0,
  why: "$\\bar r$ is the long-term mean, here about 3.5 (the series is quoted in percent), and $\\kappa$ is the speed of mean reversion. A $\\kappa$ of 0.19 against a time unit of one year is small, so the pull back toward 3.5% is weak and slow — consistent with the plotted series, which wanders for years at a time well away from 3.5%. Neither parameter is a drift rate or a volatility; $\\sigma^2$ is reported separately." },

{ id: "c13", ref: "f21", topic: "Vasicek versus CIR",
  q: "Which statement correctly contrasts the Vasicek and CIR models?",
  choices: [
    "They share a diffusion term, but CIR's drift pulls harder as the rate approaches zero",
    "CIR has closed-form MLEs, where fitting Vasicek requires numerical optimisation",
    "CIR has a normal transition density, where Vasicek's is non-central chi-square",
    "They share a drift term, but CIR's diffusion depends on the current level of the rate",
  ], answer: 3,
  why: "Both use the drift $\\kappa(\\bar r-r_t)dt$; CIR's only change is the diffusion, $\\sigma\\sqrt{r_t}\\,dZ_t$ instead of $\\sigma\\,dZ_t$. The remaining choices invert the facts: it is Vasicek whose transition density is normal and which has closed-form MLEs from Theorem 1, while CIR's density is non-central chi-square, which is why a package such as `pymle` is needed to fit it." },

{ id: "c14", ref: "f21", topic: "The first observation",
  q: "In the log-likelihood $\\ell(\\theta)=\\sum_{i=0}^{n-1}\\log p(t_i,x_i,t_{i+1},x_{i+1})+\\log f(x_0)$, what is the final term?",
  choices: [
    "A penalty term that regularises the estimate when the sample is short",
    "The Jacobian of the transformation from the increments back to the levels",
    "A normalising constant, which can always be dropped without affecting the MLE",
    "The density of the first observation, which has no predecessor to condition on",
  ], answer: 3,
  why: "The chain rule leaves $f(x_0)$ at the end of the factorisation: every other observation is written conditionally on the one before it, but the first has nothing before it. It is not a constant — it depends on $\\theta$ — so it is not free to discard, though in practice its single-observation contribution is swamped by the $n$ transition terms." },

/* ------------------------------------------------------ Part 15: CAPM */
{ id: "c15", ref: "f22", topic: "Mixing with the risk-free asset",
  q: "Weight $w$ goes on a portfolio with mean 0.15 and SD 0.25, and $1-w$ on a risk-free asset returning 0.06. Why does $V(R)$ reduce to $w^2(0.25)^2$?",
  choices: [
    "Because the two weights are constrained to sum to exactly one in this problem",
    "Because the risk-free asset has zero variance and zero covariance with the portfolio",
    "Because $w$ is assumed to lie between 0 and 1, so the cross term becomes negligible",
    "Because the two assets are assumed to be uncorrelated with one another throughout",
  ], answer: 1,
  why: "A risk-free rate is a constant, so its variance is zero and so is its covariance with anything — both of the other terms in the variance expansion vanish exactly, not approximately. \"Uncorrelated\" is too weak a statement: two *risky* uncorrelated assets would still contribute two variance terms. This is also why $SD(R)=w/4$ comes out linear in $w$, giving a straight line in the mean-SD plane." },

{ id: "c16", ref: "f22", topic: "Sharpe ratio along the CML",
  q: "Two investors both hold efficient portfolios, one much riskier than the other. How do their Sharpe ratios compare?",
  choices: [
    "The riskier portfolio has the higher Sharpe ratio, since it earns the greater excess return of the two",
    "The safer portfolio has the higher Sharpe ratio, since it takes on less risk per unit of reward",
    "They are equal, since the increase in risk relative to the increase in reward is constant along the line",
    "They cannot be compared at all without knowing each investor's own tolerance for risk",
  ], answer: 2,
  why: "Efficient portfolios lie on the capital market line, and the Sharpe ratio *is* the slope of that line, so it is the same for every point on it. Moving up the line buys more excess return at a proportionally higher standard deviation; what changes is the scale of the position, not its efficiency. Risk tolerance decides where on the line you sit, not what the slope is." },

{ id: "c17", ref: "f22", topic: "Market portfolio",
  q: "What is the market portfolio $M$ in Figure 17.1 of R&M?",
  choices: [
    "The tangency portfolio for a collection of risky assets",
    "The minimum variance portfolio among all risky assets",
    "The equally weighted portfolio across all listed stocks",
    "The portfolio whose $\\beta$ is zero by construction",
  ], answer: 0,
  why: "The notes define $M$ as the market portfolio, i.e. the tangency portfolio for a collection of risky assets — the point where the line from the risk-free asset touches the efficient frontier. On the security market line plot it sits at $\\beta=1$, not $\\beta=0$; a $\\beta$ of zero would mean no covariance with the market at all, which is what the risk-free asset has." },

{ id: "c18", ref: "f22", topic: "Plausible betas",
  q: "Which pair of estimated betas is consistent with the examples given in the notes?",
  choices: [
    "NVDA about 0.27 and KO about 2.5",
    "NVDA about 2.5 and KO about 0.27",
    "NVDA about 1.0 and KO about 1.0",
    "NVDA about 2.5 and KO about 1.6",
  ], answer: 1,
  why: "A chip maker moves far more than the market and a soft drinks company far less, so the large $\\beta$ belongs to NVDA ($\\approx 2.5$) and the small one to KO ($\\approx 0.27$). The notes' own AAPL estimate of about 1.11, against the 1.09 Yahoo Finance reported, is the reference point for an ordinary large-cap stock — close to the market's $\\beta$ of 1." },

{ id: "c19", ref: "f22", topic: "Reading the monthly aggregation",
  q: "The CAPM code divides the quoted 13-week bill rate by 1200 before subtracting it from monthly returns. Why 1200?",
  choices: [
    "100 to convert from percent, and 12 to average over the twelve bills issued each year",
    "1200 is the number of observations in five years of monthly data, used to take the mean",
    "252 trading days divided by 12 months, rounded to a convenient constant",
    "100 to convert from percent, and 12 to convert an annual rate to a monthly one",
  ], answer: 3,
  why: "The rate is quoted as an annual percentage, so dividing by 100 makes it a fraction and dividing by 12 puts it on the same monthly footing as the returns it is being subtracted from — recall that rates are almost always expressed in annual terms and must be scaled to the period you are working in. Five years of monthly data is 60 observations, not 1200, and the 252 convention is for daily data." },

/* ------------------------------------- Part 16: portfolio optimization */
{ id: "c20", ref: "f23", topic: "Why the simple mean fails",
  q: "Growing AAPL's initial price for five years at the simple annualised mean daily return gives 267.67, against an actual 250.19. What is wrong?",
  choices: [
    "The daily returns are not independent, so their mean is biased upward",
    "Five calendar years contain only about 1256 trading days, so the horizon is too long",
    "The returns should have been computed from log prices rather than simple prices",
    "The simple mean ignores compounding, so it overstates the growth rate needed",
  ], answer: 3,
  why: "A mean of daily returns, multiplied up, treats each year's return as if it were earned on the original capital; in reality the first year's gain itself earns a return thereafter. Since the naive rate reaches a *larger* final value than actually occurred, the rate it reports must be too high — which is why the CAGR, at 0.2821 against 0.2995, is lower. The trading-day correction is a small refinement the notes mention separately." },

{ id: "c21", ref: "f23", topic: "Error bars on mu",
  q: "Under the lognormal pricing model with $\\sigma=0.2$, $n=5$ and $\\mu=0.3$, the notes obtain $SE(\\hat r)\\approx 0.121$. What is the point being made?",
  choices: [
    "That five years of daily data is comfortably enough for the estimate to be reliable enough to optimize against",
    "That the standard error shrinks like $1/n$, so extending the sample to a decade would halve it",
    "That the uncertainty in a single stock's estimated return is large enough to make practical use challenging",
    "That the lognormal model understates the real uncertainty compared with a heavy-tailed alternative",
  ], answer: 2,
  why: "A standard error of about 0.12 on an estimated annual return of about 0.28 means the estimate is barely distinguishable from a wide range of alternatives — and the optimizer then treats it as if it were known exactly. The professor's own note reads: significant amount of uncertainty in my estimate of the rate of return for individual stocks, makes practical use of these approaches challenging. The variance of the log return falls like $1/n$, so the standard error falls only like $1/\\sqrt{n}$." },

{ id: "c22", ref: "f23", topic: "The shrinkage estimator",
  q: "A shrinkage estimator takes the form $\\hat{\\boldsymbol\\mu}=\\alpha\\bar X+(1-\\alpha)\\mathbf{v}$. What are $\\alpha$ and $\\mathbf{v}$?",
  choices: [
    "$\\alpha$ is below but close to 1, and $\\mathbf{v}$ is a target, often set to zero",
    "$\\alpha$ is above 1, and $\\mathbf{v}$ is the previous period's sample mean",
    "$\\alpha$ is the proportion of variance explained, and $\\mathbf{v}$ is the leading eigenvector",
    "$\\alpha$ is chosen to make the estimator unbiased, and $\\mathbf{v}$ is the true mean",
  ], answer: 0,
  why: "The estimator pulls the sample mean a little way toward a target, so $\\alpha<1$ but close to 1, and $\\mathbf{v}$ is often set to $\\mathbf{0}$ though the notes say it can be anything. The point is to trade a little bias for a larger reduction in variance, so an $\\alpha$ chosen to preserve unbiasedness would defeat the purpose — and the true mean is of course not available to shrink toward." },
];

export const SECTION1_PAPERS = [
  { id: "s1a", meta: S1A_META, questions: S1A },
  { id: "s1b", meta: S1B_META, questions: S1B },
  { id: "s1c", meta: S1C_META, questions: S1C },
  { id: "s1d", meta: S1D_META, questions: S1D },
  { id: "s1e", meta: S1E_META, questions: S1E, figures: S1E_FIGURES },
];
