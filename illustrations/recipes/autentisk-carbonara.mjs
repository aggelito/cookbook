import { drawing } from '../drawing.mjs';
export default function render() {
  const { color, p, e, g, scatter, plate, R, svg } = drawing(22);
  plate();
  e(270, 183, 158, 92, color.crust);
  for (let j = 0; j < 25; j++) {
    let x = 264 + R() * 76 - 38,
      y = 172 + R() * 62 - 31,
      r = R() * 46 - 23,
      a = 123 - j * 2.9,
      b = 56 - j * 1.35;
    g(x, y, r, 1, () => {
      e(0, 0, a, b, color.caramel);
      e(0, -3, a - 2, b - 2, j % 2 ? color.gold : color.lemon);
      e(0, -4, a - 10, b - 10, j % 2 ? color.amber : color.honey);
    });
  }
  scatter(265, 181, 137, 81, 18, (x, y) =>
    g(x, y, R() * 100, 1, () => {
      p('M-16 -7L13 -11L17 6L-11 11Z', color.chilli);
      p('M-15 -7L11 -11L12 -2L-12 3Z', color.bacon);
    }),
  );
  scatter(273, 178, 140, 82, 60, (x, y, j) =>
    e(x, y, j % 2 ? 6 : 2, 1.8, j % 2 ? color.cream : color.ink, R() * 180),
  );
  g(330, 120, -25, 1, () => {
    p(
      'M0 -16L70 -16Q85 -15 96 -4L215 -9Q240 0 215 10L96 4Q81 18 70 17H0V12L60 10V6L0 5V0L60 -2V-6L0 -10Z',
      color.ink,
    );
    for (let j = 0; j < 6; j++) {
      e(5 + j * 8, 0, 9, 27 - j, color.gold, -9);
      e(5 + j * 8, -3, 6, 24 - j, color.lemon, -9);
    }
  });
  g(38, 246, 14, 1, () => {
    p('M0 23L67 -10L98 5L93 37L1 47Z', color.gold);
    p('M0 23L67 -10L98 5L3 32Z', color.lemon);
    p('M98 5L93 37L84 38L88 8Z', color.orange);
  });
  scatter(456, 304, 58, 18, 8, (x, y) => e(x, y, 4, 4, color.ink));
  return svg();
}
