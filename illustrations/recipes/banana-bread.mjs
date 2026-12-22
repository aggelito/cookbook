import { drawing } from '../drawing.mjs';

export default function render() {
  const { color: c, p, e, g, scatter, R, svg } = drawing(56323);
  e(275, 230, 224, 91, c.ink);
  e(275, 222, 225, 91, c.caramel);
  e(275, 217, 221, 90, c.peach);
  p('M93 134L222 62L373 106L391 207L263 254L108 220Z', c.espresso);
  p('M93 136Q93 78 165 56L221 50L351 88L263 241L108 211Z', c.roast);
  p('M93 136Q97 32 229 48L346 80L269 181Z', c.crust);
  p('M104 116Q145 43 219 56L372 84L272 160Z', c.honey);
  for (let [x, y, a] of [
    [152, 89, -18],
    [198, 76, 15],
    [194, 114, 25],
    [243, 98, -30],
    [283, 86, 9],
    [254, 132, -20],
  ])
    g(x, y, a, 1, () => {
      e(0, 3, 26, 16, c.roast);
      e(0, 0, 25, 15, c.gold);
      e(1, -2, 21, 12, c.custard);
      scatter(0, 0, 9, 4, 6, (x, y) => e(x, y, 2, 1, c.caramel));
    });
  function slice(x, y, a, k) {
    g(x, y, a, k, () => {
      p('M-76 -34C-64 -105 71 -94 78 -36L68 38Q0 62 -66 43Z', c.espresso);
      p('M-78 -33C-69 -94 63 -94 79 -36L68 36Q-12 57 -68 39Z', c.roast);
      p('M-69 -31C-61 -82 63 -82 69 -32L60 30Q-3 47 -59 31Z', c.honey);
      scatter(0, -12, 60, 44, 55, (x, y, i) =>
        e(
          x,
          y,
          1 + R() * 4,
          1 + R() * 2,
          [c.caramel, c.custard, c.roast][i % 3],
          R() * 170,
        ),
      );
    });
  }
  slice(325, 166, -14, 1.09);
  slice(361, 207, -12, 1);
  slice(404, 250, 9, 0.95);
  scatter(216, 270, 77, 16, 19, (x, y) =>
    e(x, y, 1 + R() * 4, 2, c.roast, R() * 160),
  );
  return svg();
}
