import { kitchen } from '../roast.mjs';

export default function render() {
  const { color: c, svg, p, e, g, crumbs, herb, scatter } = kitchen(76181);
  p('M76 155Q98 326 280 329Q469 326 484 155', c.ink);
  p('M76 155Q108 312 275 316Q440 309 484 155', c.cobalt);
  e(280, 157, 209, 116, c.ink);
  e(280, 157, 205, 111, c.cream);
  e(280, 157, 193, 101, c.ink);
  e(280, 161, 188, 95, c.copper);
  p(
    'M92 155Q101 62 232 58Q295 59 323 113L290 193L202 231Q93 206 92 155',
    c.porcelain,
  );
  scatter(213, 139, 99, 68, 110, (x, y) =>
    e(Math.round(x), Math.round(y), 12, 7, c.cream, Math.round(x * y) % 180),
  );
  crumbs(199, 133, 90, 66, 63, [c.peach, c.vanilla, c.cream], 4);
  p(
    'M158 220Q160 199 208 193C272 186 216 122 281 117Q336 113 322 77Q451 84 462 163Q454 251 280 253Q197 252 158 220',
    c.coral,
  );
  for (const [x, y, a] of [
    [361, 102, 19],
    [299, 128, -24],
    [406, 136, 32],
    [349, 141, -4],
    [266, 168, 18],
    [313, 158, -35],
    [388, 172, -14],
    [411, 191, -31],
    [217, 210, -22],
    [269, 208, 25],
    [349, 207, 14],
    [313, 225, -9],
  ])
    g(x, y, a, 1, () => {
      e(0, 7, 42, 13, c.tomato);
      p('M-36 -9L32 -13L38 -7L34 11L-33 14Z', c.tomatoShade);
      p('M-36 -9L31 -15L38 -7L-29 3Z', c.bacon);
      p('M-29 3L38 -7L34 6L-28 11Z', c.beef);
      p('M-36 -9L-29 3L-28 11L-38 4Z', c.peach);
      e(8, -7, 14, 2, c.roast, -6);
    });
  crumbs(318, 174, 119, 63, 38, [c.ink, c.custard, c.beef]);
  for (const [x, y] of [
    [280, 152],
    [303, 142],
    [365, 202],
    [243, 193],
    [342, 110],
  ])
    herb(x, y, 35);
  return svg();
}
