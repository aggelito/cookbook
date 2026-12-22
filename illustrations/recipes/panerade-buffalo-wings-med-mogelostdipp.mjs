import { kitchen } from '../roast.mjs';

export default function render() {
  const { color: c, svg, g, e, p, crumbs, cup } = kitchen(85337);
  e(276, 199, 229, 112, c.ink);
  e(276, 187, 233, 113, c.tomatoShade);
  e(276, 183, 224, 105, c.porcelain);
  p('M68 193L133 65L272 87L419 56L491 190L372 294L224 268L145 282Z', c.peach);
  for (let i = 0; i < 6; i++)
    g(327 + i * 12, 111 + i * 9, -45 + i * 6, 1, () => {
      p('M-75 -14L83 -9L82 10L-76 9Z', i % 3 ? c.parsley : c.beef);
      p('M-75 -14L83 -9L78 3L-69 1Z', i % 3 ? c.leaf : c.orange);
      p('M-75 -14L83 -9L76 -5L-65 -8Z', i % 3 ? c.custard : c.apricot);
    });
  for (const [x, y, a, k] of [
    [208, 105, 4, 0.86],
    [154, 150, 150, 0.94],
    [276, 137, 24, 1],
    [203, 175, 17, 1],
    [311, 194, 158, 0.98],
    [134, 209, 34, 0.86],
    [234, 232, -12, 1.05],
  ])
    g(x, y, a, k, () => {
      p(
        'M-71 5Q-78 -17 -56 -28L-38 -37Q-4 -46 23 -21L53 -18Q82 -13 67 11L43 22Q14 17 -8 34Q-58 52 -71 5',
        c.wine,
      );
      p(
        'M-70 -6L-58 -24L-44 -24L-38 -35Q-5 -44 20 -22L56 -19L70 -7L61 10L42 9L25 16L7 15Q-22 39 -45 24L-62 23Z',
        c.tomato,
      );
      p(
        'M-64 -7L-46 -25L-35 -22Q-23 -42 4 -24L14 -13L-5 -16L-22 -8L-26 -14Z M19 0L42 -13L58 -10L39 -6Z',
        c.orange,
      );
      e(-22, -25, 10, 3, c.custard, -17);
      crumbs(-18, -5, 44, 24, 22, [c.beef, c.honey, c.chilli], 3.1);
    });
  cup(447, 180, 0.79, c.stew, c.cream, c.pepper);
  e(443, 182, 47, 19, c.tomato);
  e(461, 174, 16, 3, c.melon, 11);
  cup(389, 243, 1.06, c.cobalt, c.ink, c.cream);
  p('M329 247Q361 269 420 239Q384 274 329 247', c.porcelain);
  crumbs(390, 245, 58, 25, 24, [c.cobalt, c.peach, c.ink, c.pine], 3.1);
  return svg();
}
