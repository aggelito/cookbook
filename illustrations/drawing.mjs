import { palette as color } from './palette.mjs';
export function drawing(seed) {
  const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let s =
    '<svg xmlns="http://www.w3.org/2000/svg" width="560" height="360" viewBox="0 0 560 360">';
  const path = (d, f, stroke = 'none', w = 1) => {
      s += `<path d="${d}" fill="${f}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"/>`;
    },
    rotate = (x, y, r, fn) => {
      s += `<g transform="translate(${x} ${y}) rotate(${r})">`;
      fn();
      s += '</g>';
    },
    p = (d, f) => (s += `<path d="${d}" fill="${f}"/>`),
    e = (x, y, a, b, c, r = 0) =>
      (s += `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" transform="rotate(${r} ${x} ${y})" fill="${c}"/>`),
    g = (x, y, r, k, fn) => {
      s += `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">`;
      fn();
      s += '</g>';
    },
    scatter = (x, y, w, h, n, fn) => {
      for (let j = 0; j < n; j++) {
        let a = R() * 6.283,
          b = Math.sqrt(R());
        fn(x + w * b * Math.cos(a), y + h * b * Math.sin(a), j);
      }
    },
    leaf = (x, y, r, k = 1) =>
      g(x, y, r, k, () => {
        p('M0 0Q-7 -38 54 -30Q39 9 0 0', color.basil);
        p('M0 0Q8 -40 54 -30Z', color.leaf);
      }),
    herb = (x, y, r) =>
      g(x, y, r, 1, () => {
        for (let i of [-65, 0, 65]) e(0, 0, 9, 3.8, color.basil, i);
      }),
    plate = () => {
      e(273, 204, 217, 126, color.ink);
      e(273, 193, 221, 129, color.cobalt);
      e(273, 193, 212, 121, color.cream);
      e(273, 192, 178, 99, color.cobalt);
      e(273, 193, 174, 95, color.porcelain);
      for (let j = 0; j < 32; j++) {
        let a = (j * Math.PI) / 16;
        e(
          273 + 195 * Math.cos(a),
          193 + 109 * Math.sin(a),
          8,
          3,
          color.cobalt,
          j * 11.25 + 90,
        );
      }
    };
  return {
    color,
    path,
    rotate,
    p,
    e,
    g,
    scatter,
    leaf,
    herb,
    plate,
    R,
    svg: () => s + '</svg>',
  };
}
