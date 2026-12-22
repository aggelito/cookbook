import { drawing } from '../drawing.mjs';

export default function render() {
  const { color: c, path, p, e, g, scatter, R, svg } = drawing(1213871);
  e(273, 269, 192, 43, c.peach);
  p('M118 139Q123 287 250 286Q394 290 400 139Z', c.ink);
  p('M123 139Q132 273 252 278Q382 278 394 139Z', c.tomato);
  p('M144 168Q153 251 227 263L211 181Z', c.coral);
  e(259, 138, 144, 82, c.ink);
  e(259, 137, 138, 76, c.cream);
  e(259, 141, 127, 66, c.peach);
  e(259, 137, 125, 62, c.porcelain);
  path(
    'M165 142C217 80 385 131 315 156Q252 191 202 151Q207 132 256 134',
    'none',
    c.cream,
    13,
  );
  scatter(254, 138, 106, 55, 77, (x, y, i) =>
    e(
      x,
      y,
      i % 3 ? 6 : 3,
      2 + R() * 2,
      [c.leaf, c.caramel, c.basil, c.crust, c.gold][i % 5],
      R() * 180,
    ),
  );
  for (let [x, y, a] of [
    [390, 118, -19],
    [440, 148, 34],
    [439, 203, 62],
    [384, 239, 10],
  ])
    g(x, y, a, 1, () => {
      e(0, 7, 52, 32, c.pine);
      e(0, 0, 52, 32, c.leaf);
      e(0, 0, 46, 27, c.vanilla);
      for (let j of [-1, 0, 1])
        for (let n of [-1, 1]) e(j * 13, 7 * n, 4, 7, c.leaf, n * j * 32);
    });
  for (let [x, y, a] of [
    [106, 184, -31],
    [127, 228, 23],
    [152, 270, -16],
    [93, 269, 15],
  ])
    g(x, y, a, 1, () => {
      p('M-58 -19Q-20 1 36 -35Q86 -3 25 31Q-43 55 -58 -19', c.crust);
      p('M-58 -19Q-20 -2 36 -35Q77 -3 22 22Q-39 49 -58 -19', c.lemon);
      path('M-42 -6Q-13 5 30 -21', 'none', c.honey, 4);
    });
  return svg();
}
