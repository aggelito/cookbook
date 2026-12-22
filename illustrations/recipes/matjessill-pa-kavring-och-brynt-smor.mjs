import { drawing } from '../drawing.mjs';
import { seafood } from '../fish.mjs';

export default function render() {
  const pen = drawing(1947);
  const { color: c, p, e, g, plate, scatter, R, svg } = pen;
  const { dill } = seafood(pen);
  plate();
  g(271, 183, -12, 1, () => {
    p(
      'M-159 -64Q-143 -87 15 -76Q168 -92 165 -52L152 78Q138 96 -148 85Q-174 82 -159 -64',
      c.espresso,
    );
    p(
      'M-160 -52Q-172 -87 -40 -78Q179 -93 164 -50L151 47Q121 69 -158 54Z',
      c.roast,
    );
    p(
      'M-156 -52Q-163 -83 -37 -72Q175 -86 158 -49L145 44Q104 63 -154 48Z',
      c.stew,
    );
    scatter(0, 68, 146, 12, 53, (a, b, i) =>
      e(a, b, 1 + R() * 5, 2, c.plum, i * 24),
    );
    scatter(0, -12, 155, 64, 88, (a, b, i) =>
      e(a, b, 2 + R() * 6, 3, i % 3 ? c.espresso : c.copper, i * 26),
    );
    for (let i = 0; i < 5; i++)
      g(-114 + i * 55, -12 + R() * 12, 12 + R() * 14, 1, () => {
        p('M-28 -44L18 -52Q34 -44 29 -15L21 48Q-12 60 -34 48Z', c.burgundy);
        p('M-28 -46L17 -58L28 -49L20 37Q-4 49 -34 33Z', c.bacon);
        p('M-28 -46L17 -58Q3 -15 12 35Q-5 42 -34 31Z', c.cobalt);
        p('M-28 -46L-2 -51Q-20 -21 -13 26L-34 31Z', c.ink);
        p(
          'M-19 -41L6 -46L-14 -34L-7 -26L7 -32L-9 -16L-17 -24ZM-14 -8L4 -16L-10 2L5 7L-12 18Z',
          c.porcelain,
        );
      });
    scatter(0, -9, 140, 51, 43, (a, b, i) =>
      g(a, b, 62 * i, 0.85, () =>
        p('M-7 -5L5 -6L8 4L-4 6Z', i % 3 ? c.plum : c.peach),
      ),
    );
    for (const [x, y] of [
      [-102, -27],
      [-51, 17],
      [1, -28],
      [57, 8],
      [110, -19],
    ])
      g(x, y, 0, 1, () => {
        e(0, 1, 29, 18, c.amber);
        p(
          'M-29 0C-24 -25 6 -19 6 -39C12 -19 30 -21 29 1C26 21 -34 21 -29 0',
          c.lemon,
        );
        p('M-23 -1Q-22 -13 6 -24Q-6 -16 -12 0Z', c.cream);
      });
    scatter(0, -10, 135, 49, 39, (a, b, i) =>
      e(a, b, 7, 2.4, i % 4 ? c.pine : c.honey, i * 37),
    );
    dill(-63, -14, -19, 1.3);
    dill(79, -3, 41, 1.1);
    dill(15, -40, 4, 0.91);
  });
  return svg();
}
