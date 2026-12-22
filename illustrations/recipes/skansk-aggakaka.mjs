import { drawing } from '../drawing.mjs';

export default function render() {
  const { color: c, path, p, e, g, scatter, R, svg } = drawing(1355917);
  p('M365 116L500 31Q531 23 528 57L390 161Z', c.ink);
  e(505, 51, 11, 6, c.paper, -31);
  e(244, 199, 205, 127, c.ink);
  e(244, 182, 204, 121, c.plum);
  e(244, 182, 195, 115, c.ink);
  e(244, 192, 178, 103, c.roast);
  e(244, 175, 180, 99, c.caramel);
  e(244, 167, 174, 94, c.gold);
  e(244, 163, 162, 85, c.custard);
  scatter(242, 164, 154, 79, 59, (x, y, i) =>
    e(x, y, 3 + R() * 11, 2 + R() * 5, i % 3 ? c.honey : c.caramel, R() * 110),
  );
  for (let [x, y, a] of [
    [221, 110, -4],
    [260, 146, 11],
    [209, 184, 19],
    [229, 214, 11],
  ])
    g(x, y, a, 0.9, () => {
      p(
        'M-100 -15Q-67 -29 -31 -13T26 -13T105 -8L89 16Q65 5 31 16T-35 15T-111 14Z',
        c.espresso,
      );
      p(
        'M-100 -15Q-67 -29 -31 -13T26 -13T105 -8L89 11Q65 0 31 11T-35 10T-111 9Z',
        c.beef,
      );
      path('M-97 1Q-65 -12 -30 0T34 -3T92 0', 'none', c.salmon, 7);
      path('M-89 -11Q-77 -16 -54 -10', 'none', c.honey, 3);
    });
  for (let [x, y, a] of [
    [326, 202, 5],
    [354, 174, -34],
    [354, 137, -66],
  ])
    g(x, y, a, 0.76, () => {
      p('M-63 -16Q-2 15 62 -16Q12 79 -63 -16', c.pepper);
      p('M-63 -16Q0 3 62 -16Q12 62 -63 -16', c.lemon);
    });
  e(422, 269, 68, 46, c.ink);
  e(422, 258, 68, 45, c.cream);
  e(422, 259, 59, 39, c.wine);
  scatter(424, 255, 48, 31, 34, (x, y, i) => {
    e(x, y, 8, 7, i % 2 ? c.pepper : c.chilli);
    e(x - 2, y - 2, 2, 1, c.salmon);
  });
  return svg();
}
