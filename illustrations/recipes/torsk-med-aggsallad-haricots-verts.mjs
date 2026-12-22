import { drawing } from '../drawing.mjs';
import { seafood } from '../fish.mjs';

export default function render() {
  const pen = drawing(3516);
  const { color: c, p, e, path, g, scatter, leaf, R, svg } = pen;
  const { wedge, dill } = seafood(pen);
  e(281, 197, 225, 129, c.ink);
  e(281, 185, 228, 132, c.pine);
  e(281, 184, 218, 122, c.cream);
  e(281, 184, 205, 113, c.leaf);
  e(281, 184, 201, 109, c.cobalt);
  for (let i = 0; i < 11; i++)
    g(327 + i * 6, 117 + i * 10, -39 + R() * 23, 1, () => {
      path('M-97 5Q-78 -9 -24 -2T99 0', 'none', c.basil, 14);
      path(
        'M-98 0Q-78 -13 -24 -6T99 -4',
        'none',
        i % 2 ? c.leaf : c.parsley,
        10,
      );
      path(
        'M-71 -11L-40 -10M38 -4L74 -5',
        'none',
        i % 2 ? c.custard : c.leaf,
        2,
      );
    });
  g(232, 196, -15, 1, () => {
    p(
      'M-125 -27L-103 -69Q-55 -81 116 -47L126 -30L118 51Q88 85 -87 69Q-139 61 -125 -27',
      c.caramel,
    );
    p('M-125 -26L117 -35L119 43Q97 73 -83 61Q-136 57 -125 -26', c.peach);
    for (let i = 0; i < 7; i++)
      g(-100 + i * 31, 12 + R() * 8, 0, 1, () =>
        p('M-21 -23L19 -15Q13 23 23 40Q-11 38 -21 -23', c.porcelain),
      );
    p(
      'M-127 -17L-108 -66Q-62 -89 117 -50Q134 -29 107 13Q75 34 -103 13Q-130 11 -127 -17',
      c.cream,
    );
    scatter(0, -29, 113, 36, 19, (a, b, i) =>
      e(a, b, 3, 1.8, c.espresso, i * 33),
    );
    e(-1, -33, 90, 44, c.honey);
    scatter(0, -41, 79, 31, 42, (a, b, i) =>
      g(a, b, i * 41, 1, () => {
        e(0, 0, 19, 14, c.custard);
        p('M-14 -7Q-2 -18 13 -10L16 5L-9 10Z', i % 3 ? c.cream : c.gold);
      }),
    );
    scatter(0, -41, 85, 36, 29, (a, b, i) =>
      e(a, b, i % 3 ? 5 : 7, i % 3 ? 2 : 5, i % 3 ? c.parsley : c.pine, i * 34),
    );
    dill(18, -43, 21, 1.12);
    dill(-11, -37, -59, 0.89);
  });
  wedge(363, 236, -12, 1.1, true);
  return svg();
}
