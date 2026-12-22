import { drawing } from '../drawing.mjs';
import { seafood } from '../fish.mjs';

export default function render() {
  const pen = drawing(6581);
  const { color: c, p, e, path, g, scatter, leaf, R, svg } = pen;
  const { shrimp } = seafood(pen);
  e(280, 199, 236, 120, c.ink);
  e(280, 188, 237, 121, c.basil);
  e(280, 185, 228, 113, c.leaf);
  e(280, 185, 219, 106, c.pine);
  function roll(x, y, r) {
    g(x, y, r, 1, () => {
      p(
        'M-125 -24Q-118 -46 -87 -47L102 -44Q139 -39 131 17Q128 51 98 51L-107 48Q-139 35 -125 -24',
        c.peach,
      );
      p(
        'M-126 -26Q-121 -49 -94 -48L102 -47Q139 -44 129 11Q127 42 100 43L-104 41Q-136 31 -126 -26',
        c.cream,
      );
      e(0, -4, 120, 40, c.porcelain);
      for (let j = 0; j < 6; j++)
        g(-6, 17 + j * 3, R() * 6 - 3, 1, () =>
          path(
            'M-100 -2Q-70 2 -12 -3T114 0',
            'none',
            [c.orange, c.leaf, c.cream][j % 3],
            4,
          ),
        );
      for (const a of [-97, -31, 39, 88]) leaf(a, 12, -33, 0.82);
      for (let i = 0; i < 3; i++) shrimp(-70 + i * 68, -6, i * 33 + 17, 0.86);
      p(
        'M-107 -43Q-83 -11 -104 37Q-129 43 -129 -6Q-128 -42 -107 -43M112 -41Q97 -11 107 38Q132 35 129 -13Q125 -38 112 -41',
        c.porcelain,
      );
      path(
        'M-100 -32Q-76 -40 25 -37M48 -36L84 -35M-93 31L47 36',
        'none',
        c.paper,
        5,
      );
    });
  }
  roll(210, 119, -22);
  roll(246, 192, -19);
  roll(315, 258, -9);
  e(422, 132, 79, 59, c.ink);
  e(422, 110, 82, 55, c.cobalt);
  e(422, 106, 77, 50, c.cream);
  e(422, 107, 67, 42, c.espresso);
  e(422, 114, 63, 34, c.stew);
  scatter(423, 111, 51, 27, 25, (a, b, i) =>
    e(a, b, 3 + R() * 5, 3, i % 4 ? c.peach : c.honey, i * 33),
  );
  leaf(121, 264, 139, 0.74);
  leaf(121, 264, 93, 0.7);
  leaf(121, 264, 47, 0.65);
  return svg();
}
