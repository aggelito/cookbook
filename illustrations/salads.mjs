// Small ingredients shared by the composed salads and rice dishes.
export function toppings({ color: c, p, path, g, e, R, scatter }) {
  function rice(x, y, w, h) {
    e(x, y + 6, w, h, c.peach);
    e(x, y - 2, w, h, c.porcelain);
    e(x - 3, y - 4, w - 5, h - 4, c.cream);
    scatter(x, y, w, h, 90, (a, b, j) =>
      e(a, b, 5, 2, j % 3 ? c.porcelain : c.cream, R() * 170));
  }
  function mince(x, y, w, h, n, dark = false) {
    const shades = dark ? [c.stew, c.beef, c.roast, c.espresso] : [c.roast, c.copper, c.bacon, c.stew];
    e(x, y + 4, w, h, shades[3]);
    e(x, y, w, h, shades[0]);
    scatter(x, y, w, h, n, (a, b, i) => {
      g(Math.round(a), Math.round(b), Math.floor(R() * 180), 0.6 + Math.round(8 * R()) / 10, () => {
        p('M-10 2Q-13 -6 -5 -5Q0 -12 6 -6Q16 -5 10 3L6 4Q3 10 -4 6Z', shades[i % 4]);
        if (i % 3 === 1) e(-4, -2, 4, 2, dark ? c.copper : c.peach, -25);
      });
    });
  }
  function ring(x, y, a, red = false) {
    g(x, y, a, 1, () => {
      const loop = 'M-10 0a10 6 0 1 0 20 0a10 6 0 1 0 -20 0';
      path(loop, 'none', red ? c.chilli : c.pine, 6);
      path('M-10 -2a10 6 0 1 0 20 0', 'none', red ? c.tomato : c.leaf, 4);
    });
  }
  function cucumber(x, y, a, k = 1) {
    g(x, y, a, k, () => {
      e(0, 5, 31, 23, c.pine);
      e(0, 0, 31, 23, c.leaf);
      e(0, 0, 26, 19, c.vanilla);
      for (let r of [0, 120, 240]) g(0, 0, r, 1, () => {
        e(8, 2, 5, 2, c.leaf, 18);
        e(11, -4, 4, 1.6, c.leaf, -18);
      });
    });
  }
  function kimchi(x, y, a, k) {
    g(x, y, a, k, () => {
      p('M-28 -7L-8 -15L6 -11L17 -16L28 -7L19 2L22 11L4 10L-9 16L-23 11Z', c.chilli);
      p('M-28 -7L-8 -15L6 -11L17 -16L28 -7L12 3L-10 11L-23 7Z', c.tomato);
      p('M-26 -5L-9 -10L5 -6L21 -10L2 -1L-14 3Z', c.melon);
    });
  }
  return { rice, mince, ring, cucumber, kimchi };
}
