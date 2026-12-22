import { drawing } from '../drawing.mjs';
import { pasta } from '../pasta.mjs';

export default function render() {
  const pen = drawing(2467);
  const { color: c, p, e, R, scatter, leaf, svg } = pen;
  const { coil, line } = pasta(pen);

  e(280, 213, 218, 122, c.ink);
  e(280, 201, 222, 124, c.tomatoShade);
  e(280, 200, 215, 117, c.cream);
  e(280, 199, 190, 104, c.tomato);
  e(280, 199, 185, 99, c.porcelain);
  e(280, 190, 169, 91, c.honey);
  for (const a of [
    [201, 190, -19, 1],
    [358, 188, 12, 1],
    [264, 227, 4, 1.32],
    [296, 196, -4, 1.45],
    [262, 154, 9, 1.4],
  ])
    coil(...a, c.caramel, c.gold, c.lemon, 7);
  p(
    'M137 182Q105 151 174 134Q190 71 303 91Q364 74 395 128Q474 194 383 196Q382 228 327 216Q254 267 216 218Q141 229 137 182',
    c.tomato,
  );
  for (const [x, y, r] of [
    [217, 122, 41],
    [334, 122, 44],
    [165, 169, 37],
    [267, 169, 49],
    [384, 177, 37],
    [211, 203, 35],
    [324, 204, 36],
  ]) {
    e(x, y, r, r * 0.91, c.wine);
    e(x - 3, y - 7, r * 0.94, r * 0.8, c.stew);
    e(x - 9, y - 14, r * 0.73, r * 0.56, c.beef, -25);
    scatter(x - 5, y - 11, r * 0.75, r * 0.58, 9, (a, b, j) =>
      e(a, b, 5, 3, j % 3 ? c.stew : c.copper, R() * 180),
    );
  }
  for (const strand of [
    'M136 205C99 222 173 266 250 251S359 242 381 222',
    'M166 245C137 280 266 292 314 255Q369 217 393 242',
  ]) {
    line(strand, c.caramel, 11);
    line(strand, c.lemon, 7);
  }
  scatter(282, 157, 126, 69, 46, (x, y) => e(x, y, 7, 1.8, c.cream, R() * 180));
  leaf(268, 110, -92, 1.22);
  leaf(268, 110, -24, 1.5);
  leaf(268, 110, 37, 0.9);
  leaf(354, 209, 46, 0.84);
  return svg();
}
