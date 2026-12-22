import { drawing } from '../drawing.mjs';

export default function render() {
  const d = drawing(17956);
  const { color: c, p, e, path, g, scatter, R, svg } = d;
  // Enamel mixing bowl and a serving fork.
  p('M316 128L474 26Q512 3 519 34Q521 47 483 58L337 144Z', c.ink);
  e(492, 35, 11, 4, c.cream, -25);
  e(255, 304, 89, 26, c.ink);
  p('M54 158Q64 321 255 321Q446 321 456 158Z', c.cobalt);
  path('M68 196C120 327 390 327 442 196', 'none', c.cream, 13);
  path('M76 229C147 338 363 338 434 229', 'none', c.cream, 4);
  e(255, 153, 202, 105, c.ink);
  e(255, 152, 194, 97, c.cream);
  e(255, 150, 179, 87, c.peach);
  e(251, 144, 164, 84, c.vanilla);
  g(347, 116, -29, 1, () => {
    p('M28 -9L70 -9L70 9L29 9Q22 26 3 26L-47 21L-45 16L-2 14L-2 8L-49 6L-48 1L0 -2L0 -8L-47 -12L-48 -17L1 -23Q18 -25 28 -9', c.ink);
  });
  scatter(254, 145, 162, 79, 45, (x, y, i) => {
    g(x, y, R() * 160, 1, () => {
      p('M-9 -5L7 -7L11 5L-6 10Z', i % 2 ? c.leaf : c.plum);
      e(14, 12, 5, 4, c.pine);
    });
  });
  // Penne with a bias cut and a small hollow end.
  for (const [x, y, a] of [[147, 110, -18], [212, 84, -30], [280, 82, 16], [352, 102, 28], [388, 144, -22], [320, 137, -20], [237, 114, 16], [181, 139, 44], [128, 166, 25], [215, 164, -24], [277, 162, 25], [370, 184, 12], [174, 201, 17], [247, 204, -15], [316, 205, -23]]) {
    g(x, y, a, 1, () => {
      p('M-41 -11L26 -13L42 11L-28 15Z', c.caramel);
      p('M-41 -11L26 -13L42 8L-30 10Z', c.custard);
      path('M-33 -6L24 -8', 'none', c.cream, 5);
      path('M-28 4L29 2', 'none', c.honey, 2);
      e(34, -1, 7, 15, c.vanilla, -32);
      e(34, -1, 4, 11, c.caramel, -32);
    });
  }
  for (const [x, y, a] of [[157, 145, 44], [209, 98, 4], [314, 106, -26], [364, 155, 18], [293, 199, 16], [233, 155, -33], [195, 190, 19], [126, 117, -30]]) {
    g(x, y, a, 1, () => {
      p('M-26 -6L-16 -14L15 -15L29 8L11 7L13 16L-20 12Z', c.roast);
      p('M-26 -6L-16 -21L4 -16L7 -22L20 -13L29 3L11 1L10 11L-20 9Z', c.bacon);
      p('M-20 3L-14 -17L-15 -2L-4 -14L-9 5ZM-1 6L9 -16L5 4L17 -7L10 5Z', c.peach);
      e(22, 14, 7, 4, c.bacon, 30);
    });
  }
  scatter(257, 150, 162, 78, 70, (x, y, i) => {
    g(x, y, R() * 180, 1, () => {
      if (i % 3) e(0, 0, 2, 1.6, c.ink);
      else p('M-7 -4L4 -7L9 5L-5 6Z', i % 2 ? c.leaf : c.plum);
    });
  });
  return svg();
}
