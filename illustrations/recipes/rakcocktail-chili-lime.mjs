import { drawing } from '../drawing.mjs';
import { seafood } from '../fish.mjs';

export default function render() {
  const pen = drawing(8073);
  const { color: c, p, e, path, g, scatter, herb, leaf, R, svg } = pen;
  const { wedge, shrimp } = seafood(pen);
  e(277, 313, 84, 21, c.ink);
  e(277, 308, 83, 19, c.cobalt);
  e(277, 306, 65, 13, c.porcelain);
  p('M253 204H302Q276 295 318 307Q277 321 232 307Q277 294 253 204', c.cobalt);
  p('M273 226H282L279 292L264 306L271 289Z', c.cream);
  p('M111 104Q123 158 242 234Q279 253 317 234Q439 143 443 104Z', c.ink);
  p('M112 103Q144 157 248 225Q277 243 313 224Q424 140 442 103Z', c.cobalt);
  p('M135 111L241 202Q280 233 324 199L419 109Z', c.pine);
  for (let i = 0; i < 5; i++)
    for (let j = -4 + i; j <= 4 - i; j++)
      g(278 + j * 26, 121 + 20 * i, R() * 34 - 17, 1, () =>
        p(
          'M-13 -13L13 -12L15 10L-12 14Z',
          [c.leaf, c.parsley, c.custard, c.basil][Math.floor(R() * 4)],
        ),
      );
  e(277, 106, 166, 54, c.cream);
  e(277, 106, 158, 48, c.basil);
  for (let i = 0; i < 13; i++) leaf(170 + i * 18, 106, 26 * i, 0.98);
  wedge(385, 54, 28, 1.16);
  shrimp(212, 83, 58, 1.27);
  shrimp(324, 86, -23, 1.18);
  shrimp(270, 67, 145, 1);
  shrimp(232, 123, -26, 1);
  shrimp(306, 112, 171, 1.1);
  scatter(276, 102, 115, 41, 35, (a, b, i) =>
    i % 5
      ? e(a, b, 6, 4, i % 3 ? c.pepper : c.plum, i * 43)
      : herb(a, b, i * 43),
  );
  shrimp(145, 119, 130, 1.12);
  shrimp(399, 121, 65, 1.18);
  path('M201 161L245 195M255 201L264 207', 'none', c.cream, 7);
  g(125, 261, -16, 1, () => {
    p('M-53 28L5 -58L56 32Z', c.crust);
    p('M-54 21L5 -61L55 26Z', c.gold);
    scatter(1, 1, 24, 18, 14, (a, b) => e(a, b, 3, 2, c.caramel));
  });
  wedge(415, 256, -16, 1.05);
  return svg();
}
