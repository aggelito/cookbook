import { drawing } from '../drawing.mjs';
import { toppings } from '../salads.mjs';

export default function render() {
  const d = drawing(19242);
  const { color: c, p, e, path, g, R, scatter, leaf, svg } = d;
  const { rice, mince } = toppings(d);
  g(-12, -16, 0, 1.045, () => {
    e(280, 202, 228, 123, c.ink);
    e(280, 191, 232, 126, c.parsley);
    e(280, 189, 220, 118, c.cream);
    e(280, 189, 195, 101, c.porcelain);
    p('M110 197Q109 68 209 71Q304 66 314 192Z', c.peach);
    rice(211, 170, 100, 79);
    rice(209, 125, 86, 62);
    mince(346, 190, 111, 66, 144, true);
    mince(273, 233, 81, 35, 54, true);
    scatter(345, 189, 103, 56, 23, (x, y, i) => {
      g(x, y, R() * 160, 1, () => {
        path('M-14 1L16 0', 'none', c.pine, 11);
        path('M-14 -1L15 -2', 'none', c.parsley, 7);
        e(15, -1, 3.5, 5, c.leaf);
        if (i % 2) p('M-4 9L8 10L0 19L-13 16Z', c.tomato);
      });
    });
    for (const [x, y, a] of [[323, 164, -64], [321, 164, 1], [391, 224, 52], [393, 224, 147], [284, 252, 205], [362, 190, 167]]) leaf(x, y, a, 1.06);
    g(218, 147, 16, 1, () => {
      const edge = 'M-105 5L-99 -12Q-113 -31 -84 -35Q-76 -65 -45 -52L-36 -60Q-17 -78 9 -62Q40 -71 57 -48C90 -59 94 -29 92 -22Q123 -1 102 20L105 29Q99 49 67 46Q56 74 16 60Q-13 75 -33 57Q-72 70 -75 48Q-115 42 -105 5';
      p(edge, c.roast);
      g(-2, -4, 0, 0.97, () => p(edge, c.honey));
      g(0, -4, 0, 0.91, () => p(edge, c.cream));
      e(-5, 0, 45, 37, c.orange);
      e(-7, -6, 43, 34, c.gold);
      e(-27, -20, 13, 6, c.vanilla, -38);
      for (let i = 0; i < 36; i++) {
        const a = i * 1.7;
        e(92 * Math.cos(a), 54 * Math.sin(a), R() * 4, 2, i % 2 ? c.caramel : c.roast);
      }
    });
  });
  return svg();
}
