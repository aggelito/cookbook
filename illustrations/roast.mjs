import { drawing } from './drawing.mjs';

export function kitchen(seed) {
  const art = drawing(seed);
  const { color: c, p, e, g, scatter, R } = art;
  function crumbs(x, y, w, h, n, colors, size = 2) {
    scatter(x, y, w, h, n, (a, b, i) =>
      e(
        Math.round(a),
        Math.round(b),
        size * (0.6 + R()),
        size * 0.58,
        colors[i % colors.length],
        Math.floor(R() * 180),
      ),
    );
  }
  function mash(x, y, angle, k) {
    g(x, y, angle, k, () => {
      p(
        'M-80 14Q-84 -12 -61 -20Q-56 -41 -23 -40Q12 -63 42 -37Q75 -33 76 -9C111 17 64 46 28 42Q-23 59 -65 33Z',
        c.peach,
      );
      p(
        'M-78 7Q-85 -13 -57 -23Q-50 -43 -21 -42Q22 -68 43 -37Q79 -36 72 -8Q99 21 29 33Q-50 47 -78 7',
        c.custard,
      );
      p(
        'M-68 1Q-44 24 31 7Q-9 29 -51 17Q-67 13 -68 1M-53 -17Q-49 -42 -3 -42Q-39 -32 -37 -24Q-20 -9 36 -20Q20 0 -33 -7Z M9 -34Q48 -36 54 -15Q34 -32 9 -34',
        c.cream,
      );
      crumbs(0, -5, 59, 32, 12, [c.caramel, c.ink], 1.4);
    });
  }
  function potato(x, y, angle, k = 1) {
    g(x, y, angle, k, () => {
      p(
        'M-34 -4C-32 -22 18 -34 32 -10C46 13 12 30 -18 20Q-38 14 -34 -4',
        c.beef,
      );
      p('M-34 -6C-24 -28 30 -27 33 -7Q24 17 -17 13Q-35 11 -34 -6', c.gold);
      p(
        'M-34 -6Q-10 -32 25 -15L8 -15Q-22 -13 -24 6Z M13 9L25 -6L31 -5L26 4Z',
        c.crust,
      );
      crumbs(0, -6, 25, 10, 9, [c.beef, c.basil, c.custard]);
    });
  }
  function cup(x, y, k, body, rim, sauce) {
    g(x, y, 0, k, () => {
      p('M-78 0Q-67 71 0 70Q67 70 78 0', c.ink);
      p('M-78 0Q-66 63 -5 62Q48 62 77 0', body);
      e(0, 0, 79, 40, rim);
      e(0, 1, 69, 32, c.ink);
      e(0, 5, 68, 29, sauce);
    });
  }
  function patty(x, y, a, k, feta = false) {
    g(x, y, a, k, () => {
      p(
        'M-73 -3C-73 -50 31 -62 62 -26Q82 -14 69 17Q64 41 13 46Q-64 53 -73 13Z',
        c.espresso,
      );
      p(
        'M-73 -6Q-70 -25 -44 -33Q-31 -48 1 -42C42 -46 78 -27 71 0Q75 16 43 23Q27 38 -6 33Q-28 37 -48 24Q-75 21 -73 -6',
        feta ? c.beef : c.stew,
      );
      p(
        'M-61 -9Q-53 -32 -17 -31L-30 -25L-20 -19Q-44 -21 -61 -9M9 22L37 10L47 13L26 24Z',
        c.roast,
      );
      crumbs(
        0,
        -4,
        64,
        31,
        34,
        [c.espresso, c.roast, c.burgundy, c.caramel],
        3.2,
      );
      if (feta)
        scatter(0, -5, 52, 22, 6, (a, b) =>
          g(Math.round(a), Math.round(b), R() * 90, 1, () =>
            p('M-6 -4L4 -6L8 3L-2 6Z', c.cream),
          ),
        );
    });
  }
  return { ...art, crumbs, mash, potato, cup, patty };
}
