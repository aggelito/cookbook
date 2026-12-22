import { kitchen } from '../roast.mjs';

export default function render() {
  const {
    color: c,
    svg,
    plate,
    patty,
    potato,
    cup,
    crumbs,
    p,
    e,
    leaf,
    herb,
  } = kitchen(82163);
  plate();
  for (const t of [
    [255, 112, -8],
    [311, 121, 29],
    [208, 124, -28],
    [266, 149, 10],
    [333, 166, -35],
    [383, 169, 17],
    [364, 209, -23],
    [307, 204, 21],
  ])
    potato(...t);
  patty(177, 168, -15, 0.94, true);
  patty(199, 226, 11, 1.05, true);
  herb(168, 196, 22);
  herb(219, 146, 17);
  herb(276, 128, 56);
  cup(414, 219, 1, c.cobalt, c.cream, c.porcelain);
  p(
    'M351 224Q357 198 394 198Q417 201 428 185Q426 197 459 204Q491 219 453 241Q396 262 351 224',
    c.cream,
  );
  p('M370 217Q389 230 444 213Q419 235 383 225Z', c.gold);
  crumbs(413, 220, 53, 20, 20, [c.leaf, c.parsley, c.pine], 3.2);
  leaf(407, 214, -6, 0.62);
  leaf(407, 214, 223, 0.46);
  leaf(301, 248, 172, 0.56);
  leaf(301, 248, 82, 0.48);
  p('M271 240Q293 249 335 219Q344 263 303 264Q282 265 271 240', c.tomatoShade);
  p('M271 240Q293 245 335 219Q325 258 292 254Z', c.tomato);
  p('M286 243L306 237L301 250Z M311 234L326 226L314 243Z', c.melon);
  e(337, 250, 14, 10, c.ink, -35);
  e(333, 245, 6, 2, c.plum, -26);
  return svg();
}
