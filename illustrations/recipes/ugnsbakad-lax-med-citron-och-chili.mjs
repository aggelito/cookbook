import { drawing } from '../drawing.mjs';

export default function render() {
  const pen = drawing(6548);
  const { color: c, p, e, path, g, scatter, R, svg } = pen;
  g(280, 186, -5, 1, () => {
    p(
      'M-220 -46C-304 -53 -274 38 -219 31L219 31C291 29 288 -60 219 -47Z',
      c.wine,
    );
    e(-237, -12, 17, 20, c.cream);
    e(237, -12, 17, 20, c.cream);
    p(
      'M-226 -35Q-238 -123 -129 -119L137 -119Q237 -121 226 -28L207 88Q204 137 129 137H-139Q-208 137 -210 86Z',
      c.wine,
    );
    p(
      'M-225 -50Q-230 -121 -141 -124H146Q232 -123 226 -43L217 59Q218 109 145 110H-154Q-220 106 -219 55Z',
      c.tomato,
    );
    p(
      'M-214 -50Q-213 -114 -131 -113H133Q222 -113 213 -39L205 49Q204 97 136 97H-134Q-205 97 -206 55Z',
      c.cream,
    );
    p(
      'M-203 -43Q-202 -101 -122 -101H132Q208 -100 201 -36L192 46Q192 87 129 87H-131Q-192 86 -195 52Z',
      c.caramel,
    );
    function lemon(x, y, r) {
      g(x, y, r, 1, () => {
        e(0, 3, 51, 36, c.amber);
        e(0, 0, 51, 35, c.lemon);
        e(0, 0, 45, 30, c.cream);
        for (let i = 0; i < 8; i++) {
          const t = (i * Math.PI) / 4;
          p(
            `M0 0L${40 * Math.cos(t)} ${26 * Math.sin(t)} Q${49 * Math.cos(t + 0.35)} ${33 * Math.sin(t + 0.35)} ${40 * Math.cos(t + 0.68)} ${26 * Math.sin(t + 0.68)}Z`,
            c.lemon,
          );
        }
      });
    }
    for (let j = 0; j < 3; j++) {
      for (let i = 0; i < 4; i++)
        g(-139 + i * 92, -73 + j * 57 + R() * 8, R() * 20 - 10, 1, () => {
          p('M-45 -16L41 -16L43 25L25 39L-40 34Z', c.beef);
          p('M-44 -11L33 -1L28 34L-40 30Z', c.coral);
          p('M-46 -14L-28 -37L41 -27L28 8L-43 4Z', c.salmon);
          for (let a = -32; a <= 10; a += 20)
            g(a, 2, 0, 1, () =>
              p('M0 0Q1 -20 20 -35L27 -34Q10 -17 5 1L12 27Z', c.peach),
            );
          scatter(0, -15, 31, 14, 6, (a, b) => e(a, b, 2, 1.6, c.ink));
        });
      lemon([33, -122, 93][j], -81 + j * 58, [14, -22, 17][j]);
    }
    for (const [a, b] of [
      [-142, -84],
      [83, -72],
      [156, -58],
      [-72, -21],
      [21, -16],
      [138, 19],
      [-125, 53],
      [-29, 45],
      [57, 57],
    ])
      g(a, b, R() * 65 - 35, 1, () => {
        path(
          'M-15 0C-12 -14 14 -13 15 -2C19 13 -14 14 -15 0',
          'none',
          c.pepper,
          8,
        );
        e(-6, 3, 3, 2, c.custard);
      });
  });
  return svg();
}
