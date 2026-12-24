# Cookbook agent instructions

## Working style

- Keep responses concise and focused on the result.
- Inspect the files needed to understand and verify the task. Avoid generated or dependency
  directories such as `node_modules/`, `dist/`, `.git/`, and logs.
- Preserve unrelated work in the working tree. Do not revert or overwrite changes you did not
  make.
- Prefer small, focused edits that follow the surrounding code and content.
- Correctness comes before speed or token savings.

## Repository layout

- `content/recipes/` — Swedish recipe Markdown files.
- `astro-site/src/content.config.ts` — recipe collection and frontmatter schema.
- `astro-site/src/components/` — Astro UI components.
- `astro-site/src/pages/` — pages, RSS, and search index.
- `astro-site/src/assets/app.css` — Tailwind CSS and DaisyUI setup.
- `astro-site/` — npm package and all Astro commands.

The site uses Astro 7, strict TypeScript, Tailwind CSS 4, and DaisyUI 5. Use Node.js 26 LTS
as in CI (Astro 7.5.3 requires at least Node.js 22.23.4).

## Recipe files

- Create recipes in `content/recipes/` as Markdown files with YAML frontmatter.
- Use lowercase kebab-case filenames, for example `kottbullar-med-graddsas.md`.
- Write titles, descriptions, ingredient names, and steps in Swedish.
- Follow the current schema in `astro-site/src/content.config.ts`; do not rely only on an
  existing recipe because the schema may have changed.
- Use `ingredients` and `steps` for a single-part recipe. Use `ingredientGroups` and
  `stepGroups` when the recipe has distinct components.
- Keep numeric fields such as `basePortions`, `estimatedTime`, ingredient `amount`, and
  `rating` as YAML numbers rather than quoted strings.
- Add 2–3 curated Swedish `tags` that describe cuisine or dish type. Do not duplicate time or
  dietary metadata as tags; those have dedicated fields and filters.
- Add `heroImage` only when a suitable, correctly referenced image is available.

### Swedish ingredient style

Use familiar Swedish grocery-store terms and standard abbreviations:

- weight: `g`, `kg`
- volume: `ml`, `dl`, `l`
- spoons: `msk`, `tsk`, `krm`
- count and other measures: `st`, `nypa`, `klyfta`

Keep preparation details in the steps unless they are needed to identify or measure an
ingredient.

### Ingredient amounts in steps

Do not write an ingredient amount by hand in a step. Each ingredient has an id derived
from its group name and its name. The id is not stored in frontmatter.

The id is lowercase. Accents are folded (`å` and `ä` become `a`, `ö` becomes `o`). Any
other character becomes a hyphen. With a group, the id is `<group-slug>-<ingredient-slug>`.
Without a group, it is only the ingredient slug.

- Group `Grekiska biffar med feta` and ingredient `Fetaost` → `grekiska-biffar-med-feta-fetaost`

In the step text, write `{{grekiska-biffar-med-feta-fetaost}}`. The build replaces it with
the ingredient name and its base amount, for example `fetaost (150 g)`. That amount uses
the same portion scaler as the ingredient list.

- The group in the id keeps two lines with the same name apart, such as oil for the patties
  and oil for the potatoes.
- A trailing parenthetical note, and any text after the first comma, is left out of the
  visible step name. Both still count toward the id. `Pumpa, skalad och urkärnad` renders
  as `pumpa`. `Färsk oregano (eller 1 tsk torkad)` renders as `färsk oregano`.
- An ingredient without `amount` renders as the name only.
- Put the placeholder in a YAML block scalar. A plain `{{` at the start of a YAML value can
  be parsed as syntax.
- Use the placeholder where the cook needs that line's amount. Do not repeat it for a later
  `den` or `löken` in the same sentence.
- The build fails if a placeholder does not match an ingredient, or if two ingredients in
  one recipe produce the same id.

### Required chef review

After creating or editing a recipe, review it as a cook and fix concrete problems before
finishing. Check:

