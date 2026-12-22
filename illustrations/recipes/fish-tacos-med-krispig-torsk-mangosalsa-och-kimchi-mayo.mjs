import { drawing } from '../drawing.mjs';
import { seafood } from '../fish.mjs';

export default function render() {
  const pen = drawing(7631);
  const { color: c, p, e, g, scatter, herb, leaf, R, svg } = pen;
  const { wedge, friedCod } = seafood(pen);
  function openTaco(x, y, r, k) {
    g(x, y, r, k, () => {
      e(0, 8, 147, 98, c.roast);
      e(0, 1, 148, 99, c.peach);
      e(0, -2, 143, 96, c.vanilla);
      scatter(0, 0, 135, 90, 54, (a, b) =>
        e(a, b, 2 + R() * 8, 3, c.caramel, R() * 35),
      );
      for (let i = 0; i < 14; i++) {
        const t = (i * Math.PI) / 7;
        leaf(65 * Math.cos(t), 26 * Math.sin(t), (i * 180) / 7 + 31, 0.9);
      }
      friedCod(-39, -26, -13, 1.14);
      friedCod(43, 19, -7, 1.23);
      scatter(0, -9, 93, 43, 33, (a, b, j) =>
        g(a, b, j * 61, j % 3 ? 1 : 0.64, () => {
          p('M-12 -7L8 -10L13 7L-8 12Z', j % 3 ? c.orange : c.plum);
          p('M-12 -7L8 -10L10 3L-9 7Z', j % 3 ? c.lemon : c.peach);
        }),
      );
      p(
        'M-71 21Q-80 5 -51 3Q-23 -1 -26 -12Q-1 -37 36 -20Q74 -14 48 4Q40 13 12 10Q-3 32 -28 24Q-64 39 -71 21',
        c.coral,
      );
      p(
        'M-65 17Q-63 7 -39 8Q-9 4 -9 -12Q13 -26 38 -14Q11 -15 1 4Q-4 16 -65 17',
        c.peach,
      );
      for (const [a, b] of [
        [-60, -29],
        [42, 26],
        [76, -16],
        [-13, 2],
      ]) {
        herb(a, b, 24);
        e(a + 15, b - 4, 7, 4, c.pepper, 40);
      }
    });
  }
  openTaco(193, 140, -17, 0.99);
  openTaco(361, 213, 15, 1.09);
  wedge(141, 248, 23, 1.2);
  wedge(374, 84, -14, 0.95);
  return svg();
}
