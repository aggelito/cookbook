import { drawing } from '../drawing.mjs';

export default function render() {
  const pen = drawing(4215);
  const { color: c, p, e, g, plate, scatter, R, svg } = pen;
  plate();
  function pancake(x, y, r) {
    g(x, y, r, 1, () => {
      e(0, 9, 121, 73, c.stew);
      e(0, 1, 122, 75, c.caramel);
      for (let i = 0; i < 60; i++) {
        let t = (i * Math.PI) / 30;
        e(
          112 * Math.cos(t),
          68 * Math.sin(t),
          8 + R() * 12,
          6,
          i % 4 ? c.caramel : c.roast,
          i * 6,
        );
      }
      e(0, -2, 114, 69, c.honey);
      scatter(0, 0, 110, 66, 92, (a, b, i) =>
        e(
          a,
          b,
          5 + R() * 14,
          2 + R() * 4,
          [c.crust, c.roast, c.lemon, c.custard][i % 4],
          R() * 105 - 50,
        ),
      );
    });
  }
  pancake(204, 157, -14);
  pancake(322, 216, 9);
  pancake(203, 213, -9);
  function pork(x, y, r) {
    g(x, y, r, 1, () => {
      p(
        'M-120 -14Q-90 -32 -51 -17T20 -20Q42 -34 71 -16Q98 -5 116 -23L125 12Q96 32 68 20Q49 6 22 17T-55 18Q-84 6 -114 25Z',
        c.burgundy,
      );
      p(
        'M-119 -13Q-91 -29 -51 -14T20 -18Q42 -30 71 -13Q96 -1 116 -21L121 6Q96 22 68 14Q49 -2 22 10T-55 9Q-84 -4 -112 16Z',
        c.beef,
      );
      p(
        'M-117 -4Q-94 -21 -50 -7T20 -10Q42 -21 70 -6Q99 4 118 -12L119 -6Q99 14 67 0Q42 -10 23 0T-50 2Q-85 -10 -115 7Z',
        c.peach,
      );
      scatter(0, 0, 105, 12, 16, (a, b) => e(a, b, R() * 6 + 2, 2, c.roast));
    });
  }
  pork(240, 137, -23);
  pork(237, 164, -15);
  pork(258, 188, -26);
  e(377, 211, 61, 37, c.wine);
  scatter(373, 201, 57, 38, 42, (a, b, i) => {
    e(a, b, 11, 10, c.wine);
    e(a, b - 3, 10, 9, i % 2 ? c.pepper : c.tomato);
    e(a - 3, b - 7, 3, 2, c.melon);
  });
  return svg();
}