- taste balance and seasoning
- ingredient quantities relative to `basePortions`
- cooking temperatures, technique, and step order
- practical total time relative to `estimatedTime`
- Swedish ingredient names, units, and measurements
- dietary flags against the actual ingredients
- whether the instructions are complete and cookable

## Recipe illustrations

These instructions apply to every contributor. No Hermes skill, Penpot session or external
image service is required. For each new recipe, include a matching illustration unless the
user explicitly asks for text only. Existing unillustrated recipes may be migrated separately.

Draw new and redrawn illustrations with OpenRouter model `openai/gpt-6.3-astra`, not with
the session's chat model. Astra writes only `illustrations/recipes/<slug>.mjs`. It returns
text, so do not set `image_gen.model` to it and do not send the dish through a pixel image
service. Generate and check the SVG with the commands below.

1. Read `illustrations/STYLE.md` and the recipe. Compare with the approved SVGs in
   `astro-site/public/illustrations/`. Pick a distinctive silhouette and real ingredients.
2. Match the Markdown filename exactly: `content/recipes/<slug>.md` pairs with
   `illustrations/recipes/<slug>.mjs` and `astro-site/public/illustrations/<slug>.svg`.
   Do not add frontmatter fields or replace an existing `heroImage` for this workflow.
3. Author the drawing module, not the output SVG. Reuse `illustrations/drawing.mjs` and
   `illustrations/palette.mjs` with a fixed seed per dish. Keep a transparent 560 × 360
   canvas, flat colors, organic shapes and a slightly elevated viewpoint.
4. From the repository root, replace `<slug>` with the actual recipe slug and run:

   ```bash
   node illustrations/generate.mjs <slug>
   node illustrations/generate.mjs --check <slug>
   node illustrations/generate.mjs --check
   ```

   The explicit slug check catches missing artwork for a new recipe. The unscoped check
   covers registered drawing modules only, not the entire Markdown backlog.
5. Inspect the result at full and thumbnail size against the reference set. Verify no clipping
   or unintended changes to other dishes. Include both source and SVG with the recipe.
   Run the production build as described below.

## Code and UI

- Follow the strict Astro TypeScript configuration. Avoid `any` unless there is a documented
  reason for it.
- Use 2-space indentation and follow the surrounding file's quote and import style.
- Prefer focused components over arbitrary file-size limits.
- Use semantic HTML and preserve keyboard and screen-reader accessibility.
- Reuse DaisyUI components and the custom `cookbook` theme where they fit. Use semantic theme
  classes such as `primary`, `base-*`, `success`, and `warning` instead of hardcoded color values
  or palette-specific Tailwind classes in markup. Tailwind utilities are fine for layout and
  adjustments; do not force a DaisyUI component where plain semantic HTML is clearer.
- Define palette, radii, borders, and depth centrally in `astro-site/src/assets/app.css`.
  DaisyUI is already configured there; do not add a CDN import.
- Keep user-facing interface text in Swedish.
- Preview the default `cookbook` palette at `/` and the alternative at `/?theme=blueberry`.
  Add palettes by overriding semantic DaisyUI variables in `astro-site/src/assets/app.css`
  and allowing the theme name in `astro-site/src/layouts/BaseLayout.astro`. Mark internal
  recipe and register links with `data-cookbook` to retain the preview while navigating.
  Do not recolor the recipe illustrations. Verify both themes at desktop and mobile widths.

## Verification

Run commands from the repository root unless stated otherwise.

```bash
# Install locked dependencies when needed
npm --prefix astro-site ci

# Required after recipe, schema, component, page, style, or configuration changes
npm --prefix astro-site run build

# Local development
npm --prefix astro-site run dev

# Preview a completed production build
npm --prefix astro-site run preview
```

There is no separate test or lint script. The production build is the main validation gate and
checks the Astro content schema and TypeScript compilation. For UI changes, also inspect the
relevant page at desktop and mobile widths when browser tooling is available.

Before finishing:

1. Review `git diff` for accidental or unrelated changes.
2. Run the relevant verification above.
3. Report what changed and the actual verification result.
4. Do not claim a deployment succeeded without checking the workflow or deployed site.
