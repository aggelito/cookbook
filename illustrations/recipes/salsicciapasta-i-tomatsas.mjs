import { drawing } from '../drawing.mjs';
import { pasta } from '../pasta.mjs';

export default function render() {
  const pen = drawing(1537);
  const { color: c, p, g, e, R, scatter, leaf, svg } = pen;
  const { line, crumble } = pasta(pen);

  p('M336 117L500 21Q540 1 540 36Q540 50 518 57L355 134Z', c.ink);
  e(514, 36, 13, 6, c.paper, -25);
  e(248, 201, 206, 132, c.ink);
  e(248, 185, 210, 133, c.pine);
  e(248, 183, 199, 124, c.ink);
  e(248, 184, 190, 115, c.pepper);
  e(248, 182, 183, 106, c.tomato);
  scatter(245, 179, 161, 96, 44, (x, y) => crumble(x, y, 1, c.wine, c.roast));
  for (const [x, y, r] of [
    [145, 127, 138],
    [225, 98, 19],
    [316, 111, -11],
    [367, 167, 55],
    [198, 151, 35],
    [114, 184, 99],
    [158, 228, 20],
    [268, 141, -35],
    [318, 208, 156],
    [368, 221, -51],
    [222, 203, 103],
    [254, 250, 6],
    [277, 182, 16],
  ])
    g(x, y, r, 1, () => {
      p('M-34 -21H32Q46 1 31 22H-34Q-56 2 -34 -21', c.beef);
      p('M-34 -21H32Q44 -9 36 10H-35Z', c.orange);
      line('M-38 -13H29M-40 -5H31M-38 4H26', c.honey, 3);
      e(32, 0, 13, 22, c.apricot);
      e(33, 0, 9, 16, c.stew, 3);
      e(35, 5, 6, 9, c.beef);
    });
  scatter(246, 176, 154, 86, 26, (x, y, i) =>
    crumble(x, y, i % 3 ? 0.64 : 1, c.stew, c.roast),
  );
  leaf(242, 146, -112, 1);
  leaf(242, 146, -24, 1.3);
  leaf(243, 145, 49, 0.86);
  leaf(333, 235, 0, 0.84);
  leaf(136, 194, 163, 0.81);
  scatter(257, 178, 156, 87, 32, (x, y) =>
    e(x, y, 4, 1.6, c.custard, R() * 180),
  );
  return svg();
}
