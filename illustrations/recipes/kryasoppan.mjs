import { drawing } from '../drawing.mjs';
import { ingredients } from '../stews.mjs';

export default function render() {
  const d = drawing(531);
  const { color: c, e, p, g, R, scatter, leaf, herb, svg } = d;
  const {} = ingredients(d);

  p('M414 143C570 57 557 238 420 252L420 218C515 206 528 116 425 178Z', c.ink);
  p(
    'M414 146C550 80 552 225 425 245L425 227C530 206 526 107 425 169Z',
    c.tomato,
  );
  p('M61 145L88 259Q121 326 258 323Q402 315 417 253L438 145', c.ink);
  p('M70 145L98 256Q132 319 259 313Q388 310 409 250L429 145', c.chilli);
  p('M72 154L98 249Q162 326 357 279L395 163', c.tomato);
  p('M104 237Q218 324 397 242L394 252Q212 333 109 251Z', c.custard);
  e(250, 142, 189, 108, c.ink);
  e(250, 143, 181, 100, c.vanilla);
  e(250, 145, 170, 89, c.beef);
  e(250, 152, 163, 81, c.bacon);
  scatter(247, 151, 145, 69, 46, (x, y, i) =>
    e(x, y, 13, 5, [c.peach, c.orange, c.leaf][i % 3], R() * 170),
  );
  for (const [x, y, a] of [
    [121, 145, 16],
    [214, 92, -20],
    [269, 173, 29],
    [355, 117, 6],
    [181, 198, 18],
  ])
    g(x, y, a, 1, () => {
      e(0, 0, 22, 17, c.chilli);
      e(0, -4, 20, 15, c.tomato);
      e(0, -4, 5, 11, c.coral);
      e(9, -7, 4, 2, c.custard);
      e(-8, -2, 3, 2, c.custard);
    });
  for (const [x, y, a] of [
    [167, 114, -25],
    [290, 99, 15],
    [222, 146, 11],
    [370, 164, -32],
    [142, 173, 23],
    [236, 205, -14],
    [312, 185, 20],
  ])
    g(x, y, a, 1, () => {
      p('M-34 -8Q-28 -27 -8 -22Q24 -35 36 -5L22 15Q0 33 -24 13Z', c.caramel);
      p('M-34 -8Q-27 -25 -8 -22Q24 -35 36 -5L16 11Q10 -17 -16 8Z', c.custard);
      e(1, 1, 14, 9, c.roast);
      p('M-32 -6Q0 14 31 -6L21 13Q-5 27 -32 -6', c.gold);
      p('M-29 -6Q-10 5 7 3Q-6 14 -29 -6', c.cream);
    });
  scatter(247, 150, 129, 64, 15, (x, y) => herb(x, y, 60 * R()));
  scatter(249, 146, 92, 55, 18, (x, y) => e(x, y, 12, 1.9, c.cream, 120 * R()));
  return svg();
}
