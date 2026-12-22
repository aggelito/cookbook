import { drawing } from '../drawing.mjs';

export default function render() {
  const { color: c, p, e, g, scatter, plate, R, svg } = drawing(1627219);
  plate();
  for (let i = 0; i < 6; i++)
    g(258 + R() * 13, 211 - i * 12, 0, 1, () => {
      p(
        'M-154 0C-152 -99 140 -117 158 -11Q164 30 88 60Q36 77 2 70Q-32 78 -83 60Q-151 53 -154 0',
        c.roast,
      );
      p(
        'M-157 -3C-152 -104 144 -110 158 -14Q164 25 88 55Q36 72 2 65Q-32 73 -83 55Q-151 48 -157 -3',
        i % 2 ? c.custard : c.honey,
      );
    });
  e(265, 139, 145, 65, c.gold);
  e(266, 135, 138, 61, c.custard);
  scatter(266, 136, 135, 59, 87, (x, y, i) =>
    e(x, y, 1 + R() * 13, 1 + R() * 4, i % 3 ? c.honey : c.caramel, R() * 90),
  );
  p(
    'M195 119Q235 78 296 102C373 111 328 139 310 149Q310 169 296 171Q263 164 249 156Q207 166 188 144Z',
    c.wine,
  );
  scatter(254, 129, 61, 24, 41, (x, y, i) => {
    e(x, y, 11, 9, i % 2 ? c.chilli : c.pepper);
    e(x - 2, y - 4, 3, 2, c.coral);
  });
  scatter(258, 144, 137, 58, 77, (x, y) => e(x, y, R() * 2, 1, c.paper));
  g(398, 224, -48, 1, () => {
    p('M-5 -6L163 -12Q188 -1 163 11L-5 5Z', c.ink);
    e(-18, 0, 45, 24, c.ink);
    e(-18, -3, 41, 20, c.cobalt);
    e(-20, -6, 32, 14, c.porcelain);
    e(-21, -3, 26, 12, c.wine);
    e(-29, -6, 11, 3, c.pepper);
  });
  return svg();
}
