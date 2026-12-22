import { drawing } from '../drawing.mjs';
import { pasta } from '../pasta.mjs';

export default function render() {
  const pen = drawing(9748);
  const { color: c, p, g, e, R, scatter, svg } = pen;
  const { coil, shrimp } = pasta(pen);

  e(280, 205, 232, 121, c.ink);
  e(280, 190, 237, 126, c.cobalt);
  e(280, 190, 225, 117, c.cream);
  e(280, 190, 205, 108, c.cobalt);
  e(280, 190, 199, 102, c.porcelain);
  e(280, 185, 172, 90, c.crust);
  for (const a of [
    [192, 169, -17, 1],
    [349, 168, 12, 1.16],
    [269, 221, -6, 1.25],
    [259, 159, 8, 1.22],
  ])
    coil(...a, c.caramel, c.honey, c.custard, 10);
  for (const [x, y, r] of [
    [159, 146, 34],
    [269, 105, 19],
    [330, 181, -32],
    [236, 237, 24],
    [408, 174, 10],
  ])
    g(x, y, r, 1, () => {
      p('M-19 -15H20L24 11L-12 18Z', c.bacon);
      p('M-19 -15L13 -21L20 -8L-11 0Z', c.peach);
      e(20, 19, 17, 14, c.tomato);
      e(15, 14, 7, 3, c.coral);
    });
  shrimp(245, 155, 34, 1);
  shrimp(373, 224, -94, 0.95);
  shrimp(188, 220, -34, 0.87);
  for (const [x, y, r] of [
    [201, 120, -53],
    [331, 145, 38],
    [307, 204, 154],
    [151, 183, -99],
    [377, 170, 71],
  ])
    g(x, y, r, 1, () => {
      p('M0 8C-86 -48 -27 -111 -8 -63Q6 -29 0 8', c.ink);
      p('M-5 -4Q-62 -54 -21 -72Q-45 -48 -5 -4', c.cobalt);
      p('M0 8C-18 -89 67 -76 45 -31Q32 -6 0 8', c.ink);
      p('M4 0Q-2 -57 36 -53Q15 -48 4 0', c.cobalt);
      p('M6 -3Q2 -34 26 -41C53 -36 24 -7 6 -3', c.orange);
      e(23, -28, 11, 6, c.gold, -47);
    });
  scatter(282, 170, 163, 86, 45, (x, y, j) =>
    e(x, y, j % 3 ? 6 : 3, 2.4, c.parsley, R() * 180),
  );
  return svg();
}
