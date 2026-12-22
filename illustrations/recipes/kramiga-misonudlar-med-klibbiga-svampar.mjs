import { drawing } from '../drawing.mjs';
import { pasta } from '../pasta.mjs';

export default function render() {
  const pen = drawing(7853);
  const { color: c, p, g, e, R, scatter, svg } = pen;
  const { line, oyster, scallions } = pasta(pen);

  e(279, 306, 96, 32, c.ink);
  p('M78 144Q112 318 279 321Q448 319 480 144Z', c.ink);
  p('M101 178Q133 295 274 307Q409 303 454 189Z', c.cobalt);
  for (let i = -5; i <= 5; i++)
    g(279 + i * 26, 283 - i * i * 1.65, i * 6, 1, () =>
      p('M0 16L-6 -20H6Z', c.porcelain),
    );
  e(279, 148, 202, 108, c.ink);
  e(279, 147, 193, 99, c.cream);
  e(279, 149, 184, 91, c.caramel);
  e(279, 155, 181, 85, c.peach);
  scatter(276, 151, 164, 77, 32, (x, y) => e(x, y, 5, 3, c.copper));
  for (let i = 0; i < 7; i++)
    g(151 + i * 12, 113 + i * 9, -9, 1, () => {
      const wave = 'M-12 26Q-1 -16 35 14T110 8T184 3';
      line(wave, c.caramel, 11);
      line(wave, c.vanilla, 7);
    });
  for (const a of [
    [253, 98, -35, 0.94],
    [311, 98, 17, 1.2],
    [385, 132, 79, 1],
    [344, 171, 122, 0.78],
  ])
    oyster(...a, c.espresso, c.stew, c.copper);
  for (const [x, y, r] of [
    [169, 122, -33],
    [197, 177, 22],
  ])
    g(x, y, r, 1, () => {
      e(0, 3, 47, 37, c.roast);
      p('M-46 0C-46 -47 47 -48 47 0S-46 45 -46 0', c.cream);
      e(6, 1, 26, 23, c.orange);
      e(3, -2, 22, 18, c.gold);
      e(-3, -8, 8, 4, c.lemon, -18);
    });
  for (let j = 0; j < 4; j++)
    g(210 + j * 4, 188 + j * 9, -3, 1, () => {
      const strand = 'M0 0C48 34 71 -28 122 1Q158 17 182 -9';
      line(strand, c.caramel, 11);
      line(strand, c.custard, 7);
    });
  scallions(272, 146, 40, 33, 17);
  scatter(274, 147, 116, 69, 32, (x, y, i) =>
    e(x, y, 3, 1.7, i % 3 ? c.pepper : c.ink, R() * 180),
  );
  return svg();
}
