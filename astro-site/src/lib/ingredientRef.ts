export interface IngredientLine {
  name: string;
  amount?: number;
  unit?: string;
  group?: string;
}

const PLACEHOLDER = /\{\{([a-z0-9-]+)\}\}/g;

export function ingredientSlug(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function ingredientId(group: string | undefined, name: string): string {
  const nameId = ingredientSlug(name);
  if (!group) return nameId;
  return `${ingredientSlug(group)}-${nameId}`;
}

export function formatAmount(amount: number): string {
  const rounded = Math.round(amount * 100) / 100;
  return rounded.toString().replace(".", ",");
}

function displayName(name: string): string {
  const head = name.split(",")[0] ?? name;
  const withoutNotes = head.replace(/\s*\([^)]*\)/g, "").replace(/\s+/g, " ").trim();
  const visible = withoutNotes || name.trim();
  return visible.charAt(0).toLowerCase() + visible.slice(1);
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function flattenIngredients(data: {
  ingredients?: IngredientLine[];
  ingredientGroups?: { groupName: string; ingredients: IngredientLine[] }[];
}): IngredientLine[] {
  return [
    ...(data.ingredients ?? []),
    ...(data.ingredientGroups ?? []).flatMap((group) =>
      group.ingredients.map((ingredient) => ({ ...ingredient, group: group.groupName })),
    ),
  ];
}

export function indexIngredients(ingredients: IngredientLine[], recipeLabel: string): Map<string, IngredientLine> {
  const index = new Map<string, IngredientLine>();

  for (const ingredient of ingredients) {
    const id = ingredientId(ingredient.group, ingredient.name);
    const existing = index.get(id);
    if (existing) {
      throw new Error(
        `${recipeLabel}: ingrediens-id "${id}" används av både "${existing.name}" och "${ingredient.name}".`,
      );
    }
    index.set(id, ingredient);
  }

  return index;
}

function plainAmount(ingredient: IngredientLine): string {
  if (ingredient.amount == null) return "";
  const amount = formatAmount(ingredient.amount);
  return ingredient.unit ? `${amount} ${ingredient.unit}` : amount;
}

export function expandIngredientText(description: string, ingredients: IngredientLine[], recipeLabel: string): string {
  const index = indexIngredients(ingredients, recipeLabel);

  return description.replace(PLACEHOLDER, (match, id: string) => {
    const ingredient = index.get(id);
    if (!ingredient) {
      throw new Error(`${recipeLabel}: okänd ingrediens {{${id}}}.`);
    }
    const amount = plainAmount(ingredient);
    return amount ? `${displayName(ingredient.name)} (${amount})` : displayName(ingredient.name);
  });
}

export function expandIngredientHtml(description: string, ingredients: IngredientLine[], recipeLabel: string): string {
  const index = indexIngredients(ingredients, recipeLabel);
  let html = "";
  let cursor = 0;

  for (const match of description.matchAll(PLACEHOLDER)) {
    const id = match[1];
    const indexAt = match.index ?? 0;
    const ingredient = index.get(id);
    if (!ingredient) {
      throw new Error(`${recipeLabel}: okänd ingrediens {{${id}}}.`);
    }

    html += escapeHtml(description.slice(cursor, indexAt));
    html += escapeHtml(displayName(ingredient.name));
    if (ingredient.amount != null) {
      const amount = escapeHtml(formatAmount(ingredient.amount));
      const unit = ingredient.unit ? ` ${escapeHtml(ingredient.unit)}` : "";
      html += ` <span class="step-qty">(<span class="ingredient-amount" data-original-amount="${amount}">${amount}</span>${
        unit ? `<span class="ingredient-unit">${unit}</span>` : ""
      })</span>`;
    }
    cursor = indexAt + match[0].length;
  }

  html += escapeHtml(description.slice(cursor));
  return html;
}