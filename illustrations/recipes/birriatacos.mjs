import { drawing } from '../drawing.mjs';
export default function render() {
  const { color, p, e, g, scatter, leaf, herb, plate, R, svg } = drawing(23);
  plate();
  function taco(x, y, r) {
    g(x, y, r, 1, () => {
      p('M-114 23C-110 -77 76 -115 119 23Q40 70 -114 23', color.chilli);
      p('M-115 18C-96 -88 74 -99 117 18Q44 54 -115 18', color.orange);
      scatter(0, 18, 109, 24, 28, (a, b, j) =>
        e(a, b, 13, 7, j % 2 ? color.plum : color.chilli, R() * 50),
      );
      scatter(0, 26, 99, 16, 19, (a, b, j) =>
        j % 2 ? herb(a, b, 40) : e(a, b, 6, 5, color.cream),
      );
      p('M-115 16C-94 -96 81 -101 119 10Q25 37 -115 16', color.tomato);
      p('M-115 16C-90 -101 84 -93 119 10Q13 23 -115 16', color.gold);
      p('M-108 10C-70 -79 64 -89 110 6Q5 13 -108 10', color.orange);
      scatter(0, -17, 84, 20, 16, (a, b) =>
        e(a, b, R() * 8 + 2, 3, color.tomato, R() * 25),
      );
    });
  }
  taco(183, 139, -20);
  taco(245, 201, -16);
  taco(315, 252, -10);
  e(413, 122, 89, 61, color.ink);
  e(413, 105, 90, 54, color.cream);
  e(413, 107, 79, 45, color.chilli);
  e(413, 113, 73, 37, color.wine);
  scatter(412, 112, 64, 28, 20, (x, y, j) =>
    j % 3 ? e(x, y, 5, 3, color.tomato) : herb(x, y, 50),
  );
  g(80, 251, 26, 1, () => {
    p('M0 0H98Q64 83 0 0', color.basil);
    p('M6 0H92Q57 69 6 0', color.lemon);
    p('M46 0L23 22L29 25L50 3L65 31L71 28L53 0Z', color.cream);
  });
  leaf(85, 71, -20, 0.8);
  leaf(85, 71, 148, 0.65);
  return svg();
}
