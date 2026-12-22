export function ingredients({ color: c, e, p, g, scatter, R }) {
  const rice = (x, y, w, h) => {
    e(x, y, w, h, c.porcelain);
    scatter(x, y, w, h, Math.round((w * h) / 27), (a, b, i) =>
      e(a, b, 8, 3.8, i % 5 ? c.cream : c.peach, R() * 165),
    );
  };
  const lime = (x, y, a, k = 1) =>
    g(x, y, a, k, () => {
      p('M-54 0C-46 66 44 66 54 0Z', c.pine);
      p('M-54 0Q0 -18 54 0C44 53 -45 53 -54 0', c.leaf);
      p('M-49 0Q0 -12 49 0C39 46 -39 46 -49 0', c.vanilla);
      p(
        'M-44 1L-9 -1L-31 19Q-42 12 -44 1M-26 22L-4 2L-2 30Q-15 30 -26 22M3 30L2 1L25 23Q17 30 3 30M29 20L8 0L44 1Q42 11 29 20',
        c.leaf,
      );
    });
  const bread = (x, y, a, k) =>
    g(x, y, a, k, () => {
      p(
        'M-83 -6C-91 -56 75 -67 85 -12L80 26Q71 48 -66 43Q-85 39 -83 -6',
        c.stew,
      );
      p(
        'M-83 -6C-92 -60 87 -69 85 -10L77 13Q71 32 -68 30Q-84 30 -83 -6',
        c.crust,
      );
      p(
        'M-74 -8C-73 -51 79 -58 75 -9L68 10Q54 24 -61 22Q-77 20 -74 -8',
        c.custard,
      );
      scatter(0, -7, 63, 22, 22, (a, b, i) =>
        e(
          a,
          b,
          2 + R() * 5,
          2 + R() * 3,
          i % 3 ? c.peach : c.caramel,
          R() * 55 - 30,
        ),
      );
    });
  const ribbons = (spots, pepper = false) => {
    for (const [x, y, a, k = 1] of spots)
      g(x, y, a, k, () => {
        p(
          'M-47 4Q-31 -26 3 -12Q28 -3 44 -15L48 6Q29 24 1 11T-38 17Z',
          pepper ? c.tomatoShade : c.espresso,
        );
        p(
          'M-47 4Q-31 -26 3 -12Q28 -3 44 -15L41 -1C9 19 -12 -20 -45 9Z',
          pepper ? c.tomato : c.roast,
        );
        p(
          'M-36 -1Q-23 -17 0 -9L-4 -5Q-16 -9 -36 -1',
          pepper ? c.melon : c.copper,
        );
      });
  };
  const nuts = (x, y, w, h, n) =>
    scatter(x, y, w, h, n, (a, b) =>
      g(a, b, 180 * R(), 0.6 + R() * 0.6, () => {
        p('M-11 0Q-7 -10 8 -6Q16 1 6 6Q-10 9 -11 0', c.roast);
        e(-1, -2, 9, 5, c.honey);
        e(-3, -4, 5, 2, c.vanilla, 9);
      }),
    );
  const dice = (x, y, a, k, side, top, light) =>
    g(x, y, a, k, () => {
      p('M-23 -11L5 -22L24 -10L20 12L-7 21L-24 10Z', side);
      p('M-23 -11L5 -22L24 -10L-6 1Z', top);
      p('M-23 -11L-6 1L-7 21L-24 10Z', light);
    });
  const flecks = (x, y, w, h, n, shade) =>
    scatter(x, y, w, h, n, (a, b) =>
      e(a, b, 1.4 + R() * 2, 1.6, shade, R() * 180),
    );
  return { rice, lime, bread, ribbons, nuts, dice, flecks };
}
