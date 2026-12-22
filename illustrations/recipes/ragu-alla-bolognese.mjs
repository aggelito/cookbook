import { drawing } from '../drawing.mjs';
import { pasta } from '../pasta.mjs';

export default function render() {
  const pen = drawing(4713);
  const { color: c, p, g, e, R, scatter, svg } = pen;
  const { line, coil, crumble } = pasta(pen);

  e(281, 203, 222, 128, c.wine);
  e(281, 188, 228, 132, c.roast);
  e(281, 188, 215, 121, c.porcelain);
  e(281, 187, 190, 109, c.stew);
  e(281, 187, 184, 104, c.cream);
  e(281, 183, 164, 90, c.beef);
  for (const a of [
    [210, 166, -24, 1.14],
    [353, 178, 29, 1.05],
    [271, 211, -5, 1.31],
  ])
    coil(...a, c.stew, c.copper, c.honey, 14);
  scatter(277, 173, 149, 78, 50, (x, y, i) =>
    crumble(x, y, 0.76, c.wine, i % 3 ? c.beef : c.roast),
  );
  for (const [x, y, r] of [
    [245, 135, -15],
    [313, 149, 27],
    [256, 178, -11],
  ])
    g(x, y, r, 1, () => {
      p(
        'M-107 -5C-109 -52 -28 -55 15 -13S94 19 109 -16L109 4C78 58 32 41 2 12S-83 -36 -107 14Z',
        c.stew,
      );
      p(
        'M-107 -8C-109 -55 -28 -58 15 -16S94 16 109 -19L109 -2C78 52 32 35 2 6S-83 -42 -107 8Z',
        c.honey,
      );
      line('M-97 -20Q-63 -56 -6 -20M21 7Q63 43 96 4', c.lemon, 5);
    });
  scatter(281, 162, 136, 68, 39, (x, y, i) =>
    crumble(
      x,
      y,
      0.28 + Math.round(R() * 6) / 10,
      c.stew,
      i % 3 ? c.beef : c.roast,
    ),
  );
  scatter(273, 163, 147, 83, 40, (x, y, i) =>
    g(x, y, R() * 180, 1, () =>
      p('M-5 -3H4L6 3H-4Z', i % 3 ? c.orange : c.bacon),
    ),
  );
  return svg();
}
