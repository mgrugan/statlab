/* f19 — Part 12: Yield Curve Models (full lecture) */

import { PALETTE as P, linspace, clamp01, easeOut } from "@/lib/anim";
import { compile, title, jargon, points, formula, derive, plot, code, recap } from "@/lib/scenes";

const D = (() => {
  /* compounding: $100 at 6% for 2 years, as the frequency n grows */
  const freqs = [1, 2, 4, 12, 52, 365];
  const compound = freqs.map((n, i) => [i, 100 * (1 + 0.06 / n) ** (n * 2)]);
  const contin = 100 * Math.exp(0.06 * 2);

  /* the discount factor e^{-rT}, the engine of every bond price here */
  const disc = linspace(0, 10, 160).map((T) => [T, Math.exp(-0.05 * T)]);

  /* three yield curve shapes */
  const rising = linspace(0.08, 30, 140).map((t) => [t, 4.0 + 1.7 * (1 - Math.exp(-t / 3.2))]);
  const inverted = linspace(0.08, 30, 140).map((t) => [t, 5.4 - 1.1 * (1 - Math.exp(-t / 4.0))]);
  const flat = linspace(0.08, 30, 140).map((t) => [t, 4.7 + 0.05 * t ** 0.3]);

  /* the real 2026 curve from the notes: steep then flat, topping near 20y */
  const MAT = [1 / 12, 1.5 / 12, 2 / 12, 3 / 12, 4 / 12, 6 / 12, 1, 2, 3, 5, 7, 10, 20, 30];
  const OBS = [4.06, 4.09, 4.13, 4.18, 4.26, 4.43, 4.78, 4.90, 4.97, 5.01, 5.12, 5.23, 5.62, 5.60];
  const obs = MAT.map((t, i) => [t, OBS[i]]);

  /* Nelson-Siegel pieces, with tau = 2 */
  const TAU = 2;
  const fLevel = () => 1;
  const fSlope = (t) => (1 - Math.exp(-t / TAU)) / (t / TAU);
  const fCurve = (t) => (1 - Math.exp(-t / TAU)) / (t / TAU) - Math.exp(-t / TAU);
  const tg = linspace(0.02, 20, 180);
  const levelF = tg.map((t) => [t, fLevel(t)]);
  const slopeF = tg.map((t) => [t, fSlope(t)]);
  const curveF = tg.map((t) => [t, fCurve(t)]);

  /* a Nelson-Siegel fit to the observed curve, and its forward rate function */
  const B0 = 5.75, B1 = -1.85, B2 = -1.10, T2 = 1.6;
  const nsY = (t) => B0 + B1 * ((1 - Math.exp(-t / T2)) / (t / T2))
                        + B2 * ((1 - Math.exp(-t / T2)) / (t / T2) - Math.exp(-t / T2));
  const nsR = (t) => B0 + B1 * Math.exp(-t / T2) + B2 * (t / T2) * Math.exp(-t / T2);
  const fitY = linspace(0.05, 30, 200).map((t) => [t, nsY(t)]);
  const fitR = linspace(0.05, 30, 200).map((t) => [t, nsR(t)]);

  /* same curve shifted up 1pp, to show prices falling */
  const shifted = linspace(0.05, 30, 200).map((t) => [t, nsY(t) + 1]);
  const priceNow = linspace(0.3, 30, 160).map((T) => [T, 100 * Math.exp(-T * nsY(T) / 100)]);
  const priceUp = linspace(0.3, 30, 160).map((T) => [T, 100 * Math.exp(-T * (nsY(T) + 1) / 100)]);

  return { freqs, compound, contin, disc, rising, inverted, flat, obs,
           levelF, slopeF, curveF, fitY, fitR, shifted, priceNow, priceUp, B0, B1, B2, T2 };
})();

