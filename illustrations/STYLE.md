# Cookbook illustration style — series 01

Use `AGENTS.md` for the workflow. The reference set is in `astro-site/public/illustrations/`.
Compare the silhouette at thumbnail size before adding texture.

| Reference slug | Visual anchor |
| --- | --- |
| shakshuka | Dark skillet, irregular eggs, warm sauce and two chillies |
| autentisk-carbonara | Blue-rimmed plate, looping pasta and a diagonal fork |
| birriatacos | Overlapping tortillas and a distinct bowl of consommé |
| lemon-posset-i-citronskal | Pale filling against lemon peel, offset spoon |
| bloody-mary | Vertical glass, celery, lemon and crisp highlights |
| boeuf-bourguignon | Red casserole, dark braise, mushrooms and pearl onions |

## Composition

- Use a transparent 560 × 360 canvas. Preview on paper (#fff9ed) and white. Keep the whole silhouette inside the frame, including handles and garnishes.
- Pick a viewpoint just above the dish. Use elliptical rims, asymmetry and overlapping flat shapes. Show drinks closer to eye level. Use a dark underlayer to suggest depth, not photorealistic lighting.
- Start with the vessel, then the food, then a few identifying ingredients. Add small seeded flecks last. Use only garnishes supported by the recipe. Avoid cloning compositions.
- Prefer ink, cream and tomato with gold, cobalt and herb accents. Use named colors from `palette.mjs`. No labels, gradients, embedded photos or external resources.

## Drawing API

Export a default function returning an SVG string. Call `drawing(seed)` inside the function with a stable positive integer below 2147483647. Never derive it from list order. Use the same seed across revisions unless intentionally changing the texture.

- `p(pathData, fill)` and `e(x, y, rx, ry, fill, degrees)` paint in order.
- `g(x, y, degrees, scale, callback)` places a local drawing. `rotate` omits scale.
- `plate()`, `leaf(x, y, degrees, scale)` and `herb(x, y, degrees)` reuse familiar details.
- `scatter(x, y, rx, ry, count, callback)` passes x, y and index. `R()` is seeded random.
- `svg()` returns the completed string. Do not edit the generated file.

Review at 560 px and 96 px wide next to at least two references. Check clipped edges, recognizable ingredients, contrast and visual weight. Shared drawing changes require reviewing every affected dish.
