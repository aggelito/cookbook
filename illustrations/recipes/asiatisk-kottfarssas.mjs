import { drawing } from '../drawing.mjs';
import { toppings } from '../salads.mjs';

export default function render() {
  const d = drawing(7182);
  const { color: c, e, p, path, g, scatter, herb, R, svg } = d;
  const { rice, mince, ring } = toppings(d);
  // Lacquer bowl, with the chopsticks resting along the far rim.
  p('M162 132L497 19L502 32L163 138M176 130L530 45L532 58L177 136', c.ink);
  e(260, 311, 85, 24, c.ink);
  p('M60 148Q84 319 260 320Q437 318 460 148Z', c.wine);
  p('M66 158Q103 305 260 305Q417 305 454 158Z', c.tomatoShade);
  path('M96 214C154 310 365 310 424 214', 'none', c.honey, 6);
  e(260, 148, 200, 104, c.ink);
  e(260, 148, 189, 94, c.plum);
  rice(193, 139, 103, 70);
  e(338, 133, 95, 61, c.custard);
  scatter(345, 122, 64, 49, 48, (x, y, i) => {
    g(x, y, R() * 125 - 60, 1, () =>
      p('M-38 -5Q-14 4 2 -6L40 -1L12 4Q-24 13 -38 -5', [c.cream, c.orange, c.vanilla, c.honey][i % 4]));
  });
  scatter(352, 116, 64, 38, 28, (x, y) => e(x, y, 3, 1.6, c.caramel, R() * 120));
  mince(250, 174, 123, 51, 142, true);
  scatter(253, 166, 105, 39, 14, (x, y) => ring(x, y, R() * 150));
  for (const [x, y] of [[214, 149], [250, 130], [299, 174], [180, 192]]) {
    g(x, y, 15, 1.4, () => { herb(0, 0, 5); herb(11, -9, 20); herb(-7, -13, -22); });
  }
  return svg();
}
