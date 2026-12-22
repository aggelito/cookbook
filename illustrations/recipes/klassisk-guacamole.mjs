import { drawing } from '../drawing.mjs';

export default function render() {
  const { color: c, p, e, g, scatter, herb, R, svg } = drawing(810589);
  e(268, 291, 174, 30, c.peach);
  for (let x of [135, 343])
    g(x, 240, 0, 1, () => p('M0 0L42 0L32 62L-12 62Z', c.ink));
  p('M88 147Q104 298 244 284Q381 294 407 146Z', c.ink);
  p('M102 154Q137 268 254 271Q357 263 387 158Z', c.cobalt);
  e(248, 143, 161, 91, c.ink);
  e(248, 143, 143, 77, c.pine);
  e(247, 139, 138, 71, c.leaf);
  for (let [x, y, a] of [
    [164, 122, -15],
    [241, 94, 5],
    [329, 141, 25],
    [233, 174, -20],
  ])
    g(x, y, a, 1, () => {
      p('M-53 -9L-3 -38L54 -13L34 12L-48 18Z', c.parsley);
      p('M-53 -14L-3 -38L54 -13L-13 1Z', c.leaf);
    });
  scatter(246, 143, 124, 62, 70, (x, y, i) =>
    g(x, y, R() * 180, 0.45 + R() * 0.65, () =>
      p(
        'M-9 -6L8 -10L13 3L-2 9Z',
        [c.custard, c.tomato, c.leaf, c.cream, c.basil][i % 5],
      ),
    ),
  );
  herb(207, 133, 4);
  herb(289, 108, 23);
  herb(308, 171, 24);
  for (let [x, y, a] of [
    [331, 97, 8],
    [366, 111, 35],
  ])
    g(x, y, a, 1, () => {
      p('M-34 -64L39 -50L-5 24Z', c.crust);
      p('M-34 -64L35 -51L-10 15Z', c.lemon);
      scatter(-5, -35, 16, 15, 12, (x, y) => e(x, y, 2, 1, c.caramel));
    });
  g(429, 234, 28, 1, () => {
    p(
      'M-54 75C-112 12 -46 -9 -33 -63C-16 -119 39 -102 47 -46C53 -6 106 54 46 84Q-7 111 -54 75Z',
      c.pine,
    );
    e(0, 21, 65, 68, c.leaf);
    e(0, -22, 47, 63, c.leaf);
    e(0, 15, 46, 54, c.custard);
    e(0, 21, 39, 39, c.espresso);
    e(2, 15, 34, 32, c.roast);
    e(-6, 4, 20, 13, c.caramel, -29);
  });
  return svg();
}
