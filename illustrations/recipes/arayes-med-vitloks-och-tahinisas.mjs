import { drawing } from '../drawing.mjs';

export default function render() {
  const pen = drawing(1773);
  const { color: c, p, e, g, scatter, herb, leaf, R, svg } = pen;
  e(273, 204, 226, 122, c.ink);
  e(273, 192, 229, 125, c.pine);
  e(273, 192, 212, 111, c.vanilla);
  e(273, 190, 195, 99, c.porcelain);
  function pita(x, y, r) {
    g(x, y, r, 1, () => {
      p('M-126 1C-130 -103 91 -120 125 -8L122 24Q80 39 -118 31Z', c.roast);
      p('M-123 0L124 -6L120 19Q98 29 -116 24Z', c.espresso);
      for (let j = 0; j < 32; j++)
        e(
          -111 + j * 7,
          7 + R() * 11,
          5 + R() * 8,
          4 + R() * 5,
          [c.stew, c.plum, c.beef, c.burgundy][j % 4],
          R() * 50,
        );
      scatter(0, 12, 107, 9, 16, (a, b, j) =>
        e(a, b, 4, 2, j % 2 ? c.leaf : c.peach, j * 43),
      );
      p('M-126 2C-126 -105 93 -121 125 -6Q70 6 -126 2', c.honey);
      p(
        'M-126 2C-126 -105 93 -121 125 -6Q77 -15 53 -8Q32 -17 11 -9Q-57 -5 -126 2',
        c.custard,
      );
      scatter(0, -37, 96, 29, 44, (a, b, j) =>
        e(
          a,
          b,
          3 + R() * 15,
          2 + R() * 5,
          j % 5 ? c.caramel : c.stew,
          R() * 28 - 17,
        ),
      );
      p('M-123 3Q0 3 125 -7L121 0Q49 12 -121 9Z', c.peach);
    });
  }
  pita(186, 134, -13);
  pita(322, 178, 15);
  pita(220, 241, -8);
  e(411, 234, 79, 56, c.ink);
  e(411, 218, 82, 52, c.cobalt);
  e(411, 216, 73, 45, c.cream);
  e(411, 215, 66, 39, c.peach);
  p(
    'M351 224C341 193 420 166 457 207C431 187 371 198 386 219C392 205 444 196 474 219Q458 249 412 254Q368 255 351 224',
    c.cream,
  );
  scatter(413, 215, 49, 24, 18, (x, y, i) =>
    e(x, y, 5, 2, i % 3 ? c.parsley : c.gold, i * 74),
  );
  leaf(335, 95, -7);
  leaf(335, 95, -69, 0.78);
  herb(334, 96, 9);
  return svg();
}
