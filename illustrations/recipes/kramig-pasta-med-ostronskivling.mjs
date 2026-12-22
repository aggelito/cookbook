import { drawing } from '../drawing.mjs';
import { pasta } from '../pasta.mjs';

export default function render() {
  const pen = drawing(3094);
  const { color: c, p, g, e, R, scatter, svg } = pen;
  const { coil, oyster } = pasta(pen);

  g(266, 187, -7, 1, () => {
    p(
      'M-191 -106Q-249 -105 -232 -23L-216 81Q-213 134 -147 136L171 131Q237 127 228 68L218 -67Q208 -114 162 -112Z',
      c.ink,
    );
    p(
      'M-191 -118Q-249 -117 -232 -35L-216 69Q-213 122 -147 124L171 119Q237 115 228 56L218 -79Q208 -126 162 -124Z',
      c.pine,
    );
    p(
      'M-173 -102Q-229 -101 -217 -39L-203 59Q-200 107 -143 109L164 104Q217 101 214 53L204 -69Q196 -110 157 -109Z',
      c.cream,
    );
    e(0, 0, 180, 94, c.peach);
    for (const a of [
      [-84, -8, -12, 0.96],
      [82, -12, 28, 1],
      [9, 36, 1, 1.3],
      [-13, -30, -7, 1.18],
    ])
      coil(...a, c.caramel, c.custard, c.cream, 13);
    for (const a of [
      [-112, -27, -60, 0.96],
      [-45, -52, 12, 1],
      [94, -19, 101, 1.06],
      [47, -43, 40, 0.72],
      [-62, 36, -131, 0.91],
      [42, 33, 166, 0.8],
    ])
      oyster(...a, c.espresso, c.roast, c.peach);
    scatter(0, -6, 155, 83, 56, (x, y, i) =>
      e(x, y, i % 3 ? 2.3 : 6, 2, i % 3 ? c.ink : c.parsley, R() * 180),
    );
  });
  oyster(476, 250, 51, 1.1, c.plum, c.peach, c.roast);
  oyster(447, 248, 1, 0.84, c.espresso, c.porcelain, c.roast);
  return svg();
}
