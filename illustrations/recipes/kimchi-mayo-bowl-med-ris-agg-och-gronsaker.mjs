import { drawing } from '../drawing.mjs';
import { toppings } from '../salads.mjs';

export default function render() {
  const d = drawing(8521);
  const { color: c, p, e, path, scatter, R, leaf, g, svg } = d;
  const { rice, cucumber, kimchi } = toppings(d);
  e(280, 304, 92, 28, c.ink);
  p('M67 143Q96 305 280 319Q464 305 493 143Z', c.cobalt);
  path('M88 195C161 331 399 331 472 195', 'none', c.cream, 7);
  e(280, 143, 213, 108, c.ink);
  e(280, 141, 207, 103, c.cream);
  e(280, 143, 194, 94, c.cobalt);
  rice(280, 145, 183, 85);
  for (let i = 0; i < 7; i++) leaf(306 + i * 12, 118 + i * 4, -85 + i * 17, 1.3);
  for (let i = 0; i < 5; i++) cucumber(249 - i * 24, 78 + i * 12, -32, 1.25);
  scatter(172, 165, 40, 24, 25, (x, y, i) => {
    g(x, y, R() * 80 - 12, 1, () => p('M-38 -4L38 -2L32 5L-40 3Z', [c.orange, c.apricot, c.coral][i % 3]));
  });
  scatter(252, 201, 49, 18, 19, (x, y, i) => {
    g(x, y, R() * 160, 1, () => {
      e(0, 2, 13, 8, c.basil);
      e(0, -1, 13, 8, i % 4 ? c.leaf : c.parsley);
      e(-3, -4, 5, 1.6, c.custard);
    });
  });
  for (const [x, y, a] of [[415, 139, 34], [390, 133, -21], [358, 163, 33], [405, 167, -25], [373, 183, -29], [337, 194, 9]])
    kimchi(x, y, a, 1.22);
  path('M374 121Q450 147 395 144T389 165T349 179Q302 172 349 199', 'none', c.salmon, 11);
  p('M202 134Q204 83 259 89C306 59 364 107 348 137Q349 186 267 183Q189 176 202 134', c.porcelain);
  p('M204 126Q220 82 259 89C313 62 364 114 340 142Q314 174 253 171Q192 165 204 126', c.cream);
  e(274, 123, 38, 29, c.orange);
  e(273, 119, 36, 27, c.gold);
  e(261, 105, 11, 4, c.vanilla, -23);
  scatter(290, 139, 127, 65, 53, (x, y, i) => e(x, y, 3, 1.5, i % 3 ? c.ink : c.custard, R() * 170));
  return svg();
}
