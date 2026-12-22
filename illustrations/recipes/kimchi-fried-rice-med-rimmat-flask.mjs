import { drawing } from '../drawing.mjs';
import { toppings } from '../salads.mjs';

export default function render() {
  const d = drawing(3573);
  const { color: c, p, e, g, scatter, R, svg } = d;
  const { kimchi, ring } = toppings(d);
  // Black stoneware and a long brass spoon.
  p('M328 127L501 18Q525 6 530 27Q532 38 513 45L339 139Z', c.caramel);
  p('M344 121L501 18Q525 6 528 25L351 127Z', c.gold);
  e(259, 294, 120, 35, c.ink);
  p('M53 164Q65 309 259 315Q453 309 465 164Z', c.ink);
  p('M74 197Q100 295 251 298Q122 283 74 197', c.cobalt);
  e(259, 163, 206, 117, c.ink);
  e(259, 161, 197, 109, c.plum);
  e(259, 165, 190, 104, c.ink);
  e(259, 163, 179, 97, c.beef);
  e(259, 153, 170, 94, c.tomato);
  scatter(260, 157, 172, 92, 320, (x, y, i) =>
    e(x, y, 7, 3.2, [c.copper, c.honey, c.chilli, c.coral][i % 4], R() * 170));
  for (const [x, y, a] of [[144, 125, -27], [196, 209, 34], [389, 182, -47], [318, 95, 12], [308, 219, -20]])
    kimchi(x, y, a, 1.16);
  for (const [x, y, a] of [[143, 180, 34], [182, 91, -40], [361, 122, 34], [350, 201, -17], [257, 230, 15], [121, 152, -20]]) {
    g(x, y, a, 1, () => {
      p('M-21 -10L5 -12L20 -6L16 13L-23 9Z', c.espresso);
      p('M-21 -10L3 -15L20 -6L15 7L-24 3Z', c.bacon);
      p('M-22 -6L3 -10L19 -3L17 2L2 -3L-23 -1Z', c.peach);
    });
  }
  g(246, 139, -13, 1, () => {
    const white = 'M-95 4Q-99 -27 -70 -31C-66 -65 -21 -52 1 -62Q39 -70 54 -44Q106 -44 95 -9Q121 31 66 40C47 66 14 49 -6 58Q-45 67 -62 43Q-104 42 -95 4';
    p(white, c.caramel);
    g(0, -4, 0, 0.97, () => p(white, c.cream));
    e(8, 0, 46, 34, c.orange);
    e(7, -5, 44, 32, c.gold);
    e(-11, -21, 14, 5, c.vanilla, -14);
  });
  scatter(280, 164, 146, 78, 20, (x, y) => {
    if (Math.hypot(x - 250, y - 135) > 47) ring(x, y, R() * 150);
  });
  scatter(260, 168, 161, 84, 55, (x, y) => e(x, y, 3.5, 1.6, c.vanilla, R() * 180));
  return svg();
}
