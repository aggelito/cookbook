import { drawing } from '../drawing.mjs';
import { toppings } from '../salads.mjs';

export default function render() {
  const d = drawing(9464);
  const { color: c, p, e, g, scatter, R, svg } = d;
  const { ring } = toppings(d);
  e(280, 209, 207, 119, c.ink);
  e(280, 182, 223, 134, c.cobalt);
  e(280, 180, 214, 125, c.cream);
  e(280, 180, 193, 110, c.cobalt);
  e(280, 180, 187, 105, c.porcelain);
  e(280, 189, 180, 92, c.stew);
  e(280, 190, 171, 83, c.espresso);
  // Lay the accordion on a foreshortened spiral, back slices first.
  const slices = [];
  for (let a = 0.1; a < 10.36; a += 10 / (43 + 11 * a)) {
    const r = 43 + 11 * a;
    slices.push([280 + r * Math.cos(a), 165 + 0.56 * r * Math.sin(a), a]);
  }
  slices.sort((a, b) => a[1] - b[1]);
  for (const [x, y, a] of slices) {
    const angle = Math.atan2(0.56 * Math.sin(a), Math.cos(a)) * 180 / Math.PI;
    g(Math.round(x), Math.round(y), Math.round(angle) + (Math.cos(a) < 0 ? 180 : 0), 1, () => {
      e(0, 0, 40, 23, c.pine);
      e(0, -4, 37, 20, c.parsley);
      e(0, -7, 33, 17, c.leaf);
      e(0, -8, 27, 12, c.custard);
      p('M-24 -10Q0 -24 24 -10Q1 -18 -24 -10', c.cream);
      e(-9, -10, 5, 2, c.leaf, 18);
      e(9, -9, 5, 2, c.leaf, -18);
    });
  }
  scatter(280, 143, 48, 30, 55, (x, y, i) => {
    g(x, y, R() * 180, 1, () => p('M-7 -4L4 -6L8 4L-6 6Z', [c.tomato, c.peach, c.chilli, c.vanilla][i % 4]));
  });
  for (const [x, y, a] of [[239, 124, 26], [281, 122, -42], [311, 148, 32], [267, 158, 9], [252, 145, 62], [326, 132, -20]]) ring(x, y, a, true);
  scatter(279, 153, 111, 63, 72, (x, y, i) => e(x, y, 3, 1.6, i % 6 ? c.cream : c.tomato, R() * 180));
  return svg();
}
