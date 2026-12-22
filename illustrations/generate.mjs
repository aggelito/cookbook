import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from 'node:fs';
import { fileURLToPath } from 'node:url';
import { palette } from './palette.mjs';

const here = (path) => new URL(path, import.meta.url);
const args = process.argv.slice(2);
const check = args.includes('--check');
const requested = args.filter((arg) => arg !== '--check');
const sources = readdirSync(here('recipes/'))
  .filter((name) => name.endsWith('.mjs'))
  .sort();
const slugs = requested.length
  ? requested
  : sources.map((name) => name.slice(0, -4));
if (!slugs.length) throw Error('No illustrations');
const output = here('../astro-site/public/illustrations/');
if (!check) mkdirSync(output, { recursive: true });
for (const slug of slugs) {
  if (
    !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) ||
    !existsSync(here(`../content/recipes/${slug}.md`))
  ) {
    throw Error(`Missing or invalid recipe: ${slug}`);
  }
  if (!sources.includes(`${slug}.mjs`))
    throw Error(`Missing illustration source: ${slug}`);
  const { default: render } = await import(here(`recipes/${slug}.mjs`));
  const svg = render();
  if (
    svg !== render() ||
    !svg.includes('viewBox="0 0 560 360"') ||
    !svg.endsWith('</svg>') ||
    /NaN|undefined|Infinity|<image|<script|<text|href=/i.test(svg)
  ) {
    throw Error(`Invalid or unstable SVG: ${slug}`);
  }
  for (const [, value] of svg.matchAll(/(?:fill|stroke)="([^"]+)"/g)) {
    if (value !== 'none' && !Object.values(palette).includes(value))
      throw Error(`${slug}: unsupported color ${value}`);
  }
  const target = new URL(`${slug}.svg`, output);
  if (check) {
    if (!existsSync(target) || readFileSync(target, 'utf8') !== svg)
      throw Error(`Missing or stale: ${fileURLToPath(target)}`);
  } else writeFileSync(target, svg);
  console.log(check ? 'OK' : 'Wrote', slug);
}
