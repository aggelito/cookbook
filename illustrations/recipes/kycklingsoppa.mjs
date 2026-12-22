import { drawing } from '../drawing.mjs';
import { ingredients } from '../stews.mjs';

export default function render() {
  const d = drawing(332);
  const { color: c, e, p, g, R, scatter, leaf, herb, svg } = d;
  const { dice, flecks } = ingredients(d);

  e(278, 237, 220, 101, c.cobalt);
  e(278, 232, 215, 95, c.porcelain);
  e(278, 232, 183, 75, c.cream);
  p('M96 143Q117 305 279 306Q442 301 460 143', c.pine);
  p('M102 143Q134 295 267 294Q388 294 450 143', c.parsley);
  for (let i = -5; i <= 5; i++)
    e(276 + 26 * i, 268 - i * i * 1.6, 6, 14, c.vanilla, -5 * i);
  e(278, 142, 182, 105, c.pine);
  e(278, 142, 173, 97, c.cream);
  e(278, 143, 161, 87, c.crust);
  e(278, 150, 155, 79, c.gold);
  scatter(278, 149, 140, 69, 47, (x, y, i) =>
    e(x, y, 3 + R() * 7, 4, i % 2 ? c.honey : c.lemon),
  );
  for (let i = -2; i <= 2; i++)
    for (let j = -3; j <= 3; j++) {
      if (Math.abs(i * j) > 4) continue;
      const x = 267 + j * 38 + R() * 23,
        y = 137 + i * 28 + R() * 21;
      const colors = [
        [c.crust, c.cream, c.peach],
        [c.roast, c.orange, c.tomato],
        [c.caramel, c.vanilla, c.custard],
        [c.basil, c.leaf, c.parsley],
      ][Math.floor(R() * 4)];
      dice(x, y, R() * 80 - 40, 0.48 + R() * 0.33, ...colors);
    }
  scatter(276, 151, 135, 63, 12, (x, y) => herb(x, y, R() * 150));
  flecks(278, 148, 136, 68, 25, c.stew);
  g(391, 300, -40, 1, () => {
    p('M0 -8L158 -14Q185 -3 159 8L0 4', c.ink);
    e(0, 0, 46, 23, c.ink);
    e(1, -5, 43, 20, c.cobalt);
    p('M-36 -6Q-25 -30 20 -19Q-20 -17 -36 -6M35 -9L159 -14L163 -10Z', c.cream);
  });
  return svg();
}
