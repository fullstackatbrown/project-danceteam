// Helpers for the post `type` field, a Cosmic select with the options "Post" and "Event".
// Events are listed on /events; everything else (Posts, and any post whose type is missing
// or unexpected) is treated as a Post and listed on /posts, so nothing disappears from the site.

// The option text Cosmic stores for events. Also used as the /events query filter.
export const EVENT_TYPE = 'Event';

// True only when the post is explicitly marked as an Event. A select stores a plain string;
// `{ value }` is accepted defensively, like the category field.
export function isEvent(raw: unknown): boolean {
    const value = raw && typeof raw === 'object' && 'value' in raw ? raw.value : raw;
    return value === EVENT_TYPE;
}
