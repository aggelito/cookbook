import { drawing } from '../drawing.mjs';

export default function render() {
  const { color: c, plate, path, p, e, g, scatter, R, svg } = drawing(724391);
  g(19, -4, 0, 0.95, plate);
  p(
    'M114 206L114 128Q196 169 400 123L401 192L247 211L262 261Q162 270 114 206',
    c.ink,
  );
  e(257, 184, 145, 77, c.espresso);
  e(257, 131, 144, 76, c.plum);
  e(253, 128, 134, 69, c.espresso);
  scatter(249, 128, 127, 63, 69, (x, y, i) =>
    e(x, y, 1 + R() * 6, 1 + R(), i % 3 ? c.plum : c.stew, R() * 170),
  );
  p('M251 133L401 129L401 193L263 251Z', c.plum);
  p('M251 133L263 251L261 203Z', c.espresso);
  p('M256 191L405 184L411 222L265 262Z', c.porcelain);
  g(39, 44, 0, 1, () => {
    p('M247 140L400 145Q392 216 268 215Z', c.espresso);
    p('M268 210Q383 202 400 145L400 193Q376 253 269 254Z', c.ink);
    p('M247 140L268 210L269 254L247 186Z', c.plum);
    path('M270 208Q342 207 383 169', 'none', c.plum, 6);
    e(326, 154, 46, 22, c.peach);
    p(
      'M284 154C273 137 300 135 301 124Q306 113 318 99Q366 116 357 133C399 166 294 182 284 154',
      c.cream,
    );
    p('M300 137Q349 133 319 102Q368 126 300 137', c.porcelain);
  });
  for (let [x, y] of [
    [197, 253],
    [167, 241],
    [193, 222],
    [219, 233],
    [227, 262],
  ]) {
    e(x, y, 15, 14, c.wine);
    e(x, y - 3, 13, 12, c.pepper);
    e(x - 4, y - 8, 4, 2, c.salmon);
  }
  return svg();
}
