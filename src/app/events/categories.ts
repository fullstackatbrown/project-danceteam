// Helpers for the post `category` field, a Cosmic select (dropdown) metafield.
// A post stores the chosen option's text, e.g. "Halftime Shows"; the option list
// lives on the `posts` object type, so editors can change it without code changes.

export type Category = { slug: string; title: string };

// The selected option's text. A select stores a plain string; `{ value }` is accepted defensively.
export function categoryLabel(raw: unknown): string | undefined {
    if (typeof raw === 'string') return raw.trim() || undefined;
    if (raw && typeof raw === 'object' && 'value' in raw && typeof raw.value === 'string') return raw.value.trim() || undefined;
    return undefined;
}

// URL-safe slug for ?category=, e.g. "Halftime Shows" -> "halftime-shows".
export function categorySlug(title: string): string {
    return title.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

type Metafield = { key?: string; options?: { value?: unknown }[] };

// Builds the filter list from the `posts` type's metafields (the `category` select's options).
export function categoriesFromMetafields(metafields: Metafield[] | undefined): Category[] {
    const options = metafields?.find((m) => m.key === 'category')?.options ?? [];
    return options
        .map((o) => (typeof o.value === 'string' ? o.value.trim() : ''))
        .filter(Boolean)
        .map((title) => ({ title, slug: categorySlug(title) }));
}
