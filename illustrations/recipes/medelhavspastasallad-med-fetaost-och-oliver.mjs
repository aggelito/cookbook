import { drawing } from '../drawing.mjs';

export default function render() {
  const d = drawing(6106);
  const { color: c, e, g, p, path, scatter, R, leaf, svg } = d;
  // Broad terracotta serving dish.
  p('M47 164Q90 325 279 325Q472 325 513 164Z', c.wine);
  p('M47 164Q111 308 279 308Q451 308 513 164Z', c.roast);
  e(280, 164, 233, 119, c.copper);
  e(280, 162, 222, 110, c.cream);
  e(280, 162, 202, 97, c.basil);
  for (let i = 0; i < 16; i++) {
    const a = i * 0.394;
    g(279 + 141 * Math.cos(a), 158 + 61 * Math.sin(a), i * 22.5 + 15 * Math.sin(i * 5), 0.74 + 0.15 * Math.cos(i * 9), () => {
      p('M0 0Q15 -5 19 -15Q18 -33 32 -17Q37 -40 47 -22Q59 -43 78 -24Q74 -4 48 -8Q48 9 32 -3Q30 11 19 1Z', i % 2 ? c.parsley : c.leaf);
    });
  }
  scatter(278, 156, 169, 82, 55, (x, y) => {
    g(x, y, R() * 180, 1, () => {
      e(0, 3, 26, 19, c.caramel);
      e(0, 0, 26, 18, c.lemon);
      e(1, -1, 17, 12, c.amber);
      e(-3, 2, 13, 8, c.honey);
      p('M-22 0Q-16 -23 12 -12Q-10 -15 -22 0', c.vanilla);
    });
  });
  for (const [x, y, a] of [[152, 166, -35], [245, 103, 23], [370, 111, 32], [355, 211, -8], [239, 213, 25], [424, 163, -68], [286, 151, -34]]) {
    g(x, y, a, 1, () => {
      p('M-36 2L-15 -13L8 -7L29 -16L37 1L0 10L-12 5L-29 17Z', c.chilli);
      p('M-36 2L-15 -13L8 -7L29 -16L17 -2L-17 -5Z', c.tomato);
      path('M-21 -23Q23 -51 34 -7', 'none', c.plum, 7);
      path('M-21 -20Q23 -48 34 -4', 'none', c.peach, 3);
    });
  }
  for (const [x, y, a] of [[145, 128, -33], [210, 183, -43], [277, 218, 27], [346, 165, -16], [401, 116, 37], [291, 80, 56], [425, 202, -16], [234, 133, 34]]) {
    g(x, y, a, 1, () => {
      e(0, 0, 21, 14, c.ink);
      e(-2, -3, 17, 10, c.plum);
      e(-1, -3, 11, 6, c.ink);
      e(-11, -9, 5, 1.5, c.peach);
    });
  }
  for (const [x, y, a] of [[175, 102, 14], [161, 197, -14], [225, 156, 23], [307, 116, -24], [309, 194, 11], [386, 181, 24], [433, 139, -13]]) {
    g(x, y, a, 1, () => {
      p('M-24 -14L13 -20L24 -6L16 20L-18 17Z', c.peach);
      p('M-24 -14L13 -20L24 -6L13 6L-7 3L-17 9Z', c.cream);
      p('M-17 9L-7 3L13 6L16 20L-18 17Z', c.porcelain);
      e(3, -9, 3, 2, c.peach);
      e(-16, 23, 5, 4, c.cream);
    });
  }
  for (const a of [-28, 62, 168]) leaf(263, 156, a, 0.79);
  scatter(279, 154, 174, 88, 52, (x, y, i) => e(x, y, i % 3 ? 5 : 2, 1.8, i % 3 ? c.vanilla : c.ink, R() * 150));
  return svg();
}
