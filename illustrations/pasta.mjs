// Local pasta shapes. Each recipe places the bundles and chooses its own sauce.
export function pasta({ color: c, p, path, g, e, R, scatter }) {
  const line = (d, color, width) => path(d, 'none', color, width);
  function coil(x, y, angle, scale, shade, main, light, width = 8) {
    g(x, y, angle, scale, () => {
      const spiral =
        'M-87 18C-43 57 74 49 90 6S17 -46 -38 -32C-131 -9 -65 41 16 28S89 -28 0 -19S-58 24 11 12Q58 4 21 -4L-11 -2';
      line(spiral, shade, width + 5);
      g(0, -2, 0, 1, () => line(spiral, main, width));
      line(
        'M-80 20Q-39 49 28 34M-54 -30Q-3 -47 57 -34M-46 6Q-56 -10 -4 -21',
        light,
        width * 0.43,
      );
    });
  }
  function shrimp(x, y, angle, scale) {
    g(x, y, angle, scale, () => {
      p(
        'M14 -10C16 -30 -18 -21 -12 -3Q-9 8 10 11L24 7L42 18L25 20L34 31Q21 30 12 20C-44 25 -49 -29 -9 -38Q28 -46 34 -15Q31 3 14 -10',
        c.tomato,
      );
      p(
        'M14 15Q-28 19 -31 -8C-34 -42 29 -48 32 -17Q29 -3 15 -13C14 -32 -16 -22 -14 -5Q-11 8 14 15',
        c.salmon,
      );
      p(
        'M-29 -14Q-27 -25 -19 -28L-11 -18L-16 -9ZM-12 -32L0 -35L2 -23L-6 -21ZM8 -34Q18 -33 23 -27L15 -19L9 -22ZM-28 -6L-16 -4L-11 4L-20 7Z',
        c.peach,
      );
    });
  }
  function oyster(x, y, angle, scale, cap, flesh, ribs) {
    g(x, y, angle, scale, () => {
      p(
        'M-8 39Q-2 2 -35 -4C-62 -11 -37 -30 -24 -30Q-12 -47 7 -39Q27 -44 39 -24C53 -4 23 -14 10 38Z',
        cap,
      );
      p(
        'M-6 36Q-3 5 -33 -7Q-45 -16 -21 -20Q-5 -31 10 -24Q39 -28 34 -15Q14 -6 8 35Z',
        flesh,
      );
      for (const i of [-28, -12, 4, 23])
        line(`M${i} -16Q${i / 6} -4 1 24`, ribs, 2.7);
    });
  }
  function crumble(x, y, size, dark, top) {
    g(Math.round(x), Math.round(y), Math.round(R() * 180), size, () => {
      p('M-16 0Q-16 -13 -6 -11Q2 -17 9 -9Q21 -8 14 5L7 12Q-12 16 -16 0', dark);
      p('M-14 -3Q-11 -13 -5 -10Q0 -16 8 -8L13 -3L5 1L0 -1Q-9 6 -14 -3', top);
    });
  }
  function scallions(x, y, w, h, count) {
    scatter(x, y, w, h, count, (a, b, j) => {
      const r = Math.round(R() * 180);
      e(a, b, 11, 6, c.pine, r);
      e(a, b - 2, 10, 5, j % 3 ? c.leaf : c.parsley, r);
      e(a, b - 2, 6, 2, c.pine, r);
    });
  }
  return { coil, shrimp, oyster, line, crumble, scallions };
}
