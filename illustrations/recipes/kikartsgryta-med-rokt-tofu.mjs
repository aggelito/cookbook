import { drawing } from '../drawing.mjs';
import { ingredients } from '../stews.mjs';

export default function render() {
  const d = drawing(443);
  const { color: c, e, p, g, scatter, leaf, herb, svg } = d;
  const { rice, lime, dice, flecks } = ingredients(d);

  p('M61 164Q90 330 277 329Q458 331 493 164', c.ink);
  p('M73 174Q108 320 277 317Q433 321 482 178', c.pine);
  p('M125 259Q273 332 430 245Q284 348 125 259', c.leaf);
  g(0, -18, 0, 1, () => {
    e(278, 185, 217, 121, c.ink);
    e(278, 185, 210, 113, c.leaf);
    e(278, 185, 202, 105, c.pine);
    e(278, 187, 190, 97, c.peach);
    rice(330, 174, 119, 77);
    rice(215, 204, 100, 66);
    p(
      'M108 195C82 159 176 98 226 108Q299 86 322 119C367 111 356 155 381 166Q427 209 357 222C352 250 280 232 262 256C195 278 90 251 108 195',
      c.roast,
    );
    e(241, 180, 133, 72, c.copper, -4);
    scatter(239, 177, 128, 67, 49, (x, y) => {
      e(x, y, 14, 12, c.beef);
      e(x - 1, y - 3, 13, 11, c.honey);
      e(x - 4, y - 6, 6, 4, c.custard, -25);
      e(x + 6, y - 2, 3, 2, c.crust, -55);
    });
    for (const [x, y, a] of [
      [156, 162, 19],
      [235, 115, 22],
      [290, 153, -18],
      [212, 190, -19],
      [340, 203, 20],
      [257, 231, 14],
    ]) {
      dice(x, y, a, 1.07, c.stew, c.custard, c.caramel);
      flecks(x, y - 11, 13, 6, 5, c.roast);
    }
    leaf(187, 151, -30, 0.73);
    leaf(313, 186, -37, 0.61);
    leaf(178, 214, 209, 0.81);
    scatter(246, 175, 101, 58, 11, (x, y) => herb(x, y, 45));
  });
  lime(453, 248, -19, 1.3);
  return svg();
}
