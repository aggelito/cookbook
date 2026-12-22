import { drawing } from '../drawing.mjs';
import { ingredients } from '../stews.mjs';

export default function render() {
  const d = drawing(6713);
  const { color: c, e, p, g, R, scatter, leaf, herb, svg } = d;
  const { lime, ribbons, flecks } = ingredients(d);

  for (const a of [-46, -37])
    g(373, 232, a, 0.94, () => {
      p('M-45 -12L219 -7L219 7L-45 12', c.pine);
      p('M-45 -12L219 -7L219 0L-45 2', c.leaf);
      p('M-45 -12L104 -8L26 0L78 7L-45 12', c.custard);
    });
  e(240, 304, 89, 29, c.ink);
  e(240, 298, 86, 24, c.cobalt);
  p('M49 130Q89 313 242 314Q393 305 431 130', c.ink);
  p('M58 132Q109 303 242 304Q380 296 422 132', c.porcelain);
  for (let i = -5; i <= 5; i++)
    g(240 + 26 * i, 295 - i * i * 1.65, -i * 6, 1, () => {
      p('M0 0Q-21 -31 0 -59Q21 -31 0 0', c.cobalt);
      e(0, -30, 3, 14, c.cream);
    });
  e(240, 132, 192, 106, c.ink);
  e(240, 132, 185, 99, c.cobalt);
  e(240, 132, 179, 93, c.cream);
  e(240, 136, 167, 84, c.crust);
  e(240, 142, 162, 77, c.peach);
  ribbons([
    [135, 127, -22],
    [205, 101, 32],
    [302, 103, 7],
    [335, 150, -30],
    [217, 152, -16],
    [274, 185, 9],
    [157, 175, 25, 0.75],
  ]);
  ribbons(
    [
      [167, 150, 32, 0.87],
      [273, 128, -23],
      [231, 191, 20, 0.75],
      [349, 130, 39, 0.63],
    ],
    true,
  );
  for (const [x, y, a] of [
    [145, 110, -32],
    [269, 87, 9],
    [310, 162, -26],
    [196, 170, 26],
  ])
    g(x, y, a, 1, () => {
      p('M-52 -7Q-12 40 49 -6Q9 -22 -52 -7', c.pine);
      p('M-52 -7Q-12 30 49 -6Q9 -22 -52 -7', c.leaf);
      for (let i = -1; i <= 1; i++) e(i * 19, -2 - i * i, 6, 5, c.custard);
    });
  scatter(238, 139, 134, 59, 24, (x, y) => {
    e(x, y, 9, 6, c.parsley, -20);
    e(x, y, 5, 3, c.custard, -20);
  });
  scatter(224, 131, 69, 37, 17, (x, y) => herb(x, y, R() * 90));
  flecks(240, 134, 132, 57, 38, c.tomato);
  lime(415, 270, 18, 1.25);
  lime(469, 264, -41, 1.03);
  return svg();
}
