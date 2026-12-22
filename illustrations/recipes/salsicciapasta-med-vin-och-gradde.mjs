import { drawing } from '../drawing.mjs';
import { pasta } from '../pasta.mjs';

export default function render() {
  const pen = drawing(8321);
  const { color: c, p, g, e, R, scatter, svg } = pen;
  const { line, crumble } = pasta(pen);

  e(282, 212, 214, 119, c.ink);
  e(282, 193, 227, 128, c.cobalt);
  e(282, 192, 218, 120, c.cream);
  for (let i = 0; i < 42; i++) {
    const a = (i * Math.PI) / 21;
    g(282 + 200 * Math.cos(a), 192 + 106 * Math.sin(a), (i * 360) / 42, 1, () =>
      p('M-8 -8L9 0L-8 8L0 0Z', c.cobalt),
    );
  }
  e(282, 190, 184, 94, c.cobalt);
  e(282, 189, 180, 90, c.porcelain);
  e(282, 181, 163, 88, c.bacon);
  scatter(276, 179, 142, 79, 44, (x, y) => crumble(x, y, 1, c.stew, c.roast));
  for (const [x, y, r] of [
    [185, 127, -33],
    [259, 111, 12],
    [349, 128, 35],
    [134, 176, 90],
    [216, 164, 45],
    [310, 149, 154],
    [390, 164, 41],
    [175, 206, 29],
    [239, 232, 26],
    [300, 206, 119],
    [359, 213, -16],
    [303, 245, 0],
    [215, 189, -22],
    [279, 154, 62],
    [342, 185, -40],
    [264, 193, 17],
  ])
    g(x, y, r, 1, () => {
      p('M-49 -14H29L52 15H-25Z', c.roast);
      p('M-49 -14H29L49 11H-29Z', c.apricot);
      p('M-49 -14H29L36 -5H-42Z', c.custard);
      line('M-30 3H29', c.honey, 3);
      e(39, -1, 7, 18, c.vanilla, -39);
      e(39, -1, 4, 13, c.caramel, -39);
    });
  scatter(278, 177, 142, 78, 32, (x, y, j) =>
    crumble(x, y, j % 3 ? 0.76 : 1.04, c.stew, c.roast),
  );
  scatter(284, 178, 148, 77, 52, (x, y, j) =>
    g(x, y, R() * 180, 1, () =>
      p('M-7 -3L7 -2L3 4H-4Z', j % 3 ? c.parsley : c.pine),
    ),
  );
  return svg();
}
