import { drawing } from '../drawing.mjs';

export default function render() {
  const { color, p, e, g, R, svg } = drawing(4817263);

  function ring(x, y, angle, size) {
    g(x, y, angle, size, () => {
      p('M-43 -4Q-44 -23 -17 -26C9 -35 41 -24 43 -6L43 4C42 22 19 33 -2 30C-29 32 -45 20 -43 -4Z', color.pine);
      p('M-43 -5C-40 -25 -21 -25 -10 -29C9 -34 42 -25 43 -6C46 11 24 24 4 21C-18 24 -45 17 -43 -5Z', color.parsley);
      p('M-36 -7Q-32 -22 -12 -23C5 -30 32 -21 35 -8C39 9 16 18 1 15Q-38 19 -36 -7Z', color.leaf);
      p('M-23 -5Q-20 -18 -7 -15C5 -9 12 -20 21 -9Q29 2 12 7L1 5Q-5 12 -17 6Z', color.basil);
      p('M-21 1Q-17 -10 -6 -8Q0 -3 10 -9Q20 -10 21 1Q14 10 3 5Q-11 13 -21 1Z', color.amber);
      p('M-11 -19Q-3 -13 6 -17L1 -7L-6 -5Z', color.custard);
      for (const [sx, sy] of [[-16, 1], [-6, -8], [4, -11], [12, 5]]) {
        e(sx, sy, 4, 2.6, color.vanilla, R() * 140);
      }
      p('M-34 -13Q-28 -25 -10 -25Q-14 -21 -22 -19Z', color.vanilla);
    });
  }

  function pineapple(x, y, angle, size) {
    g(x, y, angle, size, () => {
      p('M-27 -13L8 -23L27 -13L25 15Q24 19 -9 26L-27 14Z', color.caramel);
      p('M-27 -14L-7 -6L-9 23L-26 13Z', color.gold);
      p('M-8 -7L27 -14L23 14Q10 19 -9 23Z', color.lemon);
      p('M-27 -14Q-15 -20 7 -24L27 -14L-8 -5Z', color.custard);
      p('M-22 -14L3 -21L-3 -16L-16 -12Z', color.cream);
      p('M-3 -3L3 -5L-4 13Z', color.custard);
    });
  }

  // Heavy glass foot and rounded shoulders.
  p('M106 74H331V98C331 110 361 113 361 148L358 283C358 351 79 357 76 279L73 146Q73 119 106 99Z', color.ink);
  p('M112 74H325V101Q355 117 355 147L352 278C350 338 85 344 82 276L79 145Q79 122 112 101Z', color.cobalt);
  p('M114 79H320L322 104Q350 120 349 144L346 274C341 330 89 332 87 273L84 145Q85 122 114 104Z', color.porcelain);
  p('M117 90H318V111Q343 124 342 146L339 270C337 320 97 323 94 267L91 148Q90 129 117 109Z', color.caramel);
  p('M96 142Q108 108 217 111Q324 108 334 142L331 257C332 303 105 311 100 258Z', color.amber);
  p('M102 145Q180 178 310 142C294 185 325 237 297 258Q201 293 111 253Z', color.honey);

  pineapple(137, 150, -14, 1.05);
  ring(287, 149, 16, 0.98);
  pineapple(227, 148, 12, 0.88);
  ring(181, 172, -24, 1.08);
  pineapple(301, 210, 18, 1.02);
  ring(127, 224, 42, 0.88);
  pineapple(188, 226, -6, 1.12);
  ring(249, 207, -34, 1.15);
  pineapple(232, 270, 13, 1.06);
  ring(295, 260, -16, 0.88);
  ring(162, 267, 13, 0.99);
  for (let i = 0; i < 16; i++) {
    e(113 + R() * 207, 146 + R() * 135, 2.8, 1.8, color.vanilla, R() * 180);
  }

  // Glass reflections continue over the fruit.
  p('M92 139Q95 126 114 119Q103 130 104 155L101 211Q91 204 92 139Z', color.cream);
  e(101, 229, 4, 9, color.cream, -6);
  p('M331 133Q348 140 338 238L332 206Z', color.vanilla);
  p('M99 279Q119 301 196 309Q118 307 99 279Z', color.cream);

  // Screw neck, open mouth and floating slices.
  e(218, 95, 125, 48, color.ink);
  e(218, 91, 125, 47, color.porcelain);
  e(218, 87, 120, 45, color.cobalt);
  e(218, 81, 124, 46, color.cream);
  e(218, 75, 128, 46, color.ink);
  e(218, 68, 129, 48, color.cobalt);
  e(218, 66, 125, 45, color.cream);
  e(218, 66, 114, 37, color.ink);
  e(218, 70, 111, 33, color.caramel);
  e(216, 74, 105, 28, color.honey);
  ring(168, 63, -9, 0.94);
  pineapple(225, 54, 8, 1.04);
  pineapple(189, 81, -9, 0.81);
  ring(270, 71, 10, 0.95);
  p('M108 76C138 113 291 109 329 75C301 120 140 123 108 76Z', color.cream);
  e(136, 107, 17, 3, color.cream, 12);

  // A spoonful lifted clear of the jar.
  p('M411 253C444 217 471 163 495 122C511 96 540 114 526 137C494 181 458 219 429 265Z', color.ink);
  p('M421 250L497 124Q511 103 523 121Q526 127 517 139L429 253Z', color.cobalt);
  p('M450 211L500 126Q508 114 516 120Z', color.porcelain);
  e(389, 281, 78, 41, color.ink, -17);
  e(387, 274, 78, 40, color.cobalt, -17);
  e(387, 273, 73, 35, color.porcelain, -17);
  e(386, 276, 65, 29, color.caramel, -17);
  e(390, 274, 60, 27, color.honey, -17);
  pineapple(417, 253, 15, 1.06);
  ring(370, 272, -17, 1.07);
  e(423, 282, 11, 2.5, color.cream, -26);
  return svg();
}
