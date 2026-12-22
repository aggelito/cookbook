import { drawing } from '../drawing.mjs';
import { seafood } from '../fish.mjs';

export default function render() {
  const pen = drawing(438);
  const { color: c, p, e, path, g, scatter, leaf, R, svg } = pen;
  const { wedge, friedCod } = seafood(pen);
  e(280, 195, 234, 132, c.ink);
  e(280, 181, 235, 136, c.cobalt);
  e(280, 181, 218, 123, c.porcelain);
  e(280, 181, 202, 110, c.chilli);
  function baja(x, y, r) {
    g(x, y, r, 1, () => {
      p('M-127 19C-108 -103 78 -107 124 17Q89 93 -105 63Z', c.caramel);
      p('M-124 19C-107 -95 81 -101 120 18L15 51Z', c.gold);
      for (let i = 0; i < 24; i++)
        g(-100 + 8 * i, R() * 25 - 38, R() * 64 - 32, 1, () =>
          p(
            'M-24 13Q-6 -20 20 -15L31 -20Q16 -18 -21 22Z',
            [c.leaf, c.cream, c.custard][i % 3],
          ),
        );
      friedCod(-51, 4, -7, 0.99);
      friedCod(52, 0, 9, 1);
      path(
        'M-99 8Q-89 -35 -74 -17T-39 -16T-2 -12T32 -12T65 -10T99 -2',
        'none',
        c.beef,
        14,
      );
      path(
        'M-99 5Q-89 -38 -74 -20T-39 -19T-2 -15T32 -15T65 -13T99 -5',
        'none',
        c.coral,
        10,
      );
      for (const a of [-65, 10, 78]) {
        e(a, -20, 13, 9, c.basil, -32);
        e(a, -20, 9, 5, c.leaf, -32);
        e(a - 2, -21, 4, 2, c.cream);
      }
      p('M-127 13Q9 44 124 11Q109 78 7 76Q-101 82 -127 13', c.caramel);
      p('M-127 9Q14 39 124 9C108 79 -92 104 -127 9', c.lemon);
      scatter(0, 44, 87, 17, 21, (a, b, i) =>
        e(a, b, 2 + R() * 6, 2, c.crust, i * 14),
      );
    });
  }
  baja(198, 133, -25);
  baja(349, 202, -29);
  wedge(405, 71, 16, 0.91);
  wedge(169, 250, 27, 1);
  return svg();
}
