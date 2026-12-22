import { drawing } from '../drawing.mjs';
import { ingredients } from '../stews.mjs';

export default function render() {
  const d = drawing(913);
  const { color: c, e, p, g, R, scatter, svg } = d;
  const { bread, flecks } = ingredients(d);

  e(278, 198, 229, 126, c.ink, -6);
  e(278, 189, 230, 127, c.stew, -6);
  e(278, 188, 221, 117, c.copper, -6);
  e(278, 189, 211, 109, c.cream, -6);
  e(278, 191, 181, 92, c.porcelain, -6);
  bread(351, 156, 22, 1.27);
  bread(216, 209, 14, 1.35);
  p(
    'M121 183Q133 123 220 145Q316 76 414 138Q459 195 333 213Q268 255 185 233Z',
    c.wine,
  );
  for (const [x, y, a, k] of [
    [288, 115, -24, 0.96],
    [357, 123, 14, 0.91],
    [207, 150, 26, 0.92],
    [394, 165, -15, 0.82],
    [155, 181, -32, 0.86],
    [264, 170, -16, 1.07],
    [325, 180, 28, 0.98],
    [218, 205, 22, 1],
    [286, 216, -8, 0.76],
  ])
    g(x, y, a, k, () => {
      p('M-42 -13Q-32 -36 -5 -33L32 -26L42 9L25 32L-25 23L-40 12Z', c.espresso);
      p('M-42 -13Q-32 -36 -5 -33L32 -26L42 9L3 15L-36 3Z', c.stew);
      p('M-42 -13L-23 -30L8 -32L28 -20L-13 0Z', c.roast);
      p('M-20 1L11 -22L21 -19L-5 -3M-34 -11L-15 -28L0 -27Z', c.beef);
      p('M-26 -21L-9 -29L6 -28Z', c.copper);
      scatter(0, -10, 26, 17, 5, (x, y) => e(x, y, 4, 3, c.ink, R() * 180));
    });
  for (const [x, y, a] of [
    [149, 146, 23],
    [343, 200, -10],
    [245, 119, -22],
  ])
    g(x, y, a, 0.76, () => {
      p('M-23 9Q-19 -17 24 -17Q26 26 -23 9', c.honey);
      p('M-23 9Q-19 -17 24 -17Q5 7 -23 9', c.vanilla);
    });
  flecks(276, 168, 155, 69, 55, c.ink);
  scatter(428, 279, 42, 26, 9, (x, y) => {
    e(x, y, 6, 6, c.ink);
    e(x - 2, y - 2, 2, 2, c.plum);
  });
  return svg();
}
