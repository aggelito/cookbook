import { drawing } from '../drawing.mjs';
export default function render() {
  const { color, p, e, g, scatter, leaf, R, svg } = drawing(24);
  e(265, 217, 204, 106, color.cobalt);
  e(265, 212, 198, 100, color.cream);
  e(265, 216, 169, 78, color.porcelain);
  leaf(357, 92, -8, 1.9);
  leaf(356, 91, 47, 1.5);
  leaf(356, 90, -70, 1.1);
  function lemon(x, y, r, k) {
    g(x, y, r, k, () => {
      p('M-114 -2Q-101 70 -15 75Q74 83 110 11L119 -2Z', color.orange);
      p('M-119 -4Q-99 66 -16 67Q80 66 119 -4Z', color.gold);
      p(
        'M-121 -4C-101 -13 -88 -57 0 -54Q77 -55 122 -4Q81 47 0 47Q-81 45 -121 -4',
        color.lemon,
      );
      e(0, -4, 97, 43, color.cream);
      e(0, -4, 88, 37, color.custard);
      e(-8, -8, 77, 30, color.vanilla);
      scatter(0, -6, 57, 20, 15, (a, b, j) =>
        e(a, b, j % 2 ? 6 : 3, 2, j % 3 ? color.gold : color.cream, R() * 170),
      );
      e(-53, 38, 12, 3, color.lemon, 23);
    });
  }
  lemon(257, 99, -8, 0.87);
  lemon(166, 201, 14, 0.91);
  lemon(391, 198, -22, 0.94);
  g(348, 314, -9, 1, () => {
    e(0, 0, 36, 19, color.ink);
    e(0, -3, 32, 14, color.cobalt);
    e(-7, -8, 18, 3, color.cream);
    p('M27 -4L154 -9Q173 0 154 7L27 3Z', color.ink);
  });
  leaf(89, 105, 208, 1.15);
  leaf(89, 105, 120, 0.8);
  return svg();
}