export default compile({
  id: "f19",
  title: "Yield Curve Models",
  blurb: "The whole Part from scratch: what a bond is, why compounding frequency changes the answer, how discounting prices a future payment, what the short rate and the yield curve actually are, and how Nelson-Siegel turns a noisy set of market rates into four numbers.",
  takeaway: "A bond price is a future payment discounted back to today. Do that at every maturity at once and you have a yield curve — and Nelson-Siegel compresses that whole curve into four parameters, fitted by least squares because it is a mean model.",
  data: D,
  scenes: [

    /* ================================================ 1. what changed */
    title({ n: 1, title: "From equities to bonds", tone: "slate", chapter: "Setting up",
      sub: "A different asset, and a different question.",
      say: "Chapter one. From equities to bonds. This Part changes the subject, so it is worth being clear about what changes and what does not.", dur: 11 }),

    points({ dur: 34, heading: "Everything so far was about equities", tone: "slate", chapter: "Setting up",
      items: [
        "Parts one through eleven were about **stock prices** and products **derived** from them — above all **options**.",
        "This Part shifts to **bonds**: a mechanism by which **firms or governments borrow money**.",
        "An entity **sells a bond** with specified terms — repaid at a certain time, the **maturity date**, for a certain amount.",
        "This is a **massive** topic with a great deal of terminology. We restrict to the **big picture issues where statistical modelling is relevant**.",
      ],
      say: "To this point, our focus has been mainly on the prices of equities, and on products derived from equities — options, most of all. Here we shift focus to bonds. A bond is a mechanism by which firms or governments can borrow money. Such an entity sells a bond with specified terms: for example, to be repaid at a certain time, called the maturity date, for a certain amount. Now, this is a massive topic, with a whole range of different products and an enormous amount of associated terminology. We are going to deliberately restrict ourselves to some big picture issues in which statistical modelling is relevant. If you have never looked at fixed income before, that is fine. We build it from nothing." }),

    jargon({ dur: 20, chapter: "Setting up", term: "Bond",
      plain: "A loan you can buy. The issuer takes your money now and contractually owes you a specified amount at a specified future date.",
      formal: "The issuer sells the bond today and repays the par value at the maturity date, possibly with periodic coupon payments in between.",
      say: "Let us define the word before we use it. A bond is, in plain terms, a loan that you can buy. The issuer takes your money now, and contractually owes you a specified amount at a specified future date. Formally: the issuer sells the bond today and repays what is called the par value at the maturity date, possibly with periodic payments, called coupons, along the way. The entire question of this Part is: what should you pay today?" }),

    /* ================================================ 2. compounding */
    title({ n: 2, title: "Interest rate arithmetic", tone: "blue", chapter: "Compounding",
      sub: "Rates are annual. Compounding frequency is not a detail.",
      say: "Chapter two. Interest rate arithmetic. Before any bond can be priced, we need to be careful about how interest rates are quoted.", dur: 10 }),

    points({ dur: 26, heading: "Two things to get right every time", tone: "blue", chapter: "Compounding",
      items: [
        "Rates are **almost always expressed in annual terms**. Returns over shorter periods have to be **scaled appropriately**.",
        "A crucial component of the total return is the **frequency of compounding**.",
        "Compounding means the interest already earned **itself earns interest** in the next period.",
        "Get either of these wrong and every number downstream is wrong — this is the most common source of silly mistakes in this Part.",
      ],
      say: "Two things to get right, every single time. First, rates are almost always expressed in annual terms, so returns over shorter periods have to be scaled appropriately. Second, a crucial component to calculating the total return on an investment is the frequency of compounding. Compounding simply means that the interest you have already earned itself earns interest in the next period. Get either of these wrong and everything downstream is wrong, and this is far and away the most common source of avoidable mistakes here." }),

    formula({ dur: 30, chapter: "Compounding", heading: "The worked example from the notes", tone: "blue",
      tex: "100 \\times \\left(1 + \\frac{0.06}{12}\\right)^{24}",
      notes: [
        "An investment of $100$ dollars, an interest rate of **6%**, compounding done **every month**, held for **two years**.",
        "The **rate is divided** by the number of compounding periods per year: $0.06/12$.",
        "The **exponent** is periods per year times years: $12 \\times 2 = 24$.",
      ],
      say: "Here is the example straight from the notes. Suppose an investment of one hundred dollars gives an interest rate of six percent, that compounding is done every month, and that the investment is held for two years. Then the value at the end of the two year period is one hundred times, open bracket, one plus nought point nought six over twelve, close bracket, to the power twenty four. Look carefully at where each number goes. The rate is divided by the number of compounding periods per year — twelve, because it is monthly. And the exponent is periods per year times years, so twelve times two, which is twenty four. Divide by the wrong thing, or put the wrong number upstairs, and you get a plausible looking answer that is wrong." }),

    formula({ dur: 22, chapter: "Compounding", heading: "In general", tone: "blue",
      tex: "\\left(1 + \\frac{r}{n}\\right)^{nT}",
      notes: [
        "$r$ is the **annual** interest rate, $n$ is the number of compounding periods **per year**, $T$ is the holding period **in years**.",
        "Both $n$'s matter: one divides the rate, the other multiplies the exponent.",
      ],
      say: "Stated in general terms: if the interest rate is r, compounding is done n times per year, and the investment is held for T years, then the total rate of return is one plus r over n, all to the power n T. Notice that n appears twice, and it is doing two different jobs. Downstairs it divides the rate, so each individual period pays less. Upstairs it multiplies the exponent, so there are more periods. Those two effects do not cancel — and the fact that they do not cancel is the whole of the next slide." }),

    plot({ dur: 36, chapter: "Compounding",
      caption: "**More frequent compounding is worth more** — but with rapidly diminishing returns. The dashed line is the continuous limit.",
      note: "$100 at 6%, held two years, as compounding goes from yearly to daily",
      say: "Let us watch what happens as we compound more and more often. Here is one hundred dollars at six percent, held for two years, and along the horizontal axis we go from compounding once a year, to twice, to quarterly, to monthly, to weekly, to daily. The value climbs. Compounding more often is genuinely worth more money, because your interest starts earning interest sooner. But look at the shape: the gain from yearly to quarterly is far bigger than the gain from weekly to daily. It is flattening out towards something, and that something is the dashed line.",
      draw({ ctx, W, H, t, dur, data, axes }) {
        const a = axes(ctx, { x: [-0.4, 5.4], y: [112, 113.4], W, H, pad: { l: 62, r: 24, t: 52, b: 50 } });
        a.grid(5, 4).frame();
        a.ticks({ xs: [0, 1, 2, 3, 4, 5], ys: [112, 112.5, 113, 113.4],
                  xfmt: (v) => ["1/yr", "2/yr", "4/yr", "12/yr", "52/yr", "365/yr"][v] || "",
                  yfmt: (v) => v.toFixed(1) });
        a.hline(data.contin, { color: P.emerald, width: 1.8, dash: [6, 4] });
        a.note("continuous: " + data.contin.toFixed(2), a.L + 10, a.sy(data.contin) - 14, { color: P.emerald, weight: 600 });
        const k = clamp01((t - 1.5) / (dur * 0.55));
        const n = Math.max(1, Math.round(data.compound.length * easeOut(k)));
        const shown = data.compound.slice(0, n);
        a.bars(shown, { color: P.blue, width: 16, from: 112, alpha: 0.55 });
        a.dots(shown, { color: P.blue, r: 4 });
        if (shown.length) {
          const [lx, ly] = shown[shown.length - 1];
          a.chip("$" + ly.toFixed(2), a.sx(lx) + 12, a.sy(ly) - 2, { color: P.blue });
        }
      },
    }),

    derive({ dur: 30, chapter: "Compounding", heading: "The continuous limit",
      lines: [
        ["\\left(1+\\frac{r}{n}\\right)^{nT}", "the total return with $n$ compoundings a year"],
        ["\\lim_{n\\to\\infty}\\left(1+\\frac{r}{n}\\right)^{nT} = e^{Tr}", "let the compounding become infinitely frequent"],
        ["\\text{this is called } \\textit{continuous compounding}", "and it is an exact limit, not an approximation"],
      ],
      say: "And here is where it is going. We take the limit as n goes to infinity of one plus r over n, to the power n T. That limit is e to the T r. This is referred to as continuous compounding. I want to stress something, because it is the single thing most worth taking from this chapter. That exponential is not an approximation that somebody adopted because it was convenient to differentiate. It is the exact limit of compounding, which you already understood. Every exponential you are about to see in bond pricing is this, and nothing more mysterious than this." }),

    /* ================================================ 3. discounting */
    title({ n: 3, title: "Discounting", tone: "emerald", chapter: "Discounting",
      sub: "What is a payment in the future worth today?",
      say: "Chapter three. Discounting. We can now answer the question the whole Part rests on: what is a payment in the future worth today?", dur: 10 }),

    derive({ dur: 44, chapter: "Discounting", heading: "The professor's own exercise, worked",
      lines: [
        ["\\text{Pay } \\$1000 \\text{ in } 1.5 \\text{ years; risk-free rate } 5\\%", "what is the most you would pay for this contract?"],
        ["x e^{0.05(1.5)}", "if I invest $x$ at the risk-free rate, this is what I have after 1.5 years"],
        ["x e^{0.05(1.5)} = 1000", "ask: what $x$ makes that exactly match the contract?"],
        ["x = 1000\\,e^{-0.05(1.5)} = 927.74", "solve — I am discounting the $\\$1000$ at the risk-free rate"],
        ["\\text{so I will pay no more than } \\$927.74", "any more and I'd do better just investing the money myself"],
      ],
      say: "Suppose that someone tells you that they have a contract that will pay you one thousand dollars in one and a half years. You believe that you can invest your money at a risk free rate of five percent over that time period. What is the most you would be willing to pay for this contract? Work it the way he does. If I invest x at the risk free rate, then after one and a half years I would have x times e to the nought point nought five times one point five. Now ask: what value of x would force that to equal one thousand? Solve, and x is one thousand times e to the minus nought point nought five times one point five, which is nine hundred and twenty seven dollars seventy four. I am discounting the one thousand dollars at the risk free rate. So I am not willing to pay more than nine hundred and twenty seven seventy four. Why not? Because if you asked for more, I would simply decline, invest the money myself at the risk free rate, and end up with more than a thousand. The contract has to compete with the alternative." }),

    jargon({ dur: 20, chapter: "Discounting", term: "Discounting",
      plain: "Running compounding backwards. A payment of $X$ at time $T$ is worth $Xe^{-rT}$ today.",
      formal: "The discount factor $e^{-rT}$ is always less than one, so money later is worth less than money now — and the further out, the less.",
      say: "Let us name it. Discounting is just running compounding backwards. A payment of X at time capital T is worth X times e to the minus r T today. The quantity e to the minus r T is called the discount factor, and it is always less than one, which encodes the obvious fact that money later is worth less than money now. The further out the payment, the smaller the factor, and the less it is worth." }),

    plot({ dur: 30, chapter: "Discounting",
      caption: "**The discount factor $e^{-rT}$ at 5%.** A dollar in ten years is worth about 61 cents today — and the curve never reaches zero.",
      note: "value today of $1 paid at time T",
      say: "Here is that discount factor drawn out, at a rate of five percent. At time zero it is one — a dollar today is worth a dollar, obviously. At one year it is about ninety five cents. At five years, about seventy eight cents. At ten years, about sixty one cents. Notice two features. It decays smoothly, and it never actually reaches zero, so even a very distant payment is worth something. And notice how much of the value is lost early: the first few years take far more off the price than the last few do. That asymmetry is why short-dated and long-dated bonds behave so differently.",
      draw({ ctx, W, H, t, dur, data, axes }) {
        const a = axes(ctx, { x: [0, 10], y: [0, 1.05], W, H, pad: { l: 56, r: 28, t: 52, b: 46 } });
        a.grid(5, 4).frame();
        a.ticks({ xs: [0, 2, 4, 6, 8, 10], ys: [0, 0.25, 0.5, 0.75, 1], yfmt: (v) => v.toFixed(2) });
        const k = clamp01((t - 1) / (dur * 0.5));
        const n = Math.max(2, Math.round(data.disc.length * easeOut(k)));
        const seg = data.disc.slice(0, n);
        a.area(seg, 0, { color: P.emeraldSoft });
        a.line(seg, { color: P.emerald, width: 2.6 });
        for (const T of [1, 5, 10]) {
          if (seg.length && seg[seg.length - 1][0] >= T) {
            const v = Math.exp(-0.05 * T);
            a.dots([[T, v]], { color: P.emerald, r: 4 });
            a.chip("$" + v.toFixed(2), a.sx(T) + 8, a.sy(v) - 16, { color: P.emerald, bg: "rgba(0,164,114,0.12)" });
          }
        }
        a.note("time to payment (years)", (a.L + a.R) / 2, a.B + 30, { align: "center" });
      },
    }),

    points({ dur: 26, heading: "And then there is risk", tone: "amber", chapter: "Discounting",
      items: [
        "That calculation assumed the payment **definitely arrives**.",
        "**Many bonds do have risk** — i.e. the **issuer may not repay**.",
        "So the amount I am willing to pay **depends on my perception of that risk**, and it will be **lower** than the risk-free calculation.",
        "A risk-free discount is therefore an **upper bound** on what you should pay.",
      ],
      say: "One more thing, and he writes it in the margin himself. That calculation assumed the payment definitely arrives. In reality, many bonds do have risk — that is, the issuer may not repay. So the amount I am willing to pay also depends on my perception of that risk, and it will be lower than the risk free number. Which gives you a useful way to hold it: the risk free discount is an upper bound on what you should pay. Any credit risk only pushes the price down from there." }),

    /* ================================================ 4. bond types */
    title({ n: 4, title: "The two kinds of bond", tone: "slate", chapter: "Terminology",
      sub: "Zero-coupon and coupon-paying, and the US naming conventions.",
      say: "Chapter four. The two kinds of bond, and the terminology that goes with them.", dur: 9 }),

    jargon({ dur: 24, chapter: "Terminology", term: "Zero-coupon bond",
      plain: "A single, fixed payment at maturity and nothing else. The holder simply receives the par — or face — value at the maturity date.",
      formal: "The exercise we just worked describes exactly this: one payment, one discount factor, one price.",
      say: "The exercise we just did describes a bond which makes a single, fixed payment at its maturity. That is called a zero coupon bond. The holder simply receives the par value — also called the face value — of the bond at the maturity date, and nothing else at all. Which is why pricing it needed only one discount factor. One payment, one discount, one price." }),

    jargon({ dur: 22, chapter: "Terminology", term: "Coupon payments",
      plain: "Periodic payments to the bondholder at specified points in time, on top of the par value at maturity.",
      formal: "Price a coupon bond by discounting every payment separately at its own maturity and adding them up.",
      say: "Alternatively, some bonds make coupon payments, which are periodic payments to the bondholder at specified points in time, in addition to the par value at maturity. And here is the useful consequence, which you should see coming. To price a coupon bond, you discount every single payment separately, each at its own maturity, and add them all up. Which means that a coupon bond does not need one interest rate. It needs the rate at every maturity where it pays — and that is precisely why we are about to care about the whole curve rather than one number." }),

    points({ dur: 32, heading: "The US conventions, worth memorising", tone: "slate", chapter: "Terminology",
      items: [
        "US government bonds with maturities **longer than a year** make coupon payments **every six months**.",
        "**“Bonds”** refers to instruments with maturities of **10 to 30 years**.",
        "**“Notes”** refers to maturities of **a year to 10 years**.",
        "US **treasury bills** have maturity of **a year or less** and make **no** coupon payments — so they are zero-coupon.",
      ],
      say: "These four facts are exactly the kind of thing a single line multiple choice question asks for directly, so learn them as stated. US government bonds with maturities longer than a year make coupon payments every six months to the holder. The word bonds refers to instruments with maturities of ten to thirty years. The word notes refers to those with maturities of a year to ten years. And US treasury bills have maturity of a year or less and do not make coupon payments — which makes a treasury bill a zero coupon instrument. Bills, notes, bonds: increasing maturity, and only the bills pay no coupon." }),

    points({ dur: 32, heading: "What sets the price, and why rates up means prices down", tone: "amber", chapter: "Terminology",
      items: [
        "His four factors: the **risk-free rate**; **how risky the issuer is**; **inflation** moving forward; **beliefs about future interest rates**.",
        "*If interest rates go up, the value of bonds goes down. Why?*",
        "**The bonds currently in circulation become less valuable compared to the new bonds to be issued, which will have a higher rate of return.**",
        "So what someone pays depends heavily on **opinions about future rate shifts** — which is why we model the whole path.",
      ],
      say: "He asks: I am offering you a zero coupon bond with a maturity of one year and a par value of one hundred dollars. What are the factors determining how much you are willing to pay me today? His four answers: the risk free rate; how risky the bond issuer is; inflation moving forward; and beliefs about future interest rates. Then: if interest rates go up, the value of bonds goes down — why? His answer, and it is worth being able to say in one breath: the bonds currently in circulation become less valuable compared to the new bonds to be issued, which will have a higher rate of return. Nobody will buy your old four percent bond at full price when a fresh five percent bond is about to be available, so the price of yours must fall until it competes. It becomes clear from this that what someone is willing to pay depends heavily on opinions regarding future interest rate shifts. Which is exactly why the rest of this Part models the whole path of rates, and not a single number." }),

    plot({ dur: 32, chapter: "Terminology",
      caption: "**Rates up, prices down — and long bonds get hurt most.** Solid: prices on today's curve. Dashed: the same bonds after a 1 percentage point parallel rise.",
      note: "price of a $100 zero-coupon bond, by maturity",
      say: "Let us see that, because the size of the effect matters as much as its direction. The solid curve is the price today of a one hundred dollar zero coupon bond, drawn against its maturity. Prices fall with maturity, because the discount factor does. Now suppose every rate on the curve rises by one percentage point. The dashed curve is the result. Every price falls — that is the direction. But look at the gap. At one year the price barely moves. At thirty years it falls enormously. The reason is in the formula: the exponent is maturity times yield, so a change in the yield is multiplied by the maturity. Long dated bonds are far more sensitive to rate moves than short dated ones, and that single fact drives a great deal of fixed income risk management.",
      draw({ ctx, W, H, t, dur, data, axes }) {
        const a = axes(ctx, { x: [0, 30], y: [0, 100], W, H, pad: { l: 56, r: 26, t: 52, b: 46 } });
        a.grid(5, 4).frame();
        a.ticks({ xs: [0, 5, 10, 15, 20, 25, 30], ys: [0, 25, 50, 75, 100] });
        a.line(data.priceNow, { color: P.blue, width: 2.6 });
        const k = clamp01((t - 3) / (dur * 0.45));
        const n = Math.max(2, Math.round(data.priceUp.length * easeOut(k)));
        a.line(data.priceUp.slice(0, n), { color: P.red, width: 2.2, dash: [6, 4] });
        if (k > 0.85) {
          const T = 30;
          const p0 = data.priceNow[data.priceNow.length - 1][1];
          const p1 = data.priceUp[data.priceUp.length - 1][1];
          a.chip("-$" + (p0 - p1).toFixed(1) + " at 30y", a.sx(T) - 8, a.sy((p0 + p1) / 2), { color: P.red, bg: "rgba(186,26,26,0.10)", align: "right" });
          a.chip("barely moves at 1y", a.sx(1) + 10, a.sy(92), { color: P.muted, bg: "rgba(148,163,184,0.12)" });
        }
        a.note("maturity (years)", (a.L + a.R) / 2, a.B + 30, { align: "center" });
      },
    }),

    /* ================================================ 5. the curve */
    title({ n: 5, title: "The short rate and the yield curve", tone: "blue", chapter: "The curve",
      sub: "One rate per instant, averaged into one rate per maturity.",
      say: "Chapter five. The short rate and the yield curve. This is the conceptual core of the Part, so we go slowly.", dur: 10 }),

    jargon({ dur: 26, chapter: "The curve", term: "The short rate $r(t)$",
      plain: "The rate at which money could be borrowed or loaned at time $t$, for a very short period of time thereafter.",
      formal: "This rate is a theoretical construct — you cannot look it up — but it is an important ingredient to calculations and models of interest rates.",
      say: "A crucial quantity is the short rate at time t, usually denoted r of t. This is defined as the rate at which money could be borrowed or loaned at time t, for a very short period of time thereafter. Read that definition twice, because both halves matter. At time t — so it is a function of time, one number for every instant. And for a very short period thereafter — so it is an instantaneous rate, not a rate for any particular investment horizon. Now the important caveat, which he states and which the exam can ask about directly: this rate is a theoretical construct. There is no screen anywhere showing you the short rate. But it is an important ingredient to calculations and models of interest rates, and everything else is built from it." }),

    formula({ dur: 34, chapter: "The curve", heading: "The yield at maturity $T$", tone: "blue",
      tex: "y(T) = \\frac{1}{T}\\int_0^T r(t)\\,dt",
      notes: [
        "The integral **accumulates** the short rate over $[0,T]$; dividing by $T$ turns it into an **average**.",
        "So $y(T)$ is the **average value of the short rate from time 0 to time $T$**.",
        "It is **not** $r(T)$ — that is the rate at the single instant $T$.",
      ],
      say: "Here is how we get from the short rate to something usable. The quantity y of capital T equals one over capital T, times the integral from zero to capital T of r of t, d t. Take it in two steps. The integral accumulates the short rate over the whole interval from zero to capital T. Dividing by capital T turns that accumulation into an average. So y of capital T is the average value of the rate from time zero to time capital T. And here is the distinction students lose marks on: y of capital T is an average over the whole interval. It is not r of capital T, which is the rate at the single instant capital T. Same letter T, completely different objects." }),

    formula({ dur: 30, chapter: "The curve", heading: "Why that average is the right thing to average", tone: "blue",
      tex: "P(T) = \\text{Par value} \\times \\exp\\{-T\\,y(T)\\}",
      notes: [
        "This is **why** $y(T)$ earns the name **yield** at maturity $T$: it is the single rate that prices the bond correctly.",
        "It is the discount factor again, with the average rate in place of a constant one.",
      ],
      say: "And this is why that particular average deserves the name yield. The current fair value of a zero coupon bond with maturity capital T is the par value times the exponential of minus capital T times y of capital T. Compare that with the discount factor from chapter three, which was e to the minus r capital T for a constant rate r. It is the same expression, with the average rate standing in for the constant one. So y of capital T is precisely the single constant rate which, if it had held the whole time, would give the bond the price it actually has. That is what makes it the yield." }),

    jargon({ dur: 22, chapter: "The curve", term: "The yield curve and the forward rate function",
      plain: "A plot of $y(t)$ against $t$ is called the **yield curve**. The function $r(t)$ for values of $t$ in the future is called the **forward rate function**.",
      formal: "The yield curve is the running average of the forward rate curve — so wherever the yield curve rises, the forward curve sits above it.",
      say: "Two names, then. A plot of y of t against t is called the yield curve. And the function r of t, for values of t in the future, is called the forward rate function. Their relationship is the one we just derived: the yield curve is the running average of the forward rate curve. Which has a consequence you can check on any plot. Wherever the yield curve is rising, the forward curve must be sitting above it — because an average only rises when the thing being averaged is above the average. You will see exactly that in a few minutes." }),

    plot({ dur: 38, chapter: "The curve",
      caption: "**Three shapes.** Rising is typical. Inverted and flat are the deviations — and those deviations are read as important financial indicators.",
      note: "yield (%) against maturity (years)",
      say: "So what do real yield curves look like? The typical shape is the blue one: yield increases with maturity. The reason is risk. Risks increase with longer maturities — more time for inflation to erode you, more time for the issuer to get into trouble, more time for rates to move against you — and investors will demand better return for bearing them. But other shapes do occur. The amber curve is inverted: short rates above long rates, which says the market expects rates to fall, typically because it expects a slowdown. The grey curve is flat. And here is the sentence worth remembering: often these deviations from the normal shape are interpreted as an important financial indicator. An inverted curve in particular has preceded most recent recessions, which is why it gets reported in the news.",
      draw({ ctx, W, H, t, dur, data, axes }) {
        const a = axes(ctx, { x: [0, 30], y: [3.6, 6.2], W, H, pad: { l: 56, r: 28, t: 52, b: 46 } });
        a.grid(5, 4).frame();
        a.ticks({ xs: [0, 5, 10, 15, 20, 25, 30], ys: [4, 4.5, 5, 5.5, 6], yfmt: (v) => v.toFixed(1) });
        const show = (pts, col, from, lbl) => {
          const k = clamp01((t - from) / (dur * 0.26));
          const n = Math.max(2, Math.round(pts.length * easeOut(k)));
          const seg = pts.slice(0, n);
          a.line(seg, { color: col, width: 2.4 });
          if (k > 0.9) a.label(lbl, { x: 29, y: pts[pts.length - 1][1], color: col, align: "right", size: 12 });
        };
        show(data.rising, P.blue, 2, "rising (typical)");
        show(data.inverted, P.amber, 9, "inverted");
        show(data.flat, P.muted, 15, "flat");
        a.note("maturity (years)", (a.L + a.R) / 2, a.B + 30, { align: "center" });
      },
    }),

    points({ dur: 28, heading: "Where the curve comes from", tone: "slate", chapter: "The curve",
      items: [
        "If market prices give me $P(T_1), P(T_2), \\ldots, P(T_n)$ for $n$ different maturities, I can **invert** $P(T)=\\text{Par}\\times e^{-Ty(T)}$ …",
        "… to approximate $y(T_i)$ at those same maturities.",
        "The **exact details of this construction are omitted**, but the result is an **estimate of the current yield curve**.",
        "So the yield curve is **estimated from observed prices** — it is data, not theory.",
      ],
      say: "One loose end: where does an actual yield curve come from? Look again at the price expression. If I had market prices for bonds that allowed me to approximate P of T one, P of T two, and so on, for n different maturities, then I could invert that expression and approximate y at those same maturities. The exact details of this construction are omitted in the notes, and you are not expected to reproduce them. But the result is an estimate of the current yield curve. The point to carry away is that a yield curve is estimated from observed market prices. It is data. Which means it is noisy, it is only observed at a handful of maturities, and that is precisely the situation a statistical model is for." }),

    /* ================================================ 6. Nelson-Siegel */
    title({ n: 6, title: "The Nelson-Siegel model", tone: "emerald", chapter: "Nelson-Siegel",
      sub: "Four parameters for the whole curve.",
      say: "Chapter six. The Nelson Siegel model — a smooth curve through those noisy points, with only four numbers.", dur: 10 }),

    formula({ dur: 34, chapter: "Nelson-Siegel", heading: "The model", tone: "emerald",
      tex: "y(t) = \\beta_0 + \\beta_1\\!\\left(\\frac{1-e^{-t/\\tau}}{t/\\tau}\\right) + \\beta_2\\!\\left(\\frac{1-e^{-t/\\tau}}{t/\\tau} - e^{-t/\\tau}\\right)",
      notes: [
        "A function of **four** parameters: $\\beta_0$, $\\beta_1$, $\\beta_2$ **and $\\tau$**.",
        "It does not look like much until you see it as a **weighted sum of three fixed shapes**, which is the next slide.",
      ],
      say: "The Nelson Siegel model for the yield curve is as follows. y of t equals beta nought, plus beta one times one minus e to the minus t over tau, all over t over tau; plus beta two times the same bracket, minus e to the minus t over tau. Do not try to absorb that as an algebraic object. The thing to count right now is the parameters, because it is a one line exam question. This is a function of four parameters: beta nought, beta one, beta two, and tau. Four, not three — tau is a parameter too, and it is the one students forget. Everything else becomes clear on the next slide, where we draw the three brackets separately." }),

    plot({ dur: 42, chapter: "Nelson-Siegel",
      caption: "**The three shapes being mixed.** Flat, decaying, and humped. Nelson-Siegel is $\\beta_0 \\times$ flat $+\\ \\beta_1 \\times$ decaying $+\\ \\beta_2 \\times$ humped.",
      note: "the three Nelson-Siegel factor shapes, with $\\tau = 2$",
      say: "Here is what that formula actually is. Three fixed shapes, added together with weights. The blue line, flat at one, is the first bracket — it is just the constant one. Whatever weight beta nought carries, it lifts or lowers the whole curve equally at every maturity. The amber line starts at one and decays towards zero. It affects short maturities strongly and long maturities barely at all, so whatever beta one does, it changes the difference between the short end and the long end. And the green line starts at zero, rises to a hump in the middle, then decays. It touches neither the very short end nor the very long end, only the medium maturities. So Nelson Siegel says: a yield curve is some amount of flat, plus some amount of decaying, plus some amount of humped. That is all it says. And tau controls where that hump sits — it stretches the shapes along the horizontal axis.",
      draw({ ctx, W, H, t, dur, data, axes }) {
        const a = axes(ctx, { x: [0, 20], y: [-0.05, 1.1], W, H, pad: { l: 56, r: 28, t: 52, b: 46 } });
        a.grid(5, 4).frame();
        a.ticks({ xs: [0, 5, 10, 15, 20], ys: [0, 0.25, 0.5, 0.75, 1], yfmt: (v) => v.toFixed(2) });
        const show = (pts, col, from, lbl, ly) => {
          const k = clamp01((t - from) / (dur * 0.22));
          if (k <= 0) return;
          const n = Math.max(2, Math.round(pts.length * easeOut(k)));
          a.line(pts.slice(0, n), { color: col, width: 2.4 });
          if (k > 0.85) a.label(lbl, { x: 19.4, y: ly, color: col, align: "right", size: 12 });
        };
        show(data.levelF, P.blue, 2, "level  (weight β₀)", 1.04);
        show(data.slopeF, P.amber, 11, "slope  (weight β₁)", 0.33);
        show(data.curveF, P.emerald, 20, "curvature  (weight β₂)", 0.12);
        a.note("maturity (years)", (a.L + a.R) / 2, a.B + 30, { align: "center" });
      },
    }),

    formula({ dur: 26, chapter: "Nelson-Siegel", heading: "The implied forward rate function", tone: "emerald",
      tex: "r(t) = \\beta_0 + \\beta_1 e^{-t/\\tau} + \\beta_2\\!\\left(\\frac{t}{\\tau}e^{-t/\\tau}\\right)",
      notes: [
        "The **same four parameters** — fit the yield curve and you get the forward curve for free.",
        "Which is the point: one fit, and you can price at **any** maturity, including ones nobody trades.",
      ],
      say: "And because the yield is the running average of the short rate, fitting one gives you the other. The corresponding forward rate function is beta nought, plus beta one times e to the minus t over tau, plus beta two times t over tau times e to the minus t over tau. Note what has not changed: the same four parameters. So you fit the yield curve once, and the forward rate function comes out for free. That is worth more than it might look. It means that from a handful of traded maturities you can now price a payment at any maturity at all, including ones for which no bond exists." }),

    plot({ dur: 40, chapter: "Nelson-Siegel",
      caption: "**The fit.** Red dots are the observed market rates; blue is the fitted Nelson-Siegel yield curve; amber dashed is the implied forward rate function.",
      note: "note the forward curve sits ABOVE the yield curve wherever the yield curve rises",
      say: "Here it all is together. The red dots are the observed rates at the maturities the market actually trades — one month, three months, and so on out to thirty years. Notice how few there are, and notice they are a little ragged. The blue curve is the fitted Nelson Siegel yield curve: smooth, defined everywhere, and passing close to but not exactly through the dots, because it is a fit and not an interpolation. And the amber dashed curve is the implied forward rate function, which came free with the same four parameters. Now check the thing I promised earlier. Over the region where the blue yield curve is climbing, the amber forward curve sits above it. That is not a coincidence or an artefact of the fit. An average rises only when the thing being averaged exceeds the average. If you ever draw these two and the forward curve sits below a rising yield curve, you have made an error.",
      draw({ ctx, W, H, t, dur, data, axes }) {
        const a = axes(ctx, { x: [0, 30], y: [3.8, 6.4], W, H, pad: { l: 56, r: 28, t: 52, b: 46 } });
        a.grid(5, 4).frame();
        a.ticks({ xs: [0, 5, 10, 15, 20, 25, 30], ys: [4, 4.5, 5, 5.5, 6], yfmt: (v) => v.toFixed(1) });
        const kd = clamp01((t - 1) / 4);
        a.dots(data.obs.slice(0, Math.max(1, Math.round(data.obs.length * kd))), { color: P.red, r: 4 });
        const k1 = clamp01((t - 6) / (dur * 0.3));
        if (k1 > 0) a.line(data.fitY.slice(0, Math.max(2, Math.round(data.fitY.length * easeOut(k1)))), { color: P.blue, width: 2.8 });
        const k2 = clamp01((t - 17) / (dur * 0.3));
        if (k2 > 0) a.line(data.fitR.slice(0, Math.max(2, Math.round(data.fitR.length * easeOut(k2)))), { color: P.amber, width: 2.2, dash: [6, 4] });
        if (k1 > 0.9) a.chip("fitted yield y(t)", a.sx(16), a.sy(4.9), { color: P.blue });
        if (k2 > 0.9) a.chip("forward rate r(t)", a.sx(13), a.sy(6.15), { color: P.amber, bg: "rgba(194,129,10,0.12)" });
        a.note("maturity (years)", (a.L + a.R) / 2, a.B + 30, { align: "center" });
      },
    }),

    /* ================================================ 7. fitting */
    title({ n: 7, title: "Fitting it", tone: "amber", chapter: "Fitting",
      sub: "A mean model — so least squares, not maximum likelihood.",
      say: "Chapter seven. Fitting the model. This is short, and it contains the single most examinable sentence in the Part.", dur: 10 }),

    points({ dur: 32, heading: "His answer, and why it matters", tone: "amber", chapter: "Fitting",
      items: [
        "*What would be a good choice for fitting this model to observed data?*",
        "**“This is a mean model, so using least squares makes sense.”**",
        "A **mean model** specifies the **average** value — here the average yield at each maturity — and says **nothing about how observations scatter** around it.",
        "No distribution means **no likelihood**. So maximum likelihood is not available unless you **add** an error distribution, which the model does not contain.",
      ],
      say: "He asks: what would be a good choice for fitting this model to observed data? And his answer, in full, is: this is a mean model, so using least squares makes sense. Let me unpack that, because by the second half of this course almost everything was fitted by maximum likelihood, and the pull to reach for it here is strong. A mean model specifies the average value of the thing you are modelling — here, the average yield at each maturity — and says nothing whatsoever about how the observed points scatter around that average. No distribution means no density. No density means no likelihood. So maximum likelihood is simply not available, unless you bolt an error distribution on yourself, which is an extra assumption the model does not contain. Least squares needs no such assumption. You will meet exactly one more mean model in this course, and it is CAPM, in Part fifteen." }),

    code({ dur: 30, chapter: "Fitting", heading: "The package, read not written", file: "yield_curve.py",
      body: `import nelson_siegel_svensson as nss

# build a curve from parameters:  beta0, beta1, beta2, tau
yld = nss.NelsonSiegelCurve(4.0, -3.0, -3.0, 2)
t   = np.linspace(0, 30, 100)
plt.plot(t, yld(t))

# or FIT one to observed yields -- note "ols": ordinary least squares
from nelson_siegel_svensson.calibrate import calibrate_ns_ols
yobs = np.array(YCdata.loc["2026-03-03"])
yld  = calibrate_ns_ols(maturities, yobs)[0]

yld(1)            # the fitted yield at 1 year
yld.forward(t)    # the forward rate function`,
      caption: "**The package is `nelson-siegel-svensson`.** The fitting function is called `calibrate_ns_ols` — and `ols` stands for ordinary least squares, confirming the previous slide.",
      say: "The Python package is called nelson siegel svensson. You only have to read this code, never write it, but there are two details he annotates and which are fair game. First, NelsonSiegelCurve takes the parameters in the order beta nought, beta one, beta two, tau, and returns the yield function. Second, and this is the one he circles: the output of calibrate n s o l s is a function. Not an array of parameters — a function. So you write y l d of one to evaluate the fitted yield curve at one year, and y l d dot forward of t to get the forward rate function. And notice the name of that fitting routine. O L S. Ordinary least squares. The library agrees with the previous slide." }),

    points({ dur: 26, heading: "Nelson-Siegel-Svensson", tone: "emerald", chapter: "Fitting",
      items: [
        "Includes an **additional term** and **two more parameters** — a second $\\beta$ and a second decay $\\tau_2$.",
        "**Six** parameters in total, against Nelson-Siegel's four.",
        "The extra term buys **flexibility in the shape**, and in the notes it tracks the **short end** far more closely.",
        "Same package, same approach: `calibrate_nss_ols`.",
      ],
      say: "Finally, an extension, and he flags it as a comment rather than developing it. The Nelson Siegel Svensson model includes an additional term, and two more parameters: a second beta, and a second decay parameter tau two. So six parameters in total, against Nelson Siegel's four. The additional term has the same humped shape as the curvature factor but with its own decay, which lets the model put a second bend in the curve. In practice that buys flexibility, and in the notes the Svensson fit tracks the short end of the curve far more closely than the plain Nelson Siegel fit did. Same package, same philosophy, same least squares: the function is calibrate n s s o l s. If a question asks you what Svensson adds, the answer is one more term, two more parameters, more shape flexibility." }),

    /* ================================================ recap */
    recap({ dur: 40,
      items: [
        "**$(1+r/n)^{nT}$**, and its limit **$e^{rT}$** — continuous compounding is an exact limit, not an approximation.",
        "**Discounting** is compounding backwards: a payment $X$ at time $T$ is worth $Xe^{-rT}$ today, and credit risk only lowers that.",
        "**Zero-coupon** pays par at maturity and nothing else; **coupon bonds** pay periodically. Bills $\\le$ 1y, notes 1–10y, bonds 10–30y; only bills pay no coupon.",
        "**Rates up $\\Rightarrow$ prices down**, because bonds in circulation compete with new issues at the higher rate — and long maturities move most.",
        "The **short rate** $r(t)$ is instantaneous and theoretical; the **yield** $y(T)$ averages it over $[0,T]$; $P(T) = \\text{Par}\\times e^{-Ty(T)}$.",
        "**Nelson-Siegel** has **four** parameters and mixes **three fixed shapes**. It is a **mean model**, so it is fitted by **least squares**.",
      ],
      say: "To recap, six things. One. The compounding formula, one plus r over n to the n T, and its limit, e to the r T. Continuous compounding is an exact limit, not an approximation. Two. Discounting is compounding backwards: a payment X at time T is worth X e to the minus r T today, and credit risk only lowers that further. Three. A zero coupon bond pays the par value at maturity and nothing else; coupon bonds also pay periodically. Bills, a year or less; notes, one to ten years; bonds, ten to thirty. Only bills pay no coupon. Four. Rates up means prices down, because bonds already in circulation have to compete with new issues at the higher rate — and the longer the maturity, the larger the price move. Five. The short rate r of t is instantaneous and theoretical; the yield y of capital T is its average over zero to capital T; and the price is par times e to the minus capital T y of capital T. Six. Nelson Siegel has four parameters and mixes three fixed shapes — level, slope and curvature. It is a mean model, which is why it is fitted by least squares. Those three shapes are also where the next Part begins." }),
  ],
});
