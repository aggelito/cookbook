import { kitchen } from '../roast.mjs';

export default function render() {
  const { color: c, svg, g, p, e, crumbs, scatter } = kitchen(11939);
  p('M68 163Q106 323 282 325Q455 318 492 163', c.ink);
  p('M70 163Q124 309 273 311Q446 302 490 163', c.parsley);
  e(280, 168, 214, 119, c.pine);
  e(280, 168, 205, 113, c.cream);
  e(280, 170, 182, 98, c.peach);
  e(280, 172, 174, 92, c.tomatoShade);
  for (const [x, y, a, k] of [
    [229, 103, 166, 1],
    [309, 94, 5, 0.9],
    [370, 122, 42, 0.96],
    [165, 148, -21, 0.89],
    [243, 149, 25, 1.06],
    [305, 148, 151, 1],
    [408, 164, 92, 0.85],
    [168, 192, 18, 0.89],
    [341, 172, -38, 1],
    [236, 200, 126, 0.95],
    [370, 216, 157, 0.9],
    [279, 220, 12, 1.04],
    [283, 149, 214, 0.9],
  ])
    g(x, y, a, k, () => {
      p('M-41 -27Q-66 -10 -46 26L38 32Q73 8 44 -26Z', c.wine);
      p('M-42 -27Q-61 -17 -49 17L39 26L44 -26Z', c.orange);
      p(
        'M-48 -17Q-36 -9 -12 -18L-6 -13L27 -19L37 1L41 21L3 15L-12 21L-45 11Z',
        c.tomato,
      );
      p('M-44 -24L28 -24Q-20 -21 -48 -17', c.custard);
      e(41, 1, 17, 28, c.honey, -3);
      e(42, 1, 12, 22, c.wine, -3);
      p('M32 6Q47 -1 52 10Q41 35 32 6', c.beef);
      crumbs(-10, 1, 35, 15, 12, [c.stew, c.pepper, c.coral]);
    });
  scatter(280, 158, 112, 62, 54, (x, y) =>
    g(Math.round(x), Math.round(y), Math.round(x * y) % 170, 1, () =>
      p('M-10 -2L8 -3L11 1L-5 3Z', c.vanilla),
    ),
  );
  crumbs(282, 161, 142, 71, 35, [c.ink, c.stew]);
  return svg();
}
