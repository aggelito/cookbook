import { kitchen } from '../roast.mjs';

export default function render() {
  const { color: c, svg, e, p, g, mash, crumbs, scatter } = kitchen(73912);
  e(281, 193, 213, 139, c.ink);
  e(281, 183, 218, 139, c.cobalt);
  e(281, 183, 211, 133, c.cream);
  e(281, 184, 188, 115, c.cobalt);
  e(281, 184, 185, 111, c.porcelain);
  mash(216, 139, -9, 1.18);
  e(345, 134, 70, 37, c.basil, 13);
  scatter(350, 131, 72, 37, 69, (x, y) => {
    x = Math.round(x);
    y = Math.round(y);
    e(x, y, 11, 10, c.pine);
    e(x, y - 3, 10, 9, c.leaf);
    e(x - 3, y - 6, 3, 2, c.custard);
  });
  e(389, 210, 49, 34, c.wine, -21);
  scatter(386, 207, 48, 30, 27, (x, y) => {
    x = Math.round(x);
    y = Math.round(y);
    e(x, y, 11, 10, c.wine);
    e(x, y - 3, 10, 9, c.pepper);
    e(x - 3, y - 6, 4, 2, c.salmon, -30);
  });
  e(247, 228, 123, 53, c.gold, 8);
  g(235, 202, 8, 1, () => {
    p(
      'M-105 -3C-107 -74 72 -95 104 -21Q126 46 36 65C-35 79 -107 56 -105 -3',
      c.stew,
    );
    e(0, -9, 105, 66, c.caramel);
    e(-6, -15, 96, 59, c.honey);
    p(
      'M-102 -14Q-72 -86 21 -73Q-71 -68 -102 -14M-47 20Q45 57 91 -13Q83 29 28 40Q-31 50 -47 20',
      c.crust,
    );
    crumbs(-3, -13, 96, 54, 132, [c.beef, c.crust, c.vanilla, c.roast], 2.7);
    p(
      'M-63 -15Q-73 -30 -40 -31Q-6 -28 6 -43Q40 -47 39 -28Q38 -14 62 -16Q75 -1 49 1Q29 7 28 25Q14 39 5 17Q-5 -3 -48 -8Z',
      c.gold,
    );
    p('M-54 -22Q-27 -22 5 -34Q-12 -17 -54 -22', c.cream);
  });
  return svg();
}
