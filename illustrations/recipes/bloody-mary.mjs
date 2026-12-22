import { drawing } from '../drawing.mjs';
export default function render() {
  const { color, p, e, g, scatter, leaf, svg } = drawing(25);
  e(270, 300, 155, 33, color.peach);
  e(266, 292, 109, 32, color.ink);
  e(266, 287, 100, 28, color.cobalt);
  p('M166 90L192 284Q262 322 342 284L367 90Z', color.ink);
  p('M173 94L201 278Q273 308 334 278L359 94Z', color.cream);
  p('M180 110L206 268Q263 298 328 268L354 110Z', color.chilli);
  p('M180 110L206 268Q251 288 296 274L318 113Z', color.tomato);
  e(266, 91, 101, 29, color.ink);
  e(266, 92, 95, 24, color.cream);
  e(266, 98, 90, 20, color.chilli);
  e(261, 102, 81, 15, color.tomato);
  p('M189 125L207 134L222 247L212 240Z', color.peach);
  p('M337 149L346 132L328 247Z', color.melon);
  g(325, 117, 24, 1, () => {
    p('M-13 9L-17 -90L17 -90L10 9Z', color.leaf);
    p('M-4 9L2 -92L6 -85L3 9Z', color.lemon);
    for (let r of [-76, -34, 5, 54]) leaf(0, -57, r, 0.79);
  });
  for (let [x, y, r] of [
    [225, 95, 16],
    [278, 93, -10],
    [310, 106, 28],
  ])
    g(x, y, r, 1, () => {
      p('M-20 -12L12 -16L23 7L-9 13Z', color.salmon);
      p('M-20 -12L12 -16L20 -6L-12 -1Z', color.peach);
    });
  scatter(263, 93, 76, 15, 20, (x, y) => e(x, y, 2, 1.5, color.ink));
  g(165, 86, -26, 1, () => {
    e(0, 0, 51, 54, color.gold);
    e(0, 0, 45, 48, color.cream);
    for (let j = 0; j < 8; j++)
      g(0, 0, j * 45, 1, () => p('M0 -4L-13 -39Q0 -46 13 -39Z', color.lemon));
  });
  g(409, 283, 15, 1, () => {
    e(0, 0, 49, 42, color.chilli);
    e(-3, -6, 45, 36, color.tomato);
    p(
      'M0 -32L-27 -39L-10 -25L-29 -14L-5 -19L4 -6L9 -22L30 -20L10 -30L22 -41L6 -35L-2 -55Z',
      color.basil,
    );
    e(-23, -14, 9, 4, color.peach, -32);
  });
  scatter(129, 284, 43, 21, 8, (x, y) => e(x, y, 4, 4, color.ink));
  return svg();
}
