import { drawing } from '../drawing.mjs';
import { pasta } from '../pasta.mjs';

export default function render() {
  const pen = drawing(6209);
  const { color: c, p, g, e, R, scatter, leaf, plate, svg } = pen;
  const { coil, crumble } = pasta(pen);

  plate();
  e(270, 187, 154, 88, c.crust);
  for (const a of [
    [211, 164, -22, 1],
    [337, 166, 24, 1],
    [262, 218, -4, 1.29],
    [279, 198, 9, 1.4],
    [265, 163, -4, 1.53],
  ])
    coil(...a, c.roast, c.honey, c.lemon, 6);
  p(
    'M150 167Q132 135 183 122Q190 64 272 87Q337 61 361 118Q437 136 377 179Q380 211 313 201Q269 249 211 195Q152 208 150 167',
    c.beef,
  );
  scatter(268, 147, 114, 61, 83, (x, y, j) =>
    crumble(
      x,
      y,
      0.4 + Math.round(R() * 6) / 10,
      c.stew,
      j % 3 ? c.beef : c.tomato,
    ),
  );
  scatter(267, 151, 115, 62, 52, (x, y, j) =>
    g(x, y, R() * 180, 1, () =>
      p('M-4 -4H5L3 4H-3Z', j % 3 ? c.orange : c.leaf),
    ),
  );
  scatter(275, 137, 87, 48, 42, (x, y) => e(x, y, 8, 2, c.vanilla, R() * 150));
  g(377, 98, -29, 1, () => {
    p('M0 -7L150 -12Q174 0 150 12L0 7Z', c.ink);
    e(-28, 0, 55, 32, c.ink);
    e(-33, -4, 46, 26, c.cobalt);
    e(-39, 1, 39, 20, c.beef);
    scatter(-39, 0, 31, 11, 12, (x, y) =>
      crumble(x, y, 0.54, c.stew, c.tomato),
    );
  });
  return svg();
}
