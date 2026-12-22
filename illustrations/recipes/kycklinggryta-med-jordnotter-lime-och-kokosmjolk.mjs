import { drawing } from '../drawing.mjs';
import { ingredients } from '../stews.mjs';

export default function render() {
  const d = drawing(954);
  const { color: c, e, p, g, R, scatter, svg } = d;
  const { rice, lime, nuts } = ingredients(d);

  g(280, 185, 6, 1, () => {
    e(0, 15, 234, 130, c.ink);
    e(0, 4, 237, 131, c.cobalt);
    e(0, 2, 225, 122, c.cream);
    e(0, 2, 203, 106, c.cobalt);
    e(0, 2, 196, 100, c.peach);
    e(-55, 4, 134, 91, c.crust);
    e(-59, 0, 128, 85, c.honey);
    rice(104, -9, 74, 77);
    rice(83, -34, 70, 55);
    for (const [x, y, a, k] of [
      [-124, -29, -30, 0.9],
      [-52, -54, 17, 0.81],
      [5, -29, -12, 0.87],
      [-84, 1, 17, 1],
      [-141, 27, 41, 0.75],
      [-13, 17, -23, 1],
      [-73, 57, 9, 0.8],
      [31, 53, -15, 0.69],
    ])
      g(x, y, a, k, () => {
        p('M-40 3Q-37 -29 -9 -24Q29 -38 39 -6Q48 20 17 25L-26 20Z', c.beef);
        p('M-40 3Q-37 -29 -9 -24Q29 -38 39 -6Q14 21 -34 11', c.copper);
        p('M-34 4Q-26 -34 24 -19L-5 -12L-17 1Z', c.vanilla);
        p('M-9 5Q5 -17 29 -15L8 -6Z', c.roast);
      });
    nuts(-60, -8, 97, 68, 31);
    scatter(-39, -4, 105, 64, 24, (x, y) =>
      e(x, y, 6, 1.5, c.basil, 180 * R()),
    );
  });
  lime(126, 241, 26, 1.27);
  nuts(93, 303, 46, 16, 6);
  return svg();
}
