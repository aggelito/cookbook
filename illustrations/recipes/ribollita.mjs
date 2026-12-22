import { drawing } from '../drawing.mjs';
import { ingredients } from '../stews.mjs';

export default function render() {
  const d = drawing(652);
  const { color: c, e, p, g, R, scatter, leaf, svg } = d;
  const { flecks } = ingredients(d);

  for (const x of [88, 472]) {
    e(x, 161, 63, 34, c.burgundy);
    e(x, 156, 61, 29, c.crust);
    e(x, 155, 39, 13, c.burgundy);
    e(x, 151, 36, 10, c.paper);
  }
  p('M92 138Q42 235 156 304Q299 357 418 294Q496 248 467 138', c.burgundy);
  p('M96 148Q60 239 164 297Q309 342 407 286Q488 246 461 145', c.beef);
  p('M96 153Q73 263 191 295Q296 321 380 280Q437 246 455 158', c.crust);
  p('M107 239Q271 331 450 234Q307 360 107 239', c.custard);
  e(280, 148, 199, 112, c.burgundy);
  e(280, 145, 198, 106, c.copper);
  e(280, 146, 185, 96, c.stew);
  e(280, 153, 177, 87, c.caramel);
  scatter(280, 151, 157, 72, 72, (x, y, i) =>
    e(x, y, 16, 10, [c.tomato, c.orange, c.custard, c.roast][i % 4], R() * 120),
  );
  for (const [x, y, a] of [
    [169, 116, -23],
    [285, 95, 16],
    [359, 147, -34],
    [210, 192, 24],
    [304, 203, -12],
  ])
    g(x, y, a, 1, () => {
      p('M-44 10L-38 -19L14 -23L40 -6L31 16L-23 24Z', c.roast);
      p('M-41 4L-38 -19L14 -23L40 -6L21 5L-28 15Z', c.custard);
      scatter(0, -6, 32, 12, 10, (a, b) => e(a, b, R() * 5, 3, c.crust));
    });
  scatter(277, 148, 144, 63, 26, (x, y, i) =>
    g(x, y, R() * 160, 0.65 + R() * 0.53, () => {
      p(
        'M-36 3L-29 -13L-12 -9L-4 -21L8 -10L31 -20L27 -1L35 8L10 17L-8 9L-26 16Z',
        i % 3 ? c.pine : c.parsley,
      );
      p('M-28 4L-8 -3L-12 -10L0 -5L22 -8L5 -1L16 9L-1 0Z', c.leaf);
    }),
  );
  for (const [x, y] of [
    [152, 151],
    [191, 128],
    [225, 98],
    [263, 140],
    [303, 121],
    [371, 107],
    [405, 148],
    [343, 162],
    [212, 166],
    [234, 204],
    [299, 190],
    [359, 197],
    [172, 187],
    [266, 217],
    [327, 92],
    [391, 172],
  ])
    g(x, y, R() * 170, 0.84 + R() * 0.35, () => {
      p(
        'M-16 0C-16 -15 12 -16 16 -2Q19 11 8 9Q-1 4 -8 10Q-16 12 -16 0',
        c.peach,
      );
      p('M-16 0C-16 -15 12 -16 16 -2Q13 4 4 0Q-16 9 -16 0', c.cream);
    });
  flecks(280, 150, 151, 73, 40, c.gold);
  return svg();
}
