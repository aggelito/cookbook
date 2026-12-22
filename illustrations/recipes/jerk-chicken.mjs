import { kitchen } from '../roast.mjs';

export default function render() {
  const { color: c, svg, p, e, g, crumbs, path } = kitchen(90347);
  g(278, 189, -8, 1, () => {
    e(0, 12, 231, 114, c.ink);
    e(0, 0, 234, 118, c.gold);
    e(0, 0, 220, 108, c.pine);
    for (let i = -3; i <= 3; i++)
      path(`M${i * 48 - 30} 44l75 -93`, 'none', c.basil, 18);
  });
  function leg(x, y, a, k) {
    g(x, y, a, k, () => {
      p(
        'M39 -6Q84 -6 99 -19C97 -38 118 -36 119 -26Q142 -14 119 -3Q108 -8 102 -4L47 20',
        c.peach,
      );
      p('M96 -18Q103 -40 118 -27L109 -20L56 2Z', c.cream);
      p(
        'M-97 5Q-94 -54 -36 -61C27 -70 30 -28 78 -33Q104 -13 81 13C35 15 23 62 -45 57Q-102 55 -97 5',
        c.espresso,
      );
      p(
        'M-91 -4Q-75 -64 -24 -54C17 -54 27 -18 77 -29L87 -10L64 6Q41 4 15 27L-30 41Q-94 45 -91 -4',
        c.beef,
      );
      p(
        'M-78 -17Q-57 -50 -15 -45L16 -23L-14 -24L-7 -14L-43 -22Z M22 11L56 -13L81 -18L54 -2Z',
        c.copper,
      );
      for (const i of [-65, -36, -6, 25])
        g(i, -6, -21, 1, () =>
          p('M-6 -33L1 -40L7 -15L3 -17L6 32L-2 38L-8 9L-4 9Z', c.espresso),
        );
      crumbs(-20, -6, 68, 43, 59, [c.ink, c.wine, c.caramel, c.espresso], 3);
    });
  }
  leg(235, 130, -25, 0.95);
  leg(311, 203, -13, 1.12);
  for (const [x, y, a] of [
    [151, 218, 35],
    [187, 249, 9],
  ])
    g(x, y, a, 1, () => {
      p('M-55 0Q-48 61 10 52Q51 42 55 0Z', c.basil);
      p('M-55 0Q-31 81 42 27L55 0Z', c.leaf);
      p('M-49 0Q-14 68 42 19L50 0Z', c.cream);
      p(
        'M-42 4L-6 4L-26 20Z M-21 25L-1 6L1 31Z M6 30L4 5L28 21Z M33 17L11 4L43 4Z',
        c.lemon,
      );
    });
  g(403, 244, 14, 1, () => {
    p('M-4 -14Q-15 -41 18 -48L20 -40Q-4 -34 7 -14', c.leaf);
    p(
      'M-36 6Q-45 -30 -7 -19Q19 -34 26 -20Q50 -17 40 14L21 23Q12 44 -10 26Q-34 34 -36 6',
      c.pepper,
    );
    p(
      'M-31 12Q-39 -24 -13 -14L-19 10Q-9 -31 17 -16Q25 -2 9 23L-3 15Q-22 24 -31 12',
      c.tomato,
    );
    e(-18, -9, 7, 3, c.melon, -42);
  });
  return svg();
}
