/* The actual figures from the lecture scans, cropped out of the pages they
   appear on. Section 2 hands you a real page from the notes, so where the
   lecture is available the real plot is what belongs on the practice page.
   Lectures 1–8 were never uploaded, so Parts 1–4 have no scan here and fall
   back to the redrawn version in notes_figs.js. */

import n1_density4 from "@/assets/notes/n1_density4.jpg";
import n2_poisson from "@/assets/notes/n2_poisson.jpg";
import n4_qq from "@/assets/notes/n4_qq.jpg";
import n7_loglik from "@/assets/notes/n7_loglik.jpg";
import n10_pareto from "@/assets/notes/n10_pareto.jpg";
import n21_leverage from "@/assets/notes/n21_leverage.jpg";
import x1_overfit from "@/assets/notes/x1_overfit.jpg";
import x2_smile from "@/assets/notes/x2_smile.jpg";
import x3_merton from "@/assets/notes/x3_merton.jpg";
import x4_prices from "@/assets/notes/x4_prices.jpg";

export const NOTES_SHOTS = {
  n1_density4: {
    src: n1_density4,
    from: "Part 10: Model Selection, page 9 of 17 — Lecture 16, 29 October",
    max: 600,
  },
  n2_poisson: {
    src: n2_poisson,
    from: "Part 6: The Poisson Process, page 10 of 14 — Lecture 10, 1 October",
    max: 480,
  },
  n4_qq: {
    src: n4_qq,
    from: "Part 7: Mean Models, page 17 of 23 — Lecture 11, 6 October",
    max: 460,
  },
  n7_loglik: {
    src: n7_loglik,
    from: "Part 9: Properties of MLEs, page 3 of 24 — Lecture 13, 20 October",
    max: 520,
  },
  n10_pareto: {
    src: n10_pareto,
    from: "Part 11: The DEJD Model, page 6 of 14 — Lecture 18, 10 November",
    max: 540,
  },
  n21_leverage: {
    src: n21_leverage,
    from: "Part 5: Leverage Effect, page 26 of 28 — Lecture 9, 24 September",
    max: 440,
  },
  x1_overfit: {
    src: x1_overfit,
    from: "Part 10: Model Selection, page 12 of 17 — Lecture 17, 5 November",
    max: 540,
  },
  x2_smile: {
    src: x2_smile,
    from: "Part 7: Mean Models, page 22 of 23 — Lecture 11, 6 October",
    max: 580,
  },
  x3_merton: {
    src: x3_merton,
    from: "Part 7: Mean Models, page 21 of 23 — Lecture 11, 6 October",
    max: 540,
  },
  x4_prices: {
    src: x4_prices,
    from: "Part 7: Mean Models, page 11 of 23 — Lecture 11, 6 October",
    max: 500,
  },
};
