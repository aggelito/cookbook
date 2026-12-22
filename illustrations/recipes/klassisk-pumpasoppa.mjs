import { drawing } from '../drawing.mjs';
import { ingredients } from '../stews.mjs';

export default function render() {
  const d = drawing(8937);
  const { color: c, e, p, R, scatter, svg } = d;
  const { bread, flecks } = ingredients(d);

  bread(413, 114, 42, 1.21);
  bread(382, 99, 27, 1.22);
  e(243, 303, 85, 27, c.ink);
  e(243, 296, 82, 24, c.cobalt);
  p('M48 154C62 368 419 377 436 154', c.ink);
  p('M57 155C78 359 410 362 427 155', c.porcelain);
  p('M61 159Q89 305 268 295Q349 290 406 175', c.cream);
  e(242, 155, 194, 111, c.ink);
  e(242, 155, 187, 104, c.cream);
  e(242, 155, 173, 91, c.cobalt);
  e(242, 156, 167, 85, c.roast);
  e(242, 163, 161, 77, c.orange);
  p('M93 161C111 71 388 71 390 163C366 103 146 101 93 161', c.honey);
  p(
    'M350 132C416 223 122 267 118 160C116 97 336 87 330 155C326 202 171 215 174 163C176 137 274 132 278 155C258 143 185 147 187 163C189 191 310 184 316 154C322 105 129 114 132 164C140 244 399 214 350 132',
    c.vanilla,
  );
  scatter(242, 162, 131, 55, 18, (x, y, i) =>
    e(x, y, 3 + R() * 7, 2 + R() * 3, i % 2 ? c.gold : c.lemon, -12),
  );
  flecks(239, 161, 109, 48, 35, c.espresso);
  return svg();
}
