import { drawing } from '../drawing.mjs';

export default function render() {
  const { color: c, path, p, e, g, scatter, leaf, R, svg } = drawing(327977);
  g(278, 198, -10, 1, () => {
    e(0, 7, 229, 118, c.espresso);
    e(0, 0, 231, 118, c.caramel);
    e(0, -5, 225, 112, c.peach);
    for (let y of [-81, -53, 43, 75])
      path(`M-141 ${y}q108 6 277 0`, 'none', c.honey, 2);
    p('M-122 -90L120 -82L127 -42Q35 -31 -122 -47Z', c.cobalt);
    p('M-122 -90L120 -82L-116 -57Z', c.cream);
    p('M111 -89L222 -86Q235 -74 218 -64L113 -68Z', c.ink);
    for (let x of [133, 201]) e(x, -77, 4, 4, c.cream);
    e(-22, 12, 105, 50, c.pine);
    scatter(-22, 5, 109, 55, 218, (x, y, i) =>
      g(x, y, R() * 150, 0.48 + R(), () =>
        p(
          'M-6 -5L6 -7L9 2L-2 7Z',
          [c.leaf, c.parsley, c.basil, c.pine, c.leaf][i % 5],
        ),
      ),
    );
    scatter(-21, 2, 111, 58, 87, (x, y, i) =>
      e(x, y, 2, i % 3 ? 7 : 4, i % 3 ? c.lemon : c.cream, R() * 180),
    );
  });
  e(118, 109, 69, 46, c.amber, -26);
  e(112, 102, 64, 43, c.lemon, -26);
  e(79, 106, 11, 7, c.custard, -28);
  leaf(161, 75, 10, 1);
  leaf(156, 74, -32, 0.75);
  for (let [x, y, a] of [
    [420, 222, 10],
    [398, 255, -21],
  ])
    g(x, y, a, 0.9, () => {
      p('M-37 12Q-44 -20 -10 -23Q23 -23 42 -37Q20 38 -37 12', c.caramel);
      p('M-37 6Q-44 -21 -10 -23Q23 -23 42 -37Q18 19 -37 6', c.cream);
    });
  for (let [x, y] of [
    [144, 272],
    [113, 251],
    [148, 241],
  ]) {
    path(`M208 229L${x} ${y}`, 'none', c.basil, 4);
    for (let a of [-30, 30, 85]) e(x, y, 18, 8, c.parsley, a);
  }
  return svg();
}
