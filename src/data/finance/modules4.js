/* StatLab — Parts 12 through 16: the material in Section 1 of the final.
 *
 * Built from Lectures 19-23 (12 Nov - 3 Dec 2026), which are scans of the
 * printed notes with the professor's own worked answers in the margins.
 * Where a margin answer settles a question it is reproduced here, because
 * that is what the exam is written against.
 *
 * Section 1 of the final is multiple choice on Parts 12 and beyond — the
 * material neither midterm covered — "much like the questions from the two
 * midterms". So the same rules apply: no notes, no calculator, code is read
 * and interpreted rather than written, and what is tested is whether you
 * understand what a model is doing and why.
 */

export const FINANCE_MODULES_4 = [

/* ==================================================================== f19 */
{
  id: "f19",
  part: "Part 12",
  title: "Yield Curve Models",
  minutes: 14,
  summary: "Compounding and discounting, zero-coupon versus coupon bonds, the short rate, the yield curve, and the Nelson-Siegel model.",
  blocks: [
    { kind: "plain", title: "What changed in this Part",
      body: "Everything up to here was about **equities** and products derived from equities, mainly options. This Part switches to **bonds**: a mechanism by which firms or governments borrow money. The entity sells a bond with specified terms — repaid at a certain time (the **maturity date**), for a certain amount.\n\nThe topic is enormous and full of terminology. The notes deliberately restrict to the big-picture issues where statistical modelling is relevant.",
      after: "So when a question asks what this Part is *for*, the answer is not \"bonds\" in general. It is: given market prices for bonds, what can we say about the whole term structure of interest rates, and how do we model it?" },

    { kind: "math", title: "Compounding",
      body: "Rates are (almost) always expressed in **annual** terms, so returns over shorter periods have to be scaled, and the **frequency of compounding** matters.\n\n**Example from the notes.** $\\$100$ at an interest rate of 6%, compounded **every month**, held for **two years**, is worth",
      tex: ["100\\times\\left(1+\\frac{0.06}{12}\\right)^{24}"],
      after: "Note what goes where: the **rate is divided by the number of compounding periods per year**, and the **exponent is periods per year times years**. In general, at rate $r$, compounded $n$ times a year, held $T$ years, the total rate of return is $(1+r/n)^{nT}$." },

    { kind: "math", title: "Continuous compounding",
      body: "Let the compounding get infinitely frequent and the expression has a limit:",
      tex: ["\\lim_{n\\to\\infty}\\left(1+\\frac{r}{n}\\right)^{nT}=e^{Tr}"],
      after: "That is **continuous compounding**, and it is why exponentials appear everywhere in what follows. It is not an approximation someone made for convenience — it is the exact limit of the compounding you already understand." },

    { kind: "idea", title: "Discounting — the professor's own worked exercise",
      body: "*Someone tells you that they have a contract that will pay you $\\$1000$ in 1.5 years. You believe that you can invest your money at a risk-free rate of 5% over that period. What is the most you would be willing to pay for this contract?*\n\nIf I invest $x$ at the risk-free rate, after 1.5 years I would have $xe^{0.05(1.5)}$. What value of $x$ would force $xe^{0.05(1.5)}=1000$?",
      tex: ["x=1000\\,e^{-0.05(1.5)}=927.74"],
      after: "I am **discounting** the $\\$1000$ at the risk-free rate. So I am not willing to pay more than $\\$927.74$.\n\nHis margin note adds the point the exam will want: **many bonds do have risk** — the issuer may not repay — so the amount I am willing to pay also depends on my **perception of that risk**, and will be lower still." },

    { kind: "plain", title: "Zero-coupon and coupon bonds",
      body: "That exercise describes a bond which makes a **single, fixed payment at its maturity**. That is a **zero-coupon bond**. The holder simply receives the **par** (or **face**) value at the maturity date.\n\nAlternatively, some bonds make **coupon payments** — periodic payments to the bondholder at specified points in time.",
      after: "**The US naming conventions, which are the kind of thing a one-line question asks for directly:**\n\n- US government bonds with maturities **longer than a year** make coupon payments **every six months**.\n- \"**Bonds**\" refers to instruments with maturities of **10 to 30 years**.\n- \"**Notes**\" refers to maturities of **a year to 10 years**.\n- US **treasury bills** have maturity of **a year or less** and make **no** coupon payments — they are zero-coupon." },

    { kind: "idea", title: "What sets the price — and why rates up means prices down",
      body: "*I am offering you a zero-coupon bond with a maturity of one year and a par value of 100 dollars. What are the factors determining how much you are willing to pay me today?* His four answers:",
      list: [
        "the **risk-free rate**;",
        "**how risky the bond issuer is**;",
        "**inflation** moving forward;",
        "**beliefs about future interest rates**.",
      ],
      after: "*If interest rates go up, then the value of bonds goes down. Why?* His answer, verbatim in substance: **the bonds currently in circulation become less valuable compared to the new bonds to be issued, which will have a higher rate of return.**\n\nIt becomes clear from this that what someone will pay for a bond depends heavily on **opinions regarding future interest rate shifts** — which is exactly why the rest of the Part is about modelling the whole path of rates, not just today's number." },

    { kind: "idea", title: "Why one interest rate is not enough",
      body: "Everything so far has used a single rate $r$. That is fine for a zero-coupon bond, which has exactly one payment at one date. But consider a five-year coupon bond with semi-annual coupons. It pays at $0.5, 1.0, 1.5, \\ldots, 5.0$ years — **ten dates**, plus the par value at the end.\n\nTo price it you discount every payment separately and add:\n\n$$P=\\sum_{k=1}^{10} C\\,e^{-t_k\\,y(t_k)} \\;+\\; \\text{Par}\\times e^{-5\\,y(5)}$$\n\nand each term needs **the rate appropriate to its own maturity**. There is no reason the right rate for six months should equal the right rate for five years, and empirically it does not.",
      after: "So a single number cannot price even a fairly ordinary bond. What is needed is a **rate for every maturity** — a whole function $y(t)$, not a scalar. That function is the **yield curve**, and constructing, modelling and smoothing it is the rest of this Part.\n\nThis is also the honest answer to \"why does a statistics course care about bonds?\" The market quotes prices at a handful of maturities. We need a smooth function defined everywhere, estimated from noisy, irregularly spaced observations. That is a **curve-fitting problem**, which is why Nelson-Siegel is a statistical model fitted by least squares rather than a formula from finance theory." },

    { kind: "math", title: "The short rate, the yield, and the yield curve",
      body: "A crucial quantity is the **short rate** at time $t$, written $r(t)$: the rate at which money could be borrowed or loaned at time $t$, **for a very short period of time thereafter**. This rate is a **theoretical construct**, but it is an important ingredient in calculations and models of interest rates.\n\nThe quantity",
      tex: ["y(T)=\\frac{1}{T}\\int_0^T r(t)\\,dt"],
      after: "is the **average** value of the rate from time 0 to time $T$. It is called the **yield** at maturity $T$, because the current fair value of a zero-coupon bond with maturity $T$ is",
      },

    { kind: "math", title: "Price from yield",
      body: "",
      tex: ["P(T)=\\text{Par value}\\times\\exp\\{-T\\,y(T)\\}"],
      after: "Two named objects fall out of this:\n\n- the function $r(t)$ for **future** values of $t$ is the **forward rate function**;\n- a plot of $y(t)$ against $t$ is the **yield curve**.\n\nAnd the construction runs backwards too. If market prices give me $P(T_1),\\ldots,P(T_n)$ for $n$ different maturities, I can invert that expression to approximate $y(T_i)$ at those same maturities. The exact details are omitted in the notes; the **result is an estimate of the current yield curve**." },

    { kind: "plain", title: "The shape of the curve",
      body: "The **typical** shape is that **yield increases with maturity**, since risks increase with longer maturities and investors will demand a better return for bearing them. Other shapes do occur, and these **deviations from the \"normal\" shape are often interpreted as an important financial indicator**.",
      after: "The 2026 data plotted in the notes rises steeply over the first two or three years, from about 4.1% to about 4.9%, then flattens out, reaching roughly 5.6% at 20 years and sitting fractionally lower at 30. Treasury yield curve data is public; the notes scrape it straight from `home.treasury.gov` with `pd.read_csv`." },

    { kind: "math", title: "The Nelson-Siegel model",
      body: "The **Nelson-Siegel model** for the yield curve is",
      tex: ["y(t)=\\beta_0+\\beta_1\\!\\left(\\frac{1-e^{-t/\\tau}}{t/\\tau}\\right)+\\beta_2\\!\\left(\\frac{1-e^{-t/\\tau}}{t/\\tau}-e^{-t/\\tau}\\right)"],
      after: "This is a function of **four** parameters: $\\beta_0$, $\\beta_1$, $\\beta_2$ **and $\\tau$**. The corresponding **forward rate function** is",
      },

    { kind: "math", title: "The implied forward rate function",
      body: "",
      tex: ["r(t)=\\beta_0+\\beta_1e^{-t/\\tau}+\\beta_2\\!\\left(\\frac{t}{\\tau}e^{-t/\\tau}\\right)"],
      after: "In the plots in the notes the forward rate function sits **above** the fitted yield curve wherever the curve is rising — which is exactly what you would expect from $y$ being a running average of $r$." },

    { kind: "trap", title: "How it is fitted — and the mistake to avoid",
      body: "*What would be a good choice for fitting this model to observed data?* His answer: **this is a mean model, so using least squares makes sense.**\n\nThat is the whole point. Nelson-Siegel says what the *average* yield is at each maturity. It says **nothing** about how the observed points scatter around that curve, so there is no likelihood to maximise unless you bolt an error distribution onto it. Least squares is the natural fit.",
      after: "**The trap:** reaching for maximum likelihood because every other model in the second half of this course was fitted by MLE. Here there is no distributional assumption in the model, so least squares is the answer that matches the notes." },

    { kind: "code", title: "The code, which you only have to read",
      body: "The Python package is `nelson-siegel-svensson`. `NelsonSiegelCurve` returns the **yield function** for specified parameter values, in the order $\\beta_0,\\beta_1,\\beta_2,\\tau$:",
      code: `import nelson_siegel_svensson as nss
yld = nss.NelsonSiegelCurve(4.0, -3.0, -3.0, 2)
t = np.linspace(0, 30, 100)
plt.plot(t, yld(t))`,
      after: "Fitting to data uses `calibrate_ns_ols` — note **ols**, ordinary least squares, confirming the answer above:\n\n```\nfrom nelson_siegel_svensson.calibrate import calibrate_ns_ols\nyobs = np.array(YCdata.loc[\"2026-03-03\"])\nyld  = calibrate_ns_ols(maturities, yobs)[0]\n```\n\nHis margin note on that line: **the output is a function**, i.e. you write `yld(1)` to evaluate the fitted yield curve at 1 year. And `yld.forward(t)` gives the forward rate function." },

    { kind: "plain", title: "Nelson-Siegel-Svensson",
      body: "The **Nelson-Siegel-Svensson** model includes an **additional term and two more parameters** — a second $\\beta$ and a second decay parameter $\\tau_2$:",
      tex: ["y(t)=\\beta_0+\\beta_1\\!\\left(\\frac{1-e^{-t/\\tau_1}}{t/\\tau_1}\\right)+\\beta_2\\!\\left(\\frac{1-e^{-t/\\tau_1}}{t/\\tau_1}-e^{-t/\\tau_1}\\right)+\\beta_3\\!\\left(\\frac{1-e^{-t/\\tau_2}}{t/\\tau_2}-e^{-t/\\tau_2}\\right)"],
      after: "Six parameters in total. The same package fits it, with `calibrate_nss_ols`. The extra term buys flexibility in the shape — in the notes the NSS fit tracks the short end much more closely than the plain Nelson-Siegel fit did." },

    { kind: "key", title: "The ten facts to carry into the exam",
      body: "You have the whole Part now. These are the lines most likely to be asked for directly — if any of them does not yet feel obvious, the block above it is where to go back to.",
      list: [
        "Rates are **almost always quoted in annual terms**. Returns over shorter periods must be scaled, and the **frequency of compounding** is a crucial part of the total return.",
        "Compounding $n$ times a year for $T$ years at rate $r$ multiplies the investment by $(1+r/n)^{nT}$; the limit as $n\\to\\infty$ is $e^{rT}$ — **continuous compounding**.",
        "To value a future payment you **discount it at the risk-free rate**: a payment $X$ at time $T$ is worth $Xe^{-rT}$ today.",
        "A **zero-coupon bond** makes a single fixed payment at maturity — the **par** (or **face**) value. A **coupon bond** also makes periodic payments along the way.",
        "US government: **bonds** mature in 10 to 30 years, **notes** in 1 to 10 years — both pay coupons every six months. **Treasury bills** mature in a year or less and pay **no** coupons.",
        "Four things set what you will pay for a bond: the **risk-free rate**, **how risky the issuer is**, **expected inflation**, and **beliefs about future interest rates**.",
        "**Interest rates up $\\Rightarrow$ bond values down**, because bonds already in circulation become less attractive than the new ones about to be issued at a higher rate.",
        "The **short rate** $r(t)$ is the rate at which money could be borrowed or loaned at time $t$ for a very short period thereafter. It is a **theoretical construct**.",
        "The **yield** at maturity $T$ is $y(T)=\\frac{1}{T}\\int_0^T r(t)\\,dt$ — the *average* short rate over $[0,T]$ — and a zero-coupon bond's fair value is $P(T)=\\text{Par}\\times e^{-Ty(T)}$.",
        "**Nelson-Siegel has four parameters**: $\\beta_0,\\beta_1,\\beta_2$ and $\\tau$. It is a **mean model**, so it is fitted by **least squares**.",
      ] },
  ],
},

/* ==================================================================== f20 */
{
  id: "f20",
  part: "Part 13",
  title: "PCA on Yield Curves",
  minutes: 16,
  summary: "Nelson-Siegel as three named factors, then principal components as the data-driven alternative: eigenvectors, variance explained, the scree plot, loadings, and parallel shift / twist / butterfly.",
  blocks: [
    { kind: "plain", title: "The three Nelson-Siegel factors, by name",
      body: "Recall the Nelson-Siegel model. It builds a yield curve as a **linear combination of three factors**, and the notes give them names:",
      list: [
        "the **level factor** has coefficient $\\beta_0$ and represents the **baseline yield across all maturities**;",
        "the **slope factor** has coefficient $\\beta_1$ and quantifies the **difference between short-term and long-term rates**;",
        "the **curvature factor** has coefficient $\\beta_2$ and models **shifts in the medium-term rates**.",
      ],
      after: "The weights on these factors vary over time, but the model **posits that these three factors account for most of the variability in yield curves**.\n\nThe shapes are worth picturing: plotted against $t/\\tau$, **level** is flat at 1; **slope** starts at 1 and decays towards zero; **curvature** starts at 0, rises to a hump around $t/\\tau\\approx 2$, then decays. Hence the names." },

    { kind: "idea", title: "Two ways to see what the model is doing",
      body: "**First, smoothing.** The original, noisy data is being used to fit a simpler form to the curve. The hope is that this separates the important signal or trend from the unimportant scatter around that curve.\n\n**Second, compression.** Instead of storing each yield curve as approximately ten values, we capture most of the variability by tracking **three numbers** — the coefficients on these factors. This also aids *communicating* shifts: one can, and people do, talk about how the \"slope component\" has changed over time.",
      after: "A natural question then becomes: **are there better factors to use for this purpose?** Instead of assuming the functional forms above, can we use a training set of real yield curves to determine **data-driven** factors which are \"optimal\" for smoothing and compressing all yield curves?\n\n**Principal components analysis is well-suited for this task, and is commonly used in this specific application.**" },

    { kind: "plain", title: "What PCA is",
      body: "A standard, classic tool for **dimension reduction**. It has some drawbacks, **mostly in that it is best suited to find linear structure in data**, but in the right situation it is a very effective tool.\n\nThe toy picture in the notes: a cloud of points lying along a diagonal line in the $(x_1,x_2)$ plane. His comment on it — *there is a clear, linear relationship between $x_1$ and $x_2$; it seems quite possible that a **one-dimensional projection would retain the important information***.",
      after: "Redraw the same cloud with new axes $u_1,u_2$ **centred on the sample mean** $(\\bar x_1,\\bar x_2)$ and rotated to lie along and across the cloud, and those axes seem a far more natural representation. The $u_1$ axis **captures the major source of variability** in the data. These axes are formed from the **principal components**." },

    { kind: "math", title: "The formal setup",
      body: "Suppose we have observed $n$ vectors $\\mathbf{x}_i$, each of dimension $p$:\n\n$$\\mathbf{x}_i=(x_{i1},x_{i2},\\ldots,x_{ip})^T,\\qquad i=1,\\ldots,n.$$\n\nFor example, $\\mathbf{x}_i$ could be **a single yield curve**. Consider all possible linear combinations of the original variables formed by different choices of $\\mathbf{u}$:",
      tex: ["v_i=\\sum_{j=1}^p u_j(x_{ij}-\\bar x_j),\\qquad i=1,\\ldots,n", "\\text{subject to}\\quad \\sum_{j=1}^p u_j^2=1"],
      after: "The constraint is what makes this well posed — without it you could inflate the variance of the $v_i$ simply by scaling $\\mathbf{u}$ up.\n\nHence each choice of $\\mathbf{u}$ is a **direction** centred on the sample mean, and the new measurements $v_1,\\ldots,v_n$ are the **projections** of the original observations onto that direction.\n\n**We now ask:** what choice of $\\mathbf{u}$ **maximizes the sample variance** of the resulting numbers $v_1,\\ldots,v_n$?" },

    { kind: "plain", title: "Two prerequisites, if they are rusty",
      body: "The next block leans on two objects from linear algebra. If either is hazy, the whole of PCA will look like magic, so here they are in one place.\n\n**The covariance matrix $\\Sigma$.** For a random vector $\\mathbf{x}=(X_1,\\ldots,X_p)^T$, $\\Sigma$ is the $p\\times p$ matrix whose $(i,j)$ entry is $\\operatorname{Cov}(X_i,X_j)$. So the **diagonal holds the variances** and the off-diagonal holds every pairwise covariance. It is **symmetric**, because $\\operatorname{Cov}(X_i,X_j)=\\operatorname{Cov}(X_j,X_i)$, and it is **positive semi-definite**, because $\\mathbf{u}^T\\Sigma\\mathbf{u}$ is a variance and variances cannot be negative. Those two facts are exactly what the eigen-decomposition needs.\n\n**Eigenvectors and eigenvalues.** $\\mathbf{u}$ is an eigenvector of $\\mathbf{A}$ with eigenvalue $\\lambda$ if\n\n$$\\mathbf{A}\\mathbf{u}=\\lambda\\mathbf{u}.$$\n\nIn words: $\\mathbf{A}$ usually both rotates and stretches a vector, but it leaves an eigenvector's **direction alone** and merely scales it, by $\\lambda$. Eigenvectors are the special directions a matrix does not turn.",
      after: "For a **symmetric** matrix two extra things are true, and both get used:\n\n- the eigenvectors can be chosen **orthogonal** to one another — which is where \"sample correlation of zero\" comes from two blocks below;\n- all the eigenvalues are **real**, so \"largest eigenvalue\" means something.\n\nOne more connection worth having. $\\mathbf{u}^T\\Sigma\\mathbf{u}$ is the **variance of the data projected onto direction $\\mathbf{u}$**. So when the next block maximises $\\mathbf{u}^T\\mathbf{A}\\mathbf{u}$, it is not an abstract algebra problem — it is literally asking which direction the data is most spread out along." },

    { kind: "math", title: "The math",
      body: "If $\\mathbf{A}$ is a symmetric, positive definite matrix, then the choice of $\\mathbf{u}$ that maximizes $\\mathbf{u}^T\\mathbf{A}\\mathbf{u}$ subject to $\\mathbf{u}^T\\mathbf{u}=1$ is the **first eigenvector of $\\mathbf{A}$**.\n\nRecall that for a random vector $\\mathbf{x}$ with $V(\\mathbf{x})=\\Sigma$,",
      tex: ["V(\\mathbf{u}^T\\mathbf{x})=\\mathbf{u}^T\\Sigma\\,\\mathbf{u}"],
      after: "We approximate $\\Sigma$ using the **sample covariance matrix** $\\hat\\Sigma$. The **leading eigenvector of $\\hat\\Sigma$ is the first principal component**, and the additional principal components $\\mathbf{u}_2,\\mathbf{u}_3,\\ldots,\\mathbf{u}_p$ are found as successive eigenvectors of $\\hat\\Sigma$." },

    { kind: "idea", title: "What the new coordinate system looks like",
      body: "A new coordinate system is being constructed in which the $p$-dimensional data are represented. Its **centre is the sample mean** of the data; its **axes are the principal components** $\\mathbf{u}_1,\\ldots,\\mathbf{u}_p$.",
      list: [
        "When expressed in this new coordinate system, each of the dimensions has **sample correlation of zero**.",
        "The amount of variance explained by each principal component is **less than** each of the previous principal components.",
        "In many situations we choose a cutoff $q\\ll p$ and retain only the first $q$ axes, because those first $q$ components capture most of the variability.",
        "In typical applications $p$ will be very large, and a low-dimensional representation will be of great value.",
      ] },

    { kind: "math", title: "\"Variance explained\", mathematically",
      body: "This is his own worked derivation. With the columns of $\\mathbf{X}$ mean-corrected,\n\n$$\\hat\\Sigma=\\tfrac{1}{n-1}\\mathbf{X}^T\\mathbf{X},\\qquad \\text{total variance}=\\sum_{i=1}^p\\hat V(X_i)=\\operatorname{tr}(\\hat\\Sigma).$$\n\nUsing facts from matrix algebra, the trace is the sum of the eigenvalues:",
      tex: ["\\operatorname{tr}(\\hat\\Sigma)=\\sum_{i=1}^p\\lambda_i,\\qquad \\lambda_1\\ge\\lambda_2\\ge\\cdots\\ge\\lambda_p"],
      after: "Writing $\\mathbf{v}_j=\\mathbf{X}\\mathbf{u}_j$ for the $n\\times 1$ vector of projections onto the $j$th principal component, the projections sum to zero, and the sample variance of $v_{j1},\\ldots,v_{jn}$ works out to\n\n$$\\tfrac{1}{n-1}\\mathbf{v}_j^T\\mathbf{v}_j=\\mathbf{u}_j^T\\hat\\Sigma\\,\\mathbf{u}_j=\\lambda_j.$$\n\nSo the **sample variance of the $j$th set of projections is the $j$th eigenvalue**, and" },

    { kind: "math", title: "Proportion of variance explained",
      body: "",
      tex: ["\\text{proportion explained by the }j\\text{th component}=\\frac{\\lambda_j}{\\sum_{k=1}^p\\lambda_k}"],
      after: "This is the number `explained_variance_ratio_` reports in scikit-learn, and the quantity plotted in a **scree plot**." },

    { kind: "trap", title: "PCA on yield curves — run it on the CHANGES",
      body: "Yield curves typically share a common shape, and it does not seem that eleven numbers are needed to describe changes in the yield curve from day to day. This is an ideal situation for dimension reduction.\n\n**PCA is typically run on the day-to-day changes of the yield curves, not on the yield curves themselves.**",
      code: `YCdelta = YCdata.diff()[1:]

from sklearn.decomposition import PCA
pcaout = PCA(n_components=10)
pcaout.fit(YCdelta)`,
      after: "**The trap:** answering that PCA is applied to the curves. It is applied to `YCdata.diff()`. The `[1:]` drops the first row, which is `NaN` after differencing. The notes also flag that **you have to specify the number of components**, and at this point the choice should be relatively large — you decide where to truncate *after* seeing the scree plot, not before." },

    { kind: "plain", title: "The scree plot and the numbers from it",
      body: "For the 2017 yield curves, `np.round(pcaout.explained_variance_ratio_, 4)` gives\n\n```\n[0.6787, 0.1635, 0.0545, 0.0416, 0.0208,\n 0.0164, 0.011 , 0.0047, 0.0036, 0.0028]\n```\n\nThe plot of these against component number is commonly referred to as the **scree plot**. It falls off a cliff between components 1 and 2 and is nearly flat from component 4 onwards — the classic shape you are looking for.",
      after: "The arithmetic worth carrying into the exam: **component 1 alone is about 68%**; **the first two are about 84%**; **the first three are over 95%**. His own margin note says exactly that — *focus on the first three loadings / factors, since these explain over 95% of the variability*." },

    { kind: "plain", title: "Loadings, and the three names",
      body: "The actual component vectors are sometimes called the **loadings**, and in scikit-learn they live in `pcaout.components_`. The first one, plotted against maturity, is\n\n```\n[-0.021, 0.048, 0.096, 0.12, 0.252, 0.327,\n  0.4, 0.429, 0.414, 0.389, 0.37]\n```\n\nessentially flat and positive from about 5 years out — a weight of roughly 0.4 on every long maturity.",
      after: "The loadings give a **representation** of the yield curves. In fact this is related to a common way to characterise how the yield curve has changed. **The first three components are commonly given the names \"parallel shift,\" \"twist,\" and \"butterfly.\"**\n\nHis margin note puts it as a formula: a change in the yield curve is well approximated as $\\Delta YC = w_1(\\text{shape }1)+w_2(\\text{shape }2)+w_3(\\text{shape }3)$, and **the weights change from yield curve to yield curve**." },

    { kind: "trap", title: "When PCA is a good idea — and when it is not",
      body: "His margin note after the loadings: *this makes more clear when PCA is a good idea.* **The observations should be well-modelled as a linear combination of a few \"basis vectors.\"**\n\nHis counterexample is a set of curves which are each a single narrow spike, with the spike in a **different position** in each observation. That data really is one-dimensional — one number, the position of the spike, describes each curve — but **PCA will not pick up that one-dimensional structure**, because the curves are not a linear combination of a few fixed shapes.",
      after: "**This is the drawback stated at the top of the Part made concrete:** PCA finds *linear* structure. A low-dimensional structure that is not linear is invisible to it." },

    { kind: "code", title: "Projecting a new curve",
      body: "The `transform()` function will project a new vector into this new representation. The notes warn that **Python is a little picky on the format** — the new observation has to be reshaped into a one-row DataFrame with the same columns:",
      code: `newycdelta = np.array([0., -0.01, 0., -0.02, -0.01, -0.02,
                       -0.03, -0.04, -0.05, -0.06, -0.06])
newycdelta = pd.DataFrame(newycdelta.reshape(1,-1), columns=YCdata.columns)
pcaout.transform(newycdelta)`,
      after: "The output is the vector of weights $w_1,w_2,w_3,\\ldots$ on the components — in the notes, $-0.105$, $0.0066$, $0.0332$ and then a tail of much smaller numbers. **The first three are the ones circled**, because they are the ones that matter." },

    { kind: "trap", title: "Scaling the variables",
      body: "In cases where the variables going into PCA are **on different scales**, it is crucial that they be **scaled** prior to the analysis — each typically scaled to have sample variance one. (The variables are **always** shifted to each have sample mean zero.)\n\nIf the variables are **in the same units** — as in the yield curve example — it is typically recommended **not** to scale them first, especially if it is suspected that the **relative variance of the different variables encodes important information**.",
      after: "**Two consequences the exam can ask for directly:**\n\n- Scaling is **equivalent to finding the eigenvectors of the correlation matrix** instead of the covariance matrix.\n- scikit-learn's `PCA()` does **not** scale for you. If you want the variables scaled, **you should do that in advance of passing them on to `PCA()`**." },

    { kind: "key", title: "The ten facts to carry into the exam",
      body: "The lines most likely to be asked for directly.",
      list: [
        "Nelson-Siegel builds a yield curve as a **linear combination of three factors**: **level** ($\\beta_0$), **slope** ($\\beta_1$) and **curvature** ($\\beta_2$).",
        "**Level** is the baseline yield across all maturities; **slope** quantifies the difference between short- and long-term rates; **curvature** models shifts in the **medium-term** rates.",
        "Two ways to read what the model does: **smoothing** (separate signal from scatter) and **compression** (store three numbers instead of about ten).",
        "PCA finds **linear** structure. That is both its strength and its main drawback.",
        "The first principal component is the **leading eigenvector of the sample covariance matrix** $\\hat\\Sigma$; later components are successive eigenvectors.",
        "In the new coordinate system the dimensions have **sample correlation zero**, and each component explains **less** variance than the one before.",
        "Total variance is $\\operatorname{tr}(\\hat\\Sigma)=\\sum_i\\lambda_i$; the proportion explained by component $j$ is $\\lambda_j/\\sum_k\\lambda_k$.",
        "PCA on yield curves is run on the **day-to-day changes**, not on the yield curves themselves.",
        "In the 2017 data the first component explains **about 68%**, the first two about **84%**, and the first three **over 95%**.",
        "The first three components are commonly named **parallel shift**, **twist** and **butterfly**. If the variables are **in the same units**, it is typically recommended **not** to scale them first.",
      ] },
  ],
},

/* ==================================================================== f21 */
{
  id: "f21",
  part: "Part 14",
  title: "Interest Rate Models",
  minutes: 15,
  summary: "Continuous-time models for the short rate: transition densities, the Markov property, the likelihood they generate, and the Vasicek and Cox-Ingersoll-Ross models.",
  blocks: [
    { kind: "plain", title: "What this Part is doing",
      body: "This Part discusses the use of **continuous time models** for interest rates, in particular for the **short rate**. Recall that the short rate was defined as the rate at which money could be borrowed at the present time, for a very short period of time. For this reason it is sometimes referred to as the **instantaneous rate**.\n\nThe discussion also enables a more general conversation about how such models can be characterised in continuous time — which is the part that generalises well beyond interest rates.",
      after: "The reference throughout is **Fergusson and Platen (2015, *Annals of Financial Economics*)**." },

    { kind: "math", title: "Transition densities and the Markov property",
      body: "One approach is to describe the **transition density** of the process. This density can be written as $p_X(s,x_s,t,x_t)$, where $s<t$, and is interpreted as follows: **if at time $s$ the value of the process is $x_s$, then the density at time $t$ is given by $p_X(s,x_s,t,x_t)$.**\n\nThe existence of a transition density implies a version of the **Markov property**:",
      tex: ["\\text{conditional on }X_s,\\ \\text{the distribution of }X_t\\text{ does not depend on the path before }s"],
      after: "Stated in the notes' own words: *once you condition on the value of the process at time $s$, the distribution of $X_t$ is independent of where the process was prior to time $s$.*" },

    { kind: "idea", title: "Brownian motion, as the worked example",
      body: "*Suppose that $\\{Z_t\\}$ is a standard Brownian motion. Argue that this process has the Markov property, and write out its transition density.* His answer:\n\nStandard BM has **independent increments**: $Z(t_4)-Z(t_3)$ is independent of $Z(t_2)-Z(t_1)$ whenever $t_1\\le t_2\\le t_3\\le t_4$. This is a manifestation of the Markov property — once I condition on the value at time $t_2$, the behaviour in the future is independent of the past before $t_2$.\n\nAlso recall $Z(t)\\sim N(0,t)$.",
      after: "If at time $s$ the value is $z_s$, this is like **\"restarting\" the Brownian motion at time $s$**, but instead of the initial value being 0 it is $z_s$. So for $t>s$, $Z(t)$ will be $N(z_s,\\,t-s)$.\n\nHence $p_Z(s,z_s,t,z_t)$ is a **normal density with mean $z_s$ and variance $t-s$**." },

    { kind: "math", title: "From transition density to likelihood",
      body: "Different interest rate models can be characterised by their **differing transition densities**. These will often depend on unknown parameters — hence the transition density can be the **basis for writing out the likelihood function**.\n\nOf course, we don't observe any process continuously. Instead we have a sequence of observations in **discrete time**, and those observations are the data used to estimate the parameters.\n\nHis derivation, condensing the chain rule with the Markov property:",
      tex: ["f(x_0,\\ldots,x_n)=f(x_n\\mid x_{n-1})f(x_{n-1}\\mid x_{n-2})\\cdots f(x_1\\mid x_0)f(x_0)"],
      after: "and each conditional density **is** a transition density, giving the log-likelihood",
      },

    { kind: "math", title: "The log-likelihood",
      body: "",
      tex: ["\\ell(\\theta)=\\sum_{i=0}^{n-1}\\log p\\big(t_i,x_i,t_{i+1},x_{i+1}\\big)+\\log f(x_0)"],
      after: "The circled term in his margin is $\\log f(x_0)$ — the density of the **first** observation, which has no predecessor to condition on. That term is the one students forget." },

    { kind: "plain", title: "How to read a stochastic differential equation",
      body: "Everything from here on is written as an SDE, so it is worth spending a minute on what that notation means before meeting one.\n\nAn ordinary differential equation says how a quantity changes over the next instant:\n\n$$dx_t = a(x_t)\\,dt \\quad\\Longleftrightarrow\\quad \\text{``over a tiny time } dt, \\ x \\text{ moves by } a(x_t)\\,dt\\text{.''}$$\n\nA **stochastic** differential equation adds a random term:\n\n$$dx_t = \\underbrace{a(x_t)\\,dt}_{\\textbf{drift}} + \\underbrace{b(x_t)\\,dZ_t}_{\\textbf{diffusion}}$$",
      after: "Two pieces, two jobs, and the exam vocabulary is exactly these two words.\n\n- The **drift** is the *systematic* part: where the process is being pushed, on average, over the next instant. It is deterministic given where you are now.\n- The **diffusion** is the *random* part. $dZ_t$ is an increment of standard Brownian motion — think of it as a fresh random draw with mean 0 and variance $dt$ — and $b(x_t)$ scales how big that random kick is.\n\nThe single most useful habit: when you meet a new SDE, **read the drift and the diffusion separately and ask what each one does**. Almost every question about these models is really a question about one or the other. In Vasicek the drift does the mean reversion and the diffusion is a constant; in CIR the drift is unchanged and only the diffusion is modified. That is the whole difference between them." },

    { kind: "math", title: "The Vasicek model",
      body: "The **Vasicek model** for interest rates is characterised by the following **stochastic differential equation**:",
      tex: ["dr_t=\\kappa(\\bar r-r_t)\\,dt+\\sigma\\,dZ_t"],
      after: "where\n\n1. $\\kappa$ is the **speed of mean reversion**;\n2. $\\bar r$ is the **long-term mean** for interest rates;\n3. $\\sigma$ is the **volatility** for interest rate changes;\n4. $Z_t$ is a **standard Brownian motion**.\n\nThe $\\sigma\\,dZ_t$ term is the one he circles: it is the part that makes this a *stochastic* differential equation rather than an ordinary one." },

    { kind: "idea", title: "How the model describes changes in the rate",
      body: "*Explain how this model describes changes in the rate $r_t$ in continuous time.* His three-line answer:",
      list: [
        "When $r_t>\\bar r$, if $\\kappa>0$ then the rate will, **on average, decrease** in the next time step.",
        "When $r_t<\\bar r$, then the rate will, **on average, increase** in the next step.",
        "**Could lead to negative rates.**",
      ],
      after: "That is the whole mechanism of **mean reversion**: the drift term $\\kappa(\\bar r-r_t)$ changes sign depending on which side of the long-run mean you are on, and $\\kappa$ controls how hard it pulls. The background reading adds the economic reason this is the right shape: unlike stock prices, interest rates are not expected to rise indefinitely — at very high levels they hamper economic activity, prompting a decrease — nor to fall indefinitely. **They move mainly in a range, showing a tendency to revert to a long run value.**" },

    { kind: "trap", title: "The disadvantage, and what Vasicek is",
      body: "**The main disadvantage is that, under Vasicek's model, it is theoretically possible for the interest rate to become negative.** In the academic literature this has been interpreted as an undesirable feature — though markets have in fact generated slightly negative rates in recent years, for example in Switzerland and in Europe.\n\nTwo further facts from the supplementary reading, both fair game:\n\n- The Vasicek short rate is an **Ornstein-Uhlenbeck process**.\n- As with the Ho-Lee and Hull-White models, its **transition density is normal**.",
      after: "**The trap:** confusing *Vasicek can go negative* with *Vasicek is wrong*. It is a Gaussian short-rate model; negative rates are the price of that tractability, and CIR is the model introduced specifically to remove the possibility." },

    { kind: "code", title: "Fitting Vasicek — closed-form MLEs",
      body: "The transition density is Equation 2.4 in Fergusson and Platen; the resulting likelihood is Equation 3.3; **Theorem 1 derives closed form expressions for the MLEs of the parameters**. That theorem is what the following function implements — note that it is **not** a numerical optimiser, it is algebra:",
      code: `def VasicekMLE(r, dt):
    S0  = np.mean(r[:-1]);   S1  = np.mean(r[1:])
    S00 = np.mean(r[:-1]**2); S01 = np.mean(r[:-1]*r[1:])

    rbar  = (S1*S00-S0*S01)/(S0*S1-(S0**2)-S01+S00)
    kappa = np.log((S0-rbar)/(S1-rbar))/dt
    beta  = (1-np.exp(-kappa*dt))/kappa
    ...
    return rbar, kappa, sigma2`,
      after: "Applied to the 10-year US treasury note rate as calculated by the CBOE — obtained from `yfinance` with the symbol **`^TNX`**, 2012 to 2025, with **`dt = 1/252`** because the data is daily and there are about 252 trading days in a year:\n\n```\nMLE for rbar:   3.4985\nMLE for kappa:  0.1864\nMLE for sigma2: 0.6816\n```\n\nSo the fitted long-run level is about **3.5%**, and the mean reversion is slow." },

    { kind: "math", title: "The Cox-Ingersoll-Ross model",
      body: "The **Cox-Ingersoll-Ross (CIR) model** is an enhancement of the Vasicek model which takes the following form, where the quantities have the **same definitions as above**:",
      tex: ["dr_t=\\kappa(\\bar r-r_t)\\,dt+\\sigma\\sqrt{r_t}\\,dZ_t"],
      after: "Rates generated by this model are **nonnegative**, and further will be **positive provided that $\\kappa\\bar r>\\sigma^2/2$**. **This is a primary advantage to this model.**" },

    { kind: "idea", title: "What the square root term actually does",
      body: "*What is the practical implication of including the $\\sqrt{r_t}$ term in the model?* His answer, in full:\n\n**When rates get close to 0, the increments will also decrease to 0. This is what leads to nonnegative rates.**",
      after: "That is the entire mechanism, and it is a one-sentence exam answer. Note that only the **diffusion** term changed — the drift $\\kappa(\\bar r-r_t)\\,dt$ is identical to Vasicek's, so **CIR mean-reverts in exactly the same way**. The transition density, however, is no longer normal: it is **non-central chi-square** (Equation 2.9 in Fergusson and Platen), which is why there is no tidy closed-form MLE this time.\n\nThe notes point at `github.com/jkirkby3/pymle` for a Python package capable of fitting this and other similar models based on a transition density." },

    { kind: "key", title: "The ten facts to carry into the exam",
      body: "The lines most likely to be asked for directly.",
      list: [
        "The **short rate** is also called the **instantaneous rate**.",
        "A model can be characterised by its **transition density** $p_X(s,x_s,t,x_t)$, $s<t$: if the value at time $s$ is $x_s$, this is the density at time $t$.",
        "The existence of a transition density implies a version of the **Markov property**: once you condition on the value at time $s$, the distribution of $X_t$ is **independent of where the process was before $s$**.",
        "For standard Brownian motion the transition density is **normal with mean $z_s$ and variance $t-s$**.",
        "Because of the Markov property the likelihood **factors into a product of transition densities**, times the density of the first observation.",
        "**Vasicek:** $dr_t=\\kappa(\\bar r-r_t)\\,dt+\\sigma\\,dZ_t$ — $\\kappa$ is the **speed of mean reversion**, $\\bar r$ the **long-term mean**, $\\sigma$ the **volatility**, $Z_t$ standard Brownian motion.",
        "Vasicek's main **disadvantage** is that it **can produce negative interest rates**. Its transition density is **normal**, and it is an **Ornstein-Uhlenbeck** process.",
        "**CIR:** $dr_t=\\kappa(\\bar r-r_t)\\,dt+\\sigma\\sqrt{r_t}\\,dZ_t$ — the $\\sqrt{r_t}$ term shrinks the increments to zero as the rate approaches zero, which is what keeps rates **nonnegative**.",
        "CIR rates are strictly **positive provided $\\kappa\\bar r>\\sigma^2/2$**. Its transition density is **non-central chi-square**.",
        "On 10-year treasury note data (`^TNX`, 2012-2025, $dt=1/252$) the Vasicek MLEs were $\\bar r=3.4985$, $\\kappa=0.1864$, $\\sigma^2=0.6816$.",
      ] },
  ],
},

/* ==================================================================== f22 */
{
  id: "f22",
  part: "Part 15",
  title: "CAPM",
  minutes: 17,
  summary: "Excess returns, the efficient frontier, the tangency portfolio and the Sharpe ratio, the capital market line, the security market line, and beta as a regression slope.",
  blocks: [
    { kind: "plain", title: "What CAPM is, and what it is not",
      body: "The **Capital Asset Pricing Model (CAPM)** is an important starting point for understanding **portfolio theory** and **factor models**. These ideas are \"classic\" (old), but they are the foundations of more sophisticated approaches, and are important to understand.\n\n**We will see that CAPM is another example of a mean model used in finance.** The model establishes a **theoretical relationship between excess returns on an equity and excess returns on the market**, but **does not specify how the actual observations will scatter around this relationship**.",
      after: "That sentence is doing a lot of work and is very likely to be examined. \"Mean model\" has a precise meaning in this course: it pins down $E(Y\\mid X)$ and says nothing about the error distribution. Nelson-Siegel in Part 12 was the same, and both are fitted by **least squares** for exactly that reason." },

    { kind: "math", title: "Excess returns",
      body: "The **risk-free rate of return** is the rate of return an investor could expect to receive with **zero risk of loss**. This is often quantified using something such as the **13-week treasury bill rate** (`^IRX` in `yfinance`). The notes plot it from 2000 to 2025, where it swings between roughly 0% and 6%.\n\nThe **excess return** is the amount of return **above the risk-free rate** that is realized for a particular investment:",
      tex: ["\\text{Excess Return}=\\text{Actual Return}-\\text{Risk-Free Rate of Return}"],
      after: "Recall that **typically these quantities are stated in annual terms**. That matters in the code later, where a monthly analysis divides the quoted annual percentage by **1200** — 100 to turn a percentage into a fraction, and 12 to turn an annual rate into a monthly one." },

    { kind: "plain", title: "Basic portfolio theory",
      body: "Based on Chapters 16 and 17 in Ruppert and Matteson (R&M).\n\nA basic tenet of portfolio construction is that an investor has to tradeoff between **(1) maximizing expected return** and **(2) minimizing the variance of the return**. There is typically **not a unique solution** to this problem: an investor has to decide **how much risk (variance) they are willing to tolerate**, and then work to **maximize expected return subject to that constraint**.",
      after: "Everything that follows — the frontier, the tangency portfolio, the Sharpe ratio — is machinery for making that tradeoff precise." },

    { kind: "plain", title: "The vocabulary, before the algebra",
      body: "Four terms get used constantly from here on. None is difficult, but mixing them up makes the derivations unreadable.\n\n- A **portfolio** is a collection of assets. A **weight** $w_j$ is the fraction of your money in asset $j$, so the weights **sum to one**. A weight can be negative — that is short selling — though the exercises here keep $0\\le w\\le 1$.\n- The portfolio's **return** is the weighted sum of the individual returns, $R=\\sum_j w_jR_j$. The weights are numbers you choose; the returns are random variables.\n- **Expected return** $E(R)$ measures reward. **Variance** $V(R)$, or its square root the standard deviation, measures risk. Throughout this Part, \"risk\" means exactly \"standard deviation of return\" — nothing more interpretive than that.\n- The **risk-free asset** returns a known constant $r_0$. Being a constant, it has **zero variance and zero covariance with everything**.",
      after: "Two formulas do all the work, and the reason they behave differently is worth noticing now:\n\n$$E\\Big(\\sum_j w_jR_j\\Big)=\\sum_j w_j E(R_j) \\qquad\\text{always — expectation is linear}$$\n\n$$V\\Big(\\sum_j w_jR_j\\Big)=\\sum_j\\sum_k w_jw_k\\operatorname{Cov}(R_j,R_k) \\qquad\\text{— the weights appear \\emph{squared}, and covariances enter}$$\n\n**That asymmetry is the whole of portfolio theory.** Expected return combines in a straight line, so there is nothing clever to do with it. Variance does not, and the cross terms mean a mixture can be **less risky than either asset alone** when the covariance is low. Diversification lives entirely in that second expression." },

    { kind: "math", title: "Mixing one risky portfolio with the risk-free asset",
      body: "*A portfolio's return has mean 0.15 and SD 0.25. The risk-free rate is 0.06. Put weight $w$ on the portfolio and $1-w$ on the risk-free asset. What is the mean and variance as a function of $w$?* His working:",
      tex: ["R=wR_P+(1-w)r_0", "E(R)=w(0.15)+(1-w)(0.06)=0.06+0.09w", "V(R)=w^2(0.25)^2\\quad\\Rightarrow\\quad SD(R)=w/4"],
      after: "The risk-free asset has **zero variance and zero covariance with anything**, so both of the other terms in the variance expansion vanish — that is the only subtlety here.\n\nPlot $E(R)$ against $SD(R)$ as $w$ runs from 0 to 1 and you get a **straight line** from $(0,\\,0.06)$ to $(0.25,\\,0.15)$. His annotation of its slope: $\\dfrac{E(R_P)-r_0}{SD(R_P)}$ — **the Sharpe ratio**." },

    { kind: "math", title: "Mixing risky assets",
      body: "*Two assets with means $\\mu_1,\\mu_2$, standard deviations $\\sigma_1,\\sigma_2$, correlation $\\rho_{12}$; weight $w$ on asset 1.*",
      tex: ["E(R)=w\\mu_1+(1-w)\\mu_2", "V(R)=w^2\\sigma_1^2+(1-w)^2\\sigma_2^2+2w(1-w)\\sigma_1\\sigma_2\\rho_{12}"],
      after: "In general, for $q$ risky assets, collect the returns into $\\mathbf{R}$ and the weights into $\\mathbf{w}$, and write $\\boldsymbol\\mu=E(\\mathbf{R})$ and $\\Sigma=V(\\mathbf{R})$, the $q\\times q$ matrix whose $(i,j)$ entry is $\\operatorname{Cov}(R_i,R_j)$. Then\n\n$$E(\\mathbf{w}^T\\mathbf{R})=\\mathbf{w}^T\\boldsymbol\\mu,\\qquad V(\\mathbf{w}^T\\mathbf{R})=\\mathbf{w}^T\\Sigma\\,\\mathbf{w}.$$\n\n**Example 16.2 in R&M**, which the notes reproduce: $\\mu_1=0.14$, $\\mu_2=0.08$, $\\sigma_1=0.2$, $\\sigma_2=0.15$, $\\rho_{12}=0$, giving $E(R_P)=0.08+0.06w$." },

    { kind: "idea", title: "Reading Figure 16.1 — frontier, MV, F and T",
      body: "The curve in that figure shows the space of possible (expected value, standard deviation) pairs as $w$ is varied. The labelled points:",
      list: [
        "**R1** and **R2** put all of the weight on one of the two assets.",
        "**MV** is the **minimum variance portfolio**. If it is chosen, the investor will have to accept **lower expected returns** than some other available options.",
        "Only the **red** portion of the curve is admissible, since we would not choose a portfolio with **smaller expected value and larger SD**. This red portion is the **efficient frontier**.",
        "**F** puts all of its weight on a risk-free asset with rate of return 0.06.",
        "Draw a line from **F** tangent to the efficient frontier; the point of intersection is the **tangency portfolio**, labelled **T**.",
      ],
      after: "*Suppose a new portfolio is to be constructed as a mixture of a risk-free asset and a portfolio of risky assets. Which portfolio should be chosen?* His answer: **choose a portfolio which lies on the line between F and T.** He adds, pointing at the hypothetical portfolio P which sits on the frontier below T: *I would not want to mix with P because it has smaller EV for the same risk (SD) as compared with T.*" },

    { kind: "math", title: "The Sharpe ratio and the capital market line",
      body: "The line which joins F and T has slope",
      tex: ["\\frac{E(R_P)-r_0}{SD(R_P)}"],
      after: "where $r_0$ is the risk-free rate. This is the **Sharpe ratio** of the portfolio. It is an oft-cited, very natural measure of performance — you often hear people refer to the \"Sharpe\" of their portfolio. It gets **directly at the tradeoff between excess returns and the risk**, as quantified by the standard deviation.\n\n**The tangency portfolio maximizes the Sharpe ratio over all portfolios on the efficient frontier of risky assets.**\n\nThe line that joins F and T is called the **capital market line (CML)**. Portfolios which fall on this line are called **efficient portfolios**." },

    { kind: "trap", title: "Every efficient portfolio has the same Sharpe ratio",
      body: "The **market portfolio** — i.e. the tangency portfolio for a collection of risky assets — is labelled **M** in Figure 17.1. Note that **for any efficient portfolio, the Sharpe ratio is the same**, since the increase in risk relative to the increase in reward is constant along this line, and equal to the Sharpe ratio.",
      after: "**The trap:** treating a higher Sharpe ratio as something you achieve by moving further up the CML. You do not. Moving along the CML changes how much risk and reward you take on, in a fixed ratio. The Sharpe ratio is the **slope**, and the slope is constant." },

    { kind: "math", title: "The security market line",
      body: "Let $R_M$ denote the return of the market / tangency portfolio. Figure 17.2 in R&M depicts a line with slope $E(R_M)-r_0$, called the **security market line (SML)**. CAPM predicts that **all individual stocks** will fall somewhere on this line, such that the excess return for stock $j$ can be expressed as",
      tex: ["E(R_j)-r_0=\\left(\\frac{\\operatorname{Cov}(R_M,R_j)}{V(R_M)}\\right)\\times\\big(E(R_M)-r_0\\big)"],
      after: "where the bracketed quantity is denoted\n\n$$\\beta_j=\\frac{\\operatorname{Cov}(R_M,R_j)}{V(R_M)}.$$\n\nOn the SML plot, the horizontal axis is $\\beta$ and the vertical axis is the **risk premium**. The market portfolio sits at $\\beta=1$; stocks to the left of it are labelled **non-aggressive** and those to the right **aggressive**." },

    { kind: "idea", title: "Interpreting beta — his own derivation",
      body: "*What is a practical interpretation of the $\\beta$ for a stock under CAPM?* He starts from total risk and decomposes it:\n\n$$V(R_M)=\\operatorname{Cov}(R_M,R_M)=\\operatorname{Cov}\\Big(\\sum_j w_jR_j,\\ R_M\\Big)=\\sum_j w_j\\operatorname{Cov}(R_j,R_M)$$\n\nwhere each term is **the contribution from stock $j$**. Divide through by $V(R_M)$:\n\n$$1=\\sum_j w_j\\beta_j.$$",
      list: [
        "**On average, the stocks in the portfolio have $\\beta$ of 1.**",
        "If $\\beta_j=1$, fluctuations in the stock are **consistent with the overall market**.",
        "If $\\beta_j>1$, fluctuations are **larger than the market**, so you are taking on more risk — **\"aggressive\"**.",
        "If $\\beta_j<1$, fluctuations are **smaller than the market**.",
      ] },

    { kind: "idea", title: "Beta is a regression slope",
      body: "*How does the definition of $\\beta$ relate to the slope in simple linear regression?*\n\nRecall the slope of the least squares regression line is $\\hat\\beta_1=\\widehat{\\operatorname{Cov}}(X,Y)/\\hat V(X)$, with $\\hat V(X)$ the **sample variance**. And CAPM says\n\n$$\\underbrace{E(R_j)-r_0}_{Y}=\\beta_j\\big(\\underbrace{E(R_M)-r_0}_{X}\\big).$$",
      after: "So, in his words: **I could obtain data on $R_j-r_0$ and on $R_M-r_0$, then run a regression to estimate $\\beta_j$.** The regression of the stock's excess return on the market's excess return has slope $\\beta_j$ — the sample version of $\\operatorname{Cov}(R_M,R_j)/V(R_M)$ is precisely the least squares slope.\n\nThat is also why CAPM is a *mean model*: it pins down the line, and the scatter about the line is left unmodelled." },

    { kind: "code", title: "Estimating beta in practice",
      body: "So, in practice, the betas of individual stocks can be estimated using linear regression. **A standard approach is to use five years of monthly data** to obtain this estimate. Market data usually comes from the **S&P 500** index (`^GSPC`).\n\nThe risk-free rate data has to be **aggregated to monthly**, which is done by **averaging all the observations within each calendar month**:",
      code: `IRXdat.index = IRXdat.index.strftime('%Y %m')
IRXdatByMonth = IRXdat.groupby(level=0).mean()

stockExReturns  = (stockreturns  - IRXdatByMonth['Close']/1200).dropna()
marketExReturns = (marketreturns - IRXdatByMonth['Close']/1200).dropna()

covmat = np.cov(marketExReturns, stockExReturns)
beta   = covmat[1,0]/covmat[0,0]
alpha  = np.mean(stockExReturns) - beta*np.mean(marketExReturns)`,
      after: "His annotations on that block: `covmat[1,0]` is $\\widehat{\\operatorname{Cov}}(X,Y)$ and `covmat[0,0]` is $\\hat V(X)$, with **$X$ the market excess returns and $Y$ the stock excess returns**; and the `alpha` line is just $\\bar Y-\\hat\\beta\\bar X$, the usual least squares intercept.\n\nFor AAPL over November 2021 to November 2026: **beta 1.124, alpha 0.004**." },

    { kind: "plain", title: "Sanity-checking against the real world",
      body: "*Compare this result to what is reported by Yahoo Finance.* His note: **the value reported on Dec. 3, 2026 is 1.09, very close to our value of 1.11.**\n\nHe also gives two reference points worth remembering, because they anchor the scale:",
      list: [
        "An example of a stock with **large $\\beta$** is **NVDA $\\approx 2.5$**.",
        "An example of a stock with **small $\\beta$** is **KO $\\approx 0.27$**.",
      ],
      after: "A soft drinks company moves far less than the market; a chip maker moves far more. That is the intuition $\\beta$ is measuring, and it is the kind of thing a question can check with a single plausible-looking number." },

    { kind: "key", title: "The ten facts to carry into the exam",
      body: "The lines most likely to be asked for directly.",
      list: [
        "**CAPM is another example of a mean model.** It gives a theoretical relationship between excess returns, but **does not specify how the actual observations scatter around that relationship**.",
        "**Excess Return = Actual Return − Risk-Free Rate of Return**, with the risk-free rate often quantified by the **13-week treasury bill** rate.",
        "Portfolio construction is a tradeoff between **maximizing expected return** and **minimizing the variance** of the return. There is typically **no unique solution**.",
        "For weights $\\mathbf{w}$ on $q$ risky assets: $E(\\mathbf{w}^T\\mathbf{R})=\\mathbf{w}^T\\boldsymbol\\mu$ and $V(\\mathbf{w}^T\\mathbf{R})=\\mathbf{w}^T\\Sigma\\mathbf{w}$.",
        "The **efficient frontier** is the admissible part of the curve — you would never take a portfolio with smaller expected value **and** larger SD. **MV** is the minimum variance portfolio.",
        "**Sharpe ratio** $=\\dfrac{E(R_P)-r_0}{SD(R_P)}$. The **tangency portfolio maximizes the Sharpe ratio** over all portfolios on the efficient frontier of risky assets.",
        "The line joining the risk-free portfolio $F$ to the tangency portfolio $T$ is the **capital market line (CML)**; portfolios on it are **efficient portfolios**, and they all share the **same Sharpe ratio**.",
        "The **market portfolio** $M$ is the tangency portfolio for a collection of risky assets. The **security market line (SML)** has slope $E(R_M)-r_0$.",
        "$\\beta_j=\\dfrac{\\operatorname{Cov}(R_M,R_j)}{V(R_M)}$, and $E(R_j)-r_0=\\beta_j\\big(E(R_M)-r_0\\big)$. On average the stocks in the portfolio have $\\beta$ of **1**.",
        "$\\beta>1$ means fluctuations **larger** than the market — **aggressive**; $\\beta<1$ means **smaller**. Betas are estimated by regression, standard practice being **five years of monthly data**.",
      ] },
  ],
},

/* ==================================================================== f23 */
{
  id: "f23",
  part: "Part 16",
  title: "Portfolio Optimization",
  minutes: 15,
  summary: "Markowitz mean/variance optimization, and the real difficulty: estimating mu and Sigma. CAGR, error bars under the lognormal model, James-Stein shrinkage and Ledoit-Wolf.",
  blocks: [
    { kind: "plain", title: "The setup",
      body: "This Part explores further some aspects of the classic **mean/variance portfolio optimization** approach, initially described by **Harry Markowitz in 1952** (*The Journal of Finance*, Volume 7), and extended in many directions since. The notes use the Python package **`PyPortfolioOpt`**.\n\nAs described in the previous Part: there are any number of risky assets, their returns modelled as random variables with $\\boldsymbol\\mu$ the mean vector and $\\Sigma$ the covariance matrix. The vector $\\mathbf{w}$ gives the weight placed on each asset.",
      tex: ["E(\\mathbf{w}^T\\mathbf{R})=\\mathbf{w}^T\\boldsymbol\\mu,\\qquad V(\\mathbf{w}^T\\mathbf{R})=\\mathbf{w}^T\\Sigma\\,\\mathbf{w}"],
      after: "It seems reasonable that we would prefer choices of $\\mathbf{w}$ that **maximize $\\mathbf{w}^T\\boldsymbol\\mu$ while keeping $\\mathbf{w}^T\\Sigma\\mathbf{w}$ small**. As already discussed, however, there is generally a **tradeoff** between these two objectives." },

    { kind: "trap", title: "The real problem: you do not know mu or Sigma",
      body: "**A primary challenge in using this framework is that we do not know $\\boldsymbol\\mu$ or $\\Sigma$**; typically these will be estimated from historical data. Nearly all of this Part is about how badly that goes.\n\n*Explain how there is a bias/variance tradeoff when deciding how large a sample should be used in estimating these unknown parameters.* His answer:",
      list: [
        "If we go back **too far in time**, then because of **market changes** that will lead to significant **bias** in our estimator, even though the **variance is small**.",
        "If we use **too little data**, the **variance will be large**.",
      ],
      after: "This is the classical bias/variance tradeoff in an unusually clean form: **more data is not simply better**, because older data is data about a different market." },

    { kind: "trap", title: "Why the simple mean of returns is wrong",
      body: "The ten companies used in the notes are **AAPL, AMZN, AVGO, WMT, GOOG, JPM, LLY, META, MSFT, TSLA**, over 2020-01-01 to 2024-12-31.\n\nPerhaps the simplest estimate of $\\mu$ is the **sample mean of the daily returns**, scaled to an annual return by multiplying by **252**. For AAPL that gives **0.2995**. Test it: start at the initial price and grow it at that rate for five years,\n\n$$P_0(1+r)^5=267.67$$\n\n**but the actual final value is 250.19.** Significantly off.",
      after: "**The problem is that our simple mean of the daily returns ignores compounding** — if we assume annual compounding at rate $r$, there is an additional $rP_0$ in the portfolio after the first year, and that extra capital itself earns a return thereafter." },

    { kind: "math", title: "CAGR — the fix",
      body: "A better way to look at it is to start with",
      tex: ["P_{\\text{end}}=P_0(1+r)^n"],
      after: "where $n$ equals the length of period the data are observed over, **measured in years**. Solving for $r$:\n\n$$r=\\left(\\frac{P_{\\text{end}}}{P_0}\\right)^{1/n}-1$$\n\nThis expression is referred to as the **compound annual growth rate (CAGR)**. For AAPL it comes out to **0.2821**, against the 0.2995 the naive calculation gave." },

    { kind: "code", title: "CAGR in PyPortfolioOpt",
      body: "**The function `mean_historical_return` from `PyPortfolioOpt` will calculate the CAGR by default. If you set `compounding=False`, then the simple mean is calculated.**",
      code: `import pypfopt
mu = pypfopt.expected_returns.mean_historical_return(stockdat)
print(mu)`,
      after: "Output, which his margin labels *estimate of $\\mu$ based on annual compounding (CAGR)*:\n\n```\nAAPL 0.283132   JPM  0.144552   MSFT 0.226391\nAMZN 0.185159   LLY  0.444148   TSLA 0.711297\nAVGO 0.533304   META 0.232023   WMT  0.198168\nGOOG 0.231969\n```\n\n(The notes add: to make the numbers identical to the hand calculation, replace 5 with 1256/252 in the CAGR — i.e. count the actual **trading days** rather than assuming exactly five calendar years.)" },

    { kind: "math", title: "How uncertain are those numbers? Error bars",
      body: "*Derive error bars for these estimates under the lognormal pricing model.* His working, starting from the CAGR and taking logs:\n\n$$\\log(r+1)=\\tfrac1n\\log(S_e/S_0),\\qquad \\log(S_e/S_0)\\sim N(n\\mu,\\,n\\sigma^2)$$\n\nso dividing by $n$ and using $V(cX)=c^2V(X)$,",
      tex: ["\\tfrac1n\\log(S_e/S_0)\\sim N\\!\\left(\\mu,\\ \\frac{\\sigma^2}{n}\\right)\\ \\Rightarrow\\ r+1\\sim\\text{lognormal}\\!\\left(\\mu,\\ \\frac{\\sigma^2}{n}\\right)", "V(r)=V(r+1)=\\left(e^{\\sigma^2/n}-1\\right)e^{2\\mu+\\sigma^2/n}"],
      after: "Plugging in $\\sigma^2=0.2^2$, $n=5$, $\\mu=0.3$:\n\n$$V(\\hat r)=0.0147,\\qquad SE(\\hat r)=0.121.$$\n\n**His point, written out in full:** *significant amount of uncertainty in my estimate of the rate of return for individual stocks. Makes practical use of these approaches challenging.*\n\nAn estimated annual return of 0.28 with a standard error of 0.12 is barely an estimate at all — and the optimizer treats it as if it were exact." },

    { kind: "plain", title: "How estimators get compared: MSE, bias, and admissibility",
      body: "The next block claims that the sample mean can be **beaten**, which sounds wrong until you know precisely what \"beaten\" means here. Three definitions.\n\n**Mean squared error.** For an estimator $\\hat\\theta$ of $\\theta$,\n\n$$\\text{MSE}(\\hat\\theta)=\\E\\big[(\\hat\\theta-\\theta)^2\\big]=\\underbrace{\\text{bias}^2(\\hat\\theta)}_{\\text{systematically off}}+\\underbrace{\\Var(\\hat\\theta)}_{\\text{jumpy}}.$$\n\nMSE is the natural \"how far wrong, typically\" measure, and it **decomposes into two very different failings**: being systematically off-target, and being wildly variable from sample to sample.\n\n**Unbiased** means $\\E(\\hat\\theta)=\\theta$ — right *on average over repeated samples*. The sample mean is unbiased, and this course has so far treated that as straightforwardly good.\n\n**Inadmissible** means there exists another estimator with MSE **less than or equal everywhere, and strictly less somewhere**. Not better on average over some prior; better whatever the truth is.",
      after: "Now the point that makes shrinkage make sense. **Unbiasedness is not the goal — small MSE is.** Those are different targets, and the decomposition shows why:\n\n$$\\text{a little bias}^2 \\ + \\ \\text{a lot less variance} \\ < \\ \\text{zero bias} \\ + \\ \\text{full variance}$$\n\nIf accepting a small systematic error buys a large drop in variability, total error goes **down**. An unbiased estimator that is extremely noisy can be worse, by this standard, than a slightly biased one that is stable.\n\nYou have already accepted this trade twice in this course without calling it that: choosing a bandwidth in kernel density estimation, and choosing how far back to go for $\\boldsymbol\\mu$ two blocks ago. Shrinkage is the same bargain, made deliberately." },

    { kind: "idea", title: "Shrinkage estimators and James-Stein",
      body: "Researchers have studied other approaches to estimating $\\boldsymbol\\mu$ — see, for example, **Ortiz et al. (2025)** on **shrinkage estimators**.\n\n*What are shrinkage estimators?* His example: $X_1,\\ldots,X_n$ iid $N(\\boldsymbol\\mu,\\Sigma)$, with the $X_i$ **$d$-dimensional**; we want to estimate $\\boldsymbol\\mu$. First thought: use $\\bar X$ — it is the MLE, it is unbiased, and so on. Assess estimators using $\\text{MSE}=E\\big((\\hat\\mu-\\mu)^2\\big)$.\n\n**James-Stein: if $d\\ge 3$, $\\bar X$ is inadmissible** — i.e. there is an estimator with **smaller MSE**. The improved estimator is a **shrinkage estimator**:",
      tex: ["\\hat{\\boldsymbol\\mu}=\\alpha\\bar X+(1-\\alpha)\\mathbf{v}"],
      after: "with **$\\alpha<1$ but close to 1**, and $\\mathbf{v}$ the target, **often set to $\\mathbf{0}$** — though his note says $\\mathbf{v}$ **can be anything**.\n\nThe idea: give up a little bias in exchange for a large reduction in variance. With ten stocks, $d=10\\ge 3$, so this applies directly to the problem at hand." },

    { kind: "code", title: "Estimating Sigma, and Ledoit-Wolf",
      body: "**Within `PyPortfolioOpt` this covariance matrix is referred to as the *risk matrix*.** The default behavior is to construct the standard **sample covariance matrix**:",
      code: `S = pypfopt.risk_models.risk_matrix(stockdat)

import pypfopt.plotting
pypfopt.plotting.plot_covariance(S, plot_correlation=True)`,
      after: "**As above, shrinkage has proven to be a useful approach when estimating the covariance matrix.** The reference is **Ledoit and Wolf (2003, *Journal of Empirical Finance*)**, and it is implemented as a `method` argument:\n\n```\nS = pypfopt.risk_models.risk_matrix(stockdat, method=\"ledoit_wolf\")\n```\n\nComparing the two correlation heat maps in the notes, the Ledoit-Wolf version is visibly **less extreme** — the off-diagonal colours are pulled towards each other. That is shrinkage doing its job: the sample correlations contain a lot of noise, and pulling them toward a structured target gives a more stable matrix to optimize against." },

    { kind: "key", title: "The thread running through this Part",
      body: "Markowitz optimization is not hard. **Estimating its inputs is.** Every topic in the Part is a response to that one problem:",
      list: [
        "**How much data?** Bias/variance tradeoff — far back means biased, recent means noisy.",
        "**How to average returns?** CAGR, not the simple mean, because compounding is real.",
        "**How good is that estimate?** $SE\\approx 0.12$ on a return of $0.28$ — not good.",
        "**Can we do better than $\\bar X$?** Yes, by shrinkage, and James-Stein proves $\\bar X$ is not even admissible once $d\\ge 3$.",
        "**And for $\\Sigma$?** Shrinkage again, via Ledoit-Wolf.",
      ] },

    { kind: "key", title: "The nine facts to carry into the exam",
      body: "The lines most likely to be asked for directly.",
      list: [
        "Mean/variance portfolio optimization was initially described by **Harry Markowitz in 1952** (*The Journal of Finance*, Volume 7). The Python package is **PyPortfolioOpt**.",
        "The overall mean return is $\\mathbf{w}^T\\boldsymbol\\mu$ and the variance is $\\mathbf{w}^T\\Sigma\\mathbf{w}$; we want to maximize the first while keeping the second small.",
        "**A primary challenge is that we do not know $\\boldsymbol\\mu$ or $\\Sigma$** — they are estimated from historical data.",
        "**Bias/variance tradeoff in sample size:** going **too far back** introduces **bias** because the market changes, even though the variance is small; using **too little data** makes the **variance** large.",
        "The simple mean of daily returns scaled by 252 **ignores compounding** and overstates the growth.",
        "**CAGR** $=\\left(\\dfrac{P_{\\text{end}}}{P_0}\\right)^{1/n}-1$, where $n$ is the length of the period **in years**.",
        "`mean_historical_return` in PyPortfolioOpt returns the **CAGR by default**; `compounding=False` gives the simple mean instead.",
        "Error bars under the lognormal model give $SE(\\hat r)\\approx 0.121$ for $\\sigma=0.2$, $n=5$, $\\mu=0.3$ — **huge** uncertainty, which makes practical use of these approaches challenging.",
        "**James-Stein:** if $d\\ge 3$ the sample mean $\\bar X$ is **inadmissible** — there is an estimator with smaller MSE. The improved estimator is a **shrinkage estimator**. For covariance matrices, **Ledoit and Wolf (2003)**, available as `method=\"ledoit_wolf\"`.",
      ] },
  ],
},

];
