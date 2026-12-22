import { readdirSync } from 'node:fs';

// Only emitted local artwork is eligible. No per-recipe frontmatter changes.
const images = new Set(readdirSync('public/illustrations'));

export function artwork(id: string) {
  return images.has(`${id}.svg`) ? `/illustrations/${id}.svg` : undefined;
}
