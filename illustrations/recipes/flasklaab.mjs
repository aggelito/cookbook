import { drawing } from '../drawing.mjs';
import { toppings } from '../salads.mjs';

export default function render() {
  const d = drawing(4986);
  const { color: c, plate, p, g, e, path, scatter, R, leaf, svg } = d;
  const { rice, mince, ring, cucumber } = toppings(d);
  plate();
  rice(314, 143, 103, 54);
  for (const a of [-35, 3, 46, 91]) g(230, 160, a, 1, () => {
    p('M0 0Q-48 38 -82 7Q-129 1 -105 -26Q-121 -57 -80 -60Q-64 -80 -42 -51Z', c.parsley);
    p('M0 0Q-55 14 -75 -6Q-116 -6 -92 -29Q-98 -52 -77 -50Q-58 -64 -41 -37Z', c.leaf);
    p('M0 0L-50 -18L-89 -41L-48 -25L-41 -42L-39 -22Z', c.vanilla);
  });
  mince(239, 183, 107, 59, 132);
  scatter(233, 178, 90, 45, 10, (x, y) => ring(x, y, R() * 130));
  for (const [x, y, a] of [[145, 169, -55], [249, 156, 18], [212, 219, 171], [270, 209, 42]]) {
    g(x, y, a, 1, () => {
      path('M-24 4Q-4 -28 27 3', 'none', c.plum, 9);
      path('M-24 4Q-4 -28 27 3', 'none', c.peach, 4);
    });
  }
  for (const a of [-128, -66, -8, 58, 181]) leaf(219, 165, a, 0.98);
  scatter(230, 178, 95, 56, 57, (x, y, i) => e(x, y, 2.8, 1.6, i % 4 ? c.custard : c.pepper, R() * 160));
  for (let i = 0; i < 4; i++) cucumber(406 - i * 7, 147 + i * 20, -35, 1.12);
  for (let i = 0; i < 4; i++) g(330 - i * 18, 204 + i * 6, i * 12 - 23, 1, () => {
    p('M-48 33Q-14 12 23 -19Q42 -24 42 0Q36 47 -48 33', c.pine);
    p('M-48 29Q-12 8 21 -20Q42 -24 38 0Q23 38 -48 29', c.leaf);
    p('M-41 27Q-4 8 19 -17Q33 -18 27 -3Q14 23 -41 27', c.custard);
  });
  return svg();
}
