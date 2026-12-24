import { drawing } from '../drawing.mjs';

export default function render() {
  const pen = drawing(20261224);
  const { color: c, p, e, g, scatter, svg } = pen;

  e(286, 268, 188, 22, c.ink);

  g(278, 188, -8, 1, () => {
    p(
      'M-188 -62Q-204 -88 -28 -76Q168 -94 186 -54L170 72Q146 96 -168 82Q-208 74 -188 -62',
      c.espresso,
    );
    p(
      'M-176 -50Q-186 -74 -22 -64Q158 -80 170 -46L156 58Q128 76 -160 64Z',
      c.burgundy,
    );
    p(
      'M-168 -46Q-176 -68 -18 -58Q148 -72 160 -42L148 50Q118 66 -154 56Z',
      c.wine,
    );
    scatter(0, 8, 150, 48, 46, (x, y, i) =>
      e(x, y, 1.4 + (i % 4), 1.1, i % 3 ? c.plum : c.espresso, i * 17),
    );

    e(8, 2, 128, 62, c.gold);
    e(6, -4, 116, 54, c.honey);
    e(2, -10, 100, 44, c.lemon);
    e(-22, -22, 46, 20, c.custard);

    scatter(2, -8, 72, 30, 9, (x, y, i) =>
      g(x, y, i * 28, 1.15, () => {
        p('M-11 -7L9 -9L13 5L3 11L-12 7Z', i % 2 ? c.vanilla : c.custard);
        p('M-9 -6L6 -7L5 3L-8 3Z', c.cream);
      }),
    );
    scatter(8, -2, 64, 24, 8, (x, y, i) =>
      g(x, y, 40 + i * 19, 1, () => {
        p('M-9 -3L7 -4L5 4L-8 3Z', c.ink);
        p('M-7 -2L4 -2L3 2L-6 2Z', c.cobalt);
      }),
    );

    for (const [y, tilt, reach] of [
      [-30, -14, 1.05],
      [-2, -9, 0.98],
      [24, -5, 0.9],
    ]) {
      g(-4, y, tilt, reach, () => {
        p(
          'M-86 4Q-10 -6 62 -8Q108 -12 132 -2Q124 14 70 12Q-8 16 -86 18Z',
          c.porcelain,
        );
        p(
          'M-78 6Q-8 -2 64 -4Q104 -8 124 0Q112 10 62 8Q-6 12 -78 14Z',
          c.cream,
        );
        p('M98 -10Q124 -24 140 2Q122 12 102 4Z', c.peach);
        pen.path('M-40 8Q30 2 96 4', 'none', c.vanilla, 3);
      });
    }
  });

  return svg();
}
