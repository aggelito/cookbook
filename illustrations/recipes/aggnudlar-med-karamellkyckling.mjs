import { drawing } from '../drawing.mjs';
import { pasta } from '../pasta.mjs';

export default function render() {
  const pen = drawing(3208);
  const { color: c, p, g, e, R, scatter, herb, svg } = pen;
  const { line, coil, scallions } = pasta(pen);

  e(267, 304, 87, 27, c.ink);
  p('M72 142Q86 303 266 316Q440 309 462 142Z', c.tomatoShade);
  p('M92 166Q115 293 264 304Q382 302 432 202Z', c.tomato);
  e(267, 145, 196, 101, c.ink);
  e(267, 143, 186, 93, c.cream);
  e(267, 144, 177, 85, c.caramel);
  for (const a of [
    [195, 122, -17, 1],
    [336, 140, 21, 1],
    [263, 173, -8, 1.3],
    [269, 119, 4, 1.2],
  ])
    coil(...a, c.roast, c.gold, c.lemon, 7);
  for (const [x, y, r] of [
    [155, 135, 8],
    [219, 93, -10],
    [263, 141, 16],
    [335, 114, -22],
    [202, 163, 10],
    [315, 174, -8],
    [380, 140, 18],
  ])
    g(x, y, r, 1, () => {
      p(
        'M-34 -8Q-29 -31 -5 -24L22 -19Q46 1 24 19L-11 27Q-34 25 -34 -8',
        c.wine,
      );
      p('M-33 -9Q-25 -34 4 -24L24 -19L31 -2L9 10L-13 6L-25 12Z', c.beef);
      p('M-23 -15Q-7 -26 13 -15L-11 -9Z', c.copper);
    });
  scatter(265, 129, 117, 54, 22, (x, y) =>
    g(x, y, R() * 180, 1, () => line('M-12 0Q-4 14 14 -3', c.amber, 4)),
  );
  scatter(269, 127, 99, 51, 10, (x, y) => e(x, y, 12, 6, c.custard, R() * 180));
  scallions(270, 131, 123, 53, 18);
  for (const x of [234, 255, 293, 336]) herb(x, 92 + R() * 48, 40);
  p('M321 123L517 15L524 26L323 128ZM331 135L538 55L542 67L332 140Z', c.ink);
  e(438, 273, 66, 42, c.ink);
  e(438, 265, 68, 42, c.porcelain);
  e(438, 266, 59, 33, c.pepper);
  e(438, 270, 55, 27, c.tomato);
  scatter(436, 269, 48, 21, 13, (x, y, j) =>
    e(x, y, 3, 2, j % 2 ? c.lemon : c.pepper),
  );
  return svg();
}
