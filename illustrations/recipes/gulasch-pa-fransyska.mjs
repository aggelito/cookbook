import { drawing } from '../drawing.mjs';
import { ingredients } from '../stews.mjs';

export default function render() {
  const d = drawing(7324);
  const { color: c, e, p, g, R, scatter, svg } = d;
  const { ribbons, dice, flecks } = ingredients(d);

  p('M66 138Q78 323 230 328Q398 334 422 137', c.ink);
  p('M78 151Q95 314 233 317Q377 321 411 150', c.cobalt);
  p('M98 191Q145 323 300 298Q162 305 116 190', c.porcelain);
  e(244, 145, 179, 114, c.ink);
  e(244, 145, 171, 106, c.cream);
  e(244, 149, 162, 94, c.stew);
  e(244, 159, 155, 83, c.beef);
  scatter(244, 157, 144, 72, 48, (x, y, i) =>
    e(x, y, 11, 5, i % 3 ? c.tomato : c.orange, R() * 50),
  );
  for (const [x, y, a] of [
    [152, 126, 22],
    [234, 101, -8],
    [319, 124, -27],
    [212, 171, 34],
    [288, 204, 11],
    [362, 173, 10],
  ])
    g(x, y, a, 1, () => {
      p('M-35 -7L-19 -29L19 -21L32 -3L22 23L-20 20L-35 8Z', c.espresso);
      p('M-35 -7L-19 -29L19 -21L32 -3L-9 5Z', c.stew);
      p('M-29 -10L-17 -23L16 -19L4 -16L-14 -17Z', c.copper);
    });
  for (const [x, y, a] of [
    [190, 90, -19],
    [140, 176, 7],
    [274, 146, -4],
    [344, 203, 22],
    [222, 210, 47],
  ])
    dice(x, y, a, 0.87, c.crust, c.custard, c.honey);
  ribbons(
    [
      [188, 136, -43, 0.72],
      [291, 96, 24, 0.75],
      [317, 166, -14, 0.85],
      [171, 195, 36, 0.59],
      [247, 185, -47, 0.54],
    ],
    true,
  );
  flecks(241, 149, 137, 72, 40, c.espresso);
  p('M357 255Q375 325 429 324Q490 322 502 255', c.ink);
  e(430, 255, 73, 44, c.cobalt);
  e(430, 253, 66, 36, c.porcelain);
  p(
    'M370 260C364 233 427 240 432 216C432 241 488 226 488 260C475 289 385 295 370 260',
    c.cream,
  );
  p('M403 265Q457 262 436 239Q474 260 403 265', c.peach);
  return svg();
}
