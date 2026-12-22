import { drawing } from '../drawing.mjs';

export default function render() {
  const { color: c, path, p, e, g, scatter, plate, R, svg } = drawing(972137);
  plate();
  e(270, 222, 163, 61, c.tomatoShade);
  e(267, 220, 161, 58, c.tomato);
  for (let i = 0; i < 4; i++)
    g(268, 201 - 32 * i, 0, 1, () => {
      p('M-137 -22L90 12L149 -36L149 4L92 55L-138 18Z', c.stew);
      p('M-137 -22L90 12L92 55L-138 18Z', c.beef);
      scatter(-20, 11, 100, 10, 21, (x, y, j) =>
        e(x, y, R() * 8, 3, j % 2 ? c.tomato : c.roast, R() * 50),
      );
      p(
        'M-140 6C-100 0 -99 23 -56 19S8 36 50 31Q65 29 92 40L150 -9L150 3L93 51Q64 39 49 43C6 45 -22 27 -56 29S-109 13 -140 17Z',
        c.gold,
      );
      path('M-137 4Q-95 11 -67 17T2 23T89 36L147 -9', 'none', c.vanilla, 5);
    });
  p('M132 90L216 43L419 72L358 135Z', c.caramel);
  p(
    'M129 88Q137 80 165 77L211 43Q252 39 282 52L402 64L421 77L355 124Q321 116 307 122T256 111L227 116Q208 112 202 102L150 100Z',
    c.gold,
  );
  p(
    'M140 85L216 51Q263 47 317 68Q379 59 399 79L355 115Q343 151 331 122Q320 98 272 109L261 151Q253 161 250 119Q249 96 186 96Z',
    c.vanilla,
  );
  scatter(274, 82, 107, 27, 42, (x, y, i) =>
    e(
      x,
      y,
      3 + R() * 14,
      R() * 5 + 2,
      [c.amber, c.caramel, c.cream, c.roast][i % 4],
      R() * 50,
    ),
  );
  scatter(267, 83, 115, 26, 30, (x, y, i) =>
    e(x, y, 2, 1, i % 3 ? c.basil : c.espresso, 12),
  );
  scatter(204, 254, 64, 15, 12, (x, y) => e(x, y, 4, 2, c.beef, 20));
  return svg();
}
