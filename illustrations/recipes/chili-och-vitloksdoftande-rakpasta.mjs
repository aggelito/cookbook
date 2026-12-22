import { drawing } from '../drawing.mjs';
import { pasta } from '../pasta.mjs';

export default function render() {
  const pen = drawing(8905);
  const { color: c, p, g, e, R, scatter, leaf, svg } = pen;
  const { coil, shrimp } = pasta(pen);

  e(282, 196, 226, 123, c.pine);
  e(282, 184, 230, 123, c.leaf);
  e(282, 183, 224, 117, c.cream);
  e(282, 183, 193, 99, c.pine);
  e(282, 183, 190, 96, c.porcelain);
  e(282, 177, 166, 83, c.honey);
  for (const a of [
    [208, 164, -25, 1.08],
    [344, 171, 29, 1.12],
    [276, 207, 0, 1.25],
    [283, 145, -9, 1.3],
  ])
    coil(...a, c.caramel, c.lemon, c.vanilla, 9);
  for (const [x, y] of [
    [147, 199],
    [255, 109],
    [321, 222],
    [388, 137],
    [250, 194],
  ]) {
    e(x, y, 23, 19, c.pepper);
    e(x, y - 5, 21, 15, c.tomato);
    e(x, y - 7, 13, 9, c.coral);
    e(x + 6, y - 9, 3, 2, c.lemon);
    e(x - 6, y - 6, 3, 2, c.lemon);
  }
  for (const a of [
    [186, 143, -27, 1],
    [220, 226, 99, 0.94],
    [303, 159, -75, 1.18],
    [388, 202, 154, 1],
    [333, 98, 22, 0.86],
  ])
    shrimp(...a);
  scatter(280, 172, 140, 83, 56, (x, y, i) =>
    e(x, y, i % 3 ? 5 : 3, 2.4, i % 3 ? c.parsley : c.pepper, R() * 180),
  );
  g(98, 86, -32, 1, () => {
    p('M-62 0A62 57 0 0 0 62 0Z', c.gold);
    p('M-57 0A57 46 0 0 0 57 0Z', c.cream);
    p(
      'M-51 4Q-48 24 -30 32L-6 4ZM-24 35Q0 45 21 36L0 6ZM27 32Q46 24 50 4H6Z',
      c.lemon,
    );
  });
  p('M407 308Q466 303 482 263C521 260 492 324 407 308', c.tomato);
  p('M478 268Q488 251 501 260L524 244L526 251L504 264L499 277Z', c.pine);
  return svg();
}
