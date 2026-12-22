import { drawing } from '../drawing.mjs';
import { toppings } from '../salads.mjs';

export default function render() {
  const d = drawing(43023);
  const { color: c, p, e, g, scatter, herb, R, svg } = d;
  const { mince, ring, rice } = toppings(d);
  // Three filled heart lettuce leaves on a long serving platter.
  e(281, 215, 251, 111, c.ink);
  e(280, 204, 253, 113, c.cobalt);
  e(280, 204, 243, 103, c.cream);
  e(280, 207, 223, 87, c.porcelain);
  rice(335, 114, 89, 55);
  for (const [x, y, a] of [[158, 158, 29], [301, 172, -18], [242, 240, 2]]) {
    g(x, y, a, 1, () => {
      p('M-110 -6Q-122 -39 -92 -41Q-90 -75 -51 -60Q-26 -80 2 -49Q21 -60 49 -38L111 -6L106 14Q20 78 -58 51Q-113 55 -98 17Q-132 12 -110 -6', c.pine);
      p('M-104 -11Q-120 -37 -83 -37Q-83 -67 -49 -53Q-24 -69 -6 -43Q17 -53 44 -34L107 -5L69 25L-75 31Z', c.leaf);
      mince(-8, -9, 77, 34, 64);
      scatter(-12, -13, 69, 28, 8, (u, v, j) => {
        herb(u, v, j * 31);
        p(`M${u + 6} ${v - 5}l12 -4 3 8 -11 4Z`, c.tomato);
      });
      ring(-43, -9, 33);
      ring(10, -27, -32);
      scatter(-6, -7, 76, 24, 21, (u, v) => e(u, v, 3, 1.5, c.custard, R() * 110));
      p('M-104 -5Q-71 -9 -51 17Q-32 6 -4 24Q53 28 110 -6L106 14Q13 70 -53 46Q-102 48 -104 -5', c.parsley);
      p('M106 4Q27 61 -80 20Q-2 37 25 27L16 17L42 25Z', c.leaf);
      p('M108 0Q52 42 -26 36Q30 34 92 3Z', c.vanilla);
    });
  }
  g(421, 229, -31, 1, () => {
    p('M-60 -12Q-48 54 17 42Q55 34 60 -12Z', c.pine);
    p('M-60 -12Q0 77 60 -12Z', c.leaf);
    p('M-55 -12Q0 59 55 -12Z', c.vanilla);
    p('M-45 -8L-8 -8L-23 9ZM-17 12L0 -7L14 12Q0 18 -17 12M9 -8L45 -8L20 9Z', c.leaf);
  });
  return svg();
}
