import { drawing } from '../drawing.mjs';
export default function render() {
  const { color, p, e, g, scatter, leaf, herb, R, svg } = drawing(26);
  for (let x of [74, 484]) {
    e(x, 161, 58, 31, color.ink);
    e(x, 158, 38, 16, color.paper);
  }
  p('M75 143Q80 290 148 307Q276 351 410 307Q481 282 484 143Z', color.ink);
  p('M81 151Q95 289 161 302Q287 336 406 302Q476 274 478 151Z', color.chilli);
  p('M85 150Q99 290 176 299Q274 319 365 301L403 187Z', color.tomato);
  e(281, 153, 209, 120, color.ink);
  e(281, 151, 201, 111, color.tomato);
  e(281, 151, 194, 105, color.cream);
  e(281, 155, 186, 99, color.burgundy);
  e(281, 168, 173, 84, color.stew);
  scatter(276, 167, 157, 72, 37, (x, y, j) =>
    e(x, y, 13, 7, j % 3 ? color.beef : color.orange, R() * 90),
  );
  for (let [x, y, r] of [
    [167, 145, -20],
    [251, 109, 15],
    [366, 134, -15],
    [210, 202, 15],
    [305, 190, -20],
    [392, 188, 30],
  ])
    g(x, y, r, 1, () => {
      p('M-32 -19L16 -29L36 -5L26 21L-19 26L-38 10Z', color.espresso);
      p('M-32 -19L16 -29L36 -5L-9 8L-38 0Z', color.roast);
      p('M-25 -14L12 -23L19 -19L-18 -9Z', color.copper);
    });
  for (let [x, y, r] of [
    [130, 181, -40],
    [222, 149, 20],
    [316, 98, -15],
    [339, 217, 28],
    [419, 145, 35],
  ])
    g(x, y, r, 0.78, () => {
      p('M-29 1C-35 -39 31 -41 30 1L11 6L13 28H-12L-9 5Z', color.peach);
      e(0, 0, 27, 6, color.plum);
      e(0, 5, 9, 15, color.porcelain);
    });
  for (let [x, y] of [
    [185, 107],
    [271, 161],
    [265, 224],
    [371, 94],
    [414, 174],
  ]) {
    e(x, y, 15, 14, color.gold);
    e(x - 3, y - 3, 12, 11, color.peach);
    e(x - 6, y - 7, 5, 3, color.cream);
  }
  scatter(278, 167, 138, 69, 14, (x, y) => herb(x, y, R() * 180));
  leaf(79, 288, 195, 1.2);
  leaf(79, 288, 90, 1);
  leaf(464, 76, 5, 1.35);
  leaf(464, 76, -40, 1);
  return svg();
}
