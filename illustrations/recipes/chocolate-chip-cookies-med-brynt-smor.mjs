import { drawing } from '../drawing.mjs';

export default function render() {
  const { color: c, plate, p, e, g, scatter, R, svg } = drawing(110711);
  g(30, 8, -2, 0.93, plate);
  function cookie(x, y, a, k) {
    g(x, y, a, k, () => {
      const edge =
        'M-102 1Q-108 -31 -58 -45Q-28 -60 24 -51Q79 -49 97 -17Q119 15 75 37Q37 58 -12 54Q-86 54 -102 1';
      g(0, 10, 0, 1, () => p(edge, c.espresso));
      g(0, 6, 0, 1, () => p(edge, c.roast));
      p(edge, c.caramel);
      g(0, -2, 0, 0.91, () => p(edge, c.honey));
      scatter(0, 0, 87, 41, 38, (x, y, i) =>
        e(x, y, 1 + R() * 5, 2, i % 2 ? c.custard : c.crust, 15),
      );
      for (let [x, y] of [
        [-60, -17],
        [-14, -32],
        [39, -28],
        [68, 1],
        [29, 20],
        [-11, 32],
        [-42, 7],
        [7, -6],
      ])
        g(x + 5 * R(), y, 180 * R(), 0.6 + R() * 0.65, () => {
          p('M-15 -6L8 -10L13 5L-7 9Z', c.espresso);
          p('M-15 -6L8 -10L0 -4L-8 -2Z', c.plum);
        });
    });
  }
  for (let i = 0; i < 4; i++)
    cookie(201 + (i % 2) * 9, 191 - i * 25, 4 - i * 5, 1.09);
  cookie(369, 174, 23, 1.05);
  cookie(316, 232, 6, 1.14);
  scatter(154, 270, 54, 22, 17, (x, y, i) =>
    e(x, y, R() * 6, 3, i % 4 ? c.caramel : c.espresso, 30),
  );
  return svg();
}
