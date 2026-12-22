import { kitchen } from '../roast.mjs';

export default function render() {
  const { color: c, svg, p, e, g, path, mash, patty, crumbs } = kitchen(44932);
  e(281, 197, 225, 129, c.ink);
  e(281, 185, 228, 129, c.pine);
  e(281, 184, 218, 122, c.cream);
  e(281, 183, 195, 108, c.pine);
  e(281, 183, 191, 104, c.porcelain);
  for (let i = 0; i < 6; i++)
    g(327 + i * 10, 107 + i * 8, i % 2 ? 14 : -6, 1, () => {
      path('M-68 1Q-20 -14 57 2', 'none', c.pine, 13);
      path('M-66 -2Q-22 -15 54 -1', 'none', c.leaf, 6);
    });
  for (const [x, y, a] of [
    [387, 134, 25],
    [378, 151, 35],
    [406, 162, 28],
  ])
    g(x, y, a, 1, () => {
      p('M-51 -7L43 -13Q56 -5 43 9L-55 5', c.orange);
      p('M-46 -7L43 -13L40 -6L-27 -1', c.honey);
    });
  mash(203, 137, -13, 1.08);
  p(
    'M129 201C156 175 289 195 327 167Q441 143 442 200Q454 251 330 270Q157 305 129 201',
    c.roast,
  );
  patty(352, 190, -12, 0.94);
  patty(243, 222, 10, 1.03);
  for (const [x, y, a] of [
    [349, 174, 10],
    [359, 182, -16],
    [325, 203, 32],
    [245, 195, -10],
    [231, 211, 12],
    [263, 220, -25],
    [198, 251, -9],
  ])
    g(x, y, a, 1, () => {
      path('M-39 -2C-6 34 48 10 34 -3Q27 -13 8 -6', 'none', c.caramel, 9);
      path('M-39 -4Q-9 24 24 5', 'none', c.peach, 3);
    });
  crumbs(290, 209, 135, 49, 26, [c.espresso, c.caramel]);
  return svg();
}
