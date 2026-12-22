export function seafood({ color: c, p, e, path, g, scatter, R }) {
  function wedge(x, y, r, k = 1, lemon = false) {
    g(x, y, r, k, () => {
      p('M-54 0Q-45 54 11 47Q47 42 54 0L42 -11Z', lemon ? c.amber : c.pine);
      p('M-54 0L42 -11C38 47 -44 58 -54 0', lemon ? c.gold : c.leaf);
      p('M-49 2L38 -8C31 42 -37 48 -49 2', c.cream);
      p(
        'M-43 5L-9 0L-30 20ZM-26 23L-6 2L-5 28Q-18 29 -26 23M0 27L-2 2L17 19ZM21 16L1 -1L32 -5Z',
        lemon ? c.gold : c.lemon,
      );
    });
  }
  function shrimp(x, y, r, k = 1) {
    g(x, y, r, k, () => {
      p(
        'M30 -8C39 -34 0 -45 -22 -27C-51 -4 -28 40 4 33Q17 31 24 20L36 24L30 13L34 5Q22 4 17 13C-4 30 -14 0 0 -5C10 -10 23 9 30 -8',
        c.tomato,
      );
      p(
        'M29 -12C31 -33 -1 -41 -23 -22C-43 0 -25 32 2 30Q15 29 22 17C-9 37 -22 -8 3 -9Q25 3 29 -12',
        c.salmon,
      );
      p(
        'M-1 -33Q9 -25 4 -9Q20 -25 12 -32ZM-21 -23Q-6 -23 -6 -5Q0 -20 -10 -30ZM-31 -5Q-16 -9 -10 5Q-23 -1 -30 4ZM-25 16Q-17 10 -8 15L-19 23Z',
        c.vanilla,
      );
    });
  }
  function dill(x, y, r, k = 1) {
    g(x, y, r, k, () => {
      for (const a of [-45, -13, 22])
        g(0, 0, a, 1, () => {
          path(
            'M0 0Q4 -22 0 -52M2 -18L-12 -36M2 -22L15 -40M1 -32L-9 -48M1 -37L8 -52',
            'none',
            c.parsley,
            3,
          );
        });
    });
  }
  function friedCod(x, y, r, k) {
    g(x, y, r, k, () => {
      p(
        'M-65 -3Q-58 -27 -36 -21Q-17 -30 1 -21Q24 -28 34 -19Q69 -21 65 6Q60 28 39 22Q14 31 5 24Q-24 34 -33 25Q-65 30 -65 -3',
        c.beef,
      );
      p(
        'M-63 -7Q-52 -26 -35 -20Q-11 -29 2 -19Q32 -25 40 -16Q64 -22 61 4L43 14Q23 24 10 17Q-5 24 -22 16Q-61 24 -63 -7',
        c.crust,
      );
      scatter(0, -4, 55, 17, 28, (a, b, i) =>
        e(a, b, R() * 6 + 2, 3, i % 4 ? c.gold : c.roast, R() * 80),
      );
      p('M43 14L39 0L49 -13Q66 -15 61 5L54 13Z', c.cream);
    });
  }
  return { wedge, shrimp, dill, friedCod };
}
