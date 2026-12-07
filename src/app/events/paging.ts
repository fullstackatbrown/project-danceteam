// Pure pagination and ordering helpers for the events list (?page=N).

import { eventTime } from './formatEventDate';

export const EVENTS_PER_PAGE = 10;

// ?page value -> page number. Missing, non-numeric or < 1 falls back to page 1.
export function parsePage(raw: unknown): number {
    const value = Array.isArray(raw) ? raw[0] : raw;
    if (typeof value !== 'string' || !/^\d+$/.test(value)) return 1;
    const page = Number(value);
    return Number.isSafeInteger(page) && page >= 1 ? page : 1;
}

export function totalPages(totalItems: number, perPage = EVENTS_PER_PAGE): number {
    return Math.max(1, Math.ceil(totalItems / perPage));
}

// Page numbers to show. Up to 7 pages: all of them. More: first, last, and the current
// page's neighbours, with 'gap' where pages are skipped, e.g. [1, 'gap', 4, 5, 6, 'gap', 12].
export function pageItems(current: number, total: number): (number | 'gap')[] {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
    const start = Math.max(2, Math.min(current - 1, total - 3));
    const end = Math.min(total - 1, Math.max(current + 1, 4));
    const items: (number | 'gap')[] = [1];
    if (start > 2) items.push('gap');
    for (let p = start; p <= end; p++) items.push(p);
    if (end < total - 1) items.push('gap');
    items.push(total);
    return items;
}

// Link for a page, keeping the active category. Page 1 has no ?page so URLs stay clean.
export function pageHref(page: number, categorySlug?: string): string {
    const params = new URLSearchParams();
    if (categorySlug) params.set('category', categorySlug);
    if (page > 1) params.set('page', String(page));
    const query = params.toString();
    return query ? `/events?${query}` : '/events';
}

// Upper bound on events loaded per request. Cosmic can't sort by `metadata.date_posted`,
// so the list is loaded whole, sorted here, then sliced into pages.
export const MAX_EVENTS = 1000;

// Newest date_posted first. Missing or invalid dates go last; ties keep a stable order by slug.
export function sortNewestFirst<T extends { slug: string; metadata?: { date_posted?: unknown } }>(items: T[]): T[] {
    return [...items].sort((a, b) => {
        const ta = eventTime(a.metadata?.date_posted);
        const tb = eventTime(b.metadata?.date_posted);
        if (ta !== tb) {
            if (ta === null) return 1;
            if (tb === null) return -1;
            return tb - ta;
        }
        return a.slug.localeCompare(b.slug);
    });
}

// The items on a given page (1-based).
export function pageSlice<T>(items: T[], page: number, perPage = EVENTS_PER_PAGE): T[] {
    return items.slice((page - 1) * perPage, page * perPage);
}
