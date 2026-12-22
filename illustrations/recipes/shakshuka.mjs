import { drawing } from '../drawing.mjs';
export default function render() {
  const { color, path, rotate, e, R, svg } = drawing(21);
  path('M342 127L512 29Q547 13 554 37Q559 53 535 65L369 158Z', color.ink);
  e(527, 44, 13, 6, color.cream, -29);
  e(245, 201, 187, 133, color.ink);
  e(245, 181, 189, 136, color.ink);
  e(245, 179, 180, 126, color.plum);
  e(245, 182, 175, 122, color.ink);
  e(245, 188, 168, 113, color.tomatoShade);
  e(245, 194, 163, 105, color.tomato);
  for (let i = 0; i < 155; i++) {
    let a = R() * 6.28,
      r = Math.sqrt(R());
    e(
      245 + 147 * r * Math.cos(a),
      194 + 94 * r * Math.sin(a),
      3 + R() * 14,
      2 + R() * 5,
      [color.pepper, color.coral, color.chilli, color.apricot][i % 4],
      R() * 90 - 45,
    );
  }
  for (let [x, y, a] of [
    [152, 166, -36],
    [235, 129, 8],
    [327, 152, 22],
    [337, 225, -25],
    [253, 257, 8],
    [163, 235, 20],
  ]) {
    rotate(x, y, a, () => {
      path(
        'M-42 -9Q-41 -27 -17 -28C-1 -41 22 -33 28 -21Q56 -4 40 14C37 31 10 34 -2 29Q-24 36 -39 19Q-54 9 -42 -9Z',
        color.cream,
      );
      e(1, 2, 22, 18, color.orange);
      e(0, 0, 21, 16, color.gold);
      e(-7, -6, 7, 3, color.cream, -20);
    });
  }
  for (let i = 0; i < 50; i++) {
    let x = R() * 260 + 115,
      y = R() * 137 + 121;
    e(x, y, 1.8, 1, color.ink, 40);
    if (i % 3 === 0) {
      e(x, y, 8, 3, color.parsley, i * 14);
      e(x + 5, y + 5, 7, 3, color.pine, i * 14 + 65);
    }
  }
  for (let [x, y, r] of [
    [49, 46, -24],
    [406, 276, 26],
  ]) {
    rotate(x, y, r, () => {
      path('M0 0C48 0 50 50 108 18Q71 69 5 24Z', color.tomato);
      path(
        'M3 25L-3 15Q-10 2 -25 6L-26 0Q-7 -4 3 2L17 2L10 9L17 21L6 17Z',
        color.basil,
      );
      path('M20 14q20 16 32 15', 'none', color.cream, 3);
    });
  }
  return svg();
}
