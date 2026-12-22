import { drawing } from '../drawing.mjs';

export default function render() {
  const {
    color: c,
    path,
    p,
    e,
    g,
    rotate,
    scatter,
    leaf,
    R,
    svg,
  } = drawing(93371);
  e(281, 292, 177, 34, c.peach);
  e(250, 289, 107, 30, c.ink);
  e(250, 285, 102, 29, c.cobalt);
  p('M140 80L164 283Q250 327 335 283L359 80Z', c.ink);
  p('M147 80L171 279Q249 315 328 279L352 80Z', c.cream);
  p('M155 103L178 273Q242 305 321 273L345 103Z', c.leaf);
  p('M155 103L178 273Q242 303 298 282L318 100Z', c.custard);
  p('M158 104L174 218Q227 258 298 233L317 108Z', c.vanilla);
  e(249, 84, 110, 37, c.ink);
  e(249, 85, 103, 31, c.cream);
  e(249, 87, 96, 26, c.custard);
  for (let [x, y, a] of [
    [215, 76, 14],
    [267, 79, -22],
    [313, 88, 18],
    [246, 95, -4],
  ])
    g(x, y, a, 1, () => {
      p('M-23 -7L9 -21L26 -6L21 10L-11 17L-23 11Z', c.porcelain);
      p('M-23 -7L9 -21L26 -6L-7 6Z', c.paper);
    });
  scatter(245, 94, 83, 13, 35, (x, y, i) =>
    e(x, y, R() * 3, 2, i % 5 ? c.cream : c.leaf),
  );
  path('M177 133L187 216', 'none', c.cream, 8);
  path('M190 230L192 242', 'none', c.cream, 7);
  function lime(x, y, a, k) {
    g(x, y, a, k, () => {
      e(5, 5, 55, 52, c.pine);
      e(0, 0, 55, 52, c.leaf);
      e(0, 0, 49, 46, c.cream);
      for (let i = 0; i < 8; i++)
        rotate(0, 0, i * 45, () =>
          p('M2 -4L3 -42Q18 -42 29 -32Z', i % 2 ? c.lemon : c.custard),
        );
    });
  }
  lime(157, 74, -12, 0.94);
  e(396, 257, 66, 50, c.pine, -26);
  e(388, 247, 60, 43, c.leaf, -24);
  leaf(423, 217, -27, 0.87);
  leaf(421, 218, 36, 1);
  lime(352, 281, 18, 0.91);
  return svg();
}
