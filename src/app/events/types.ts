// Shape of a Cosmic `posts` object as read by the events and posts pages.
// Field values are loosely typed because Cosmic returns whatever editors entered.
export type Post = {
    slug: string;
    title: string;
    metadata?: {
        post_name?: string;
        date_posted?: unknown;
        category?: unknown; // select field: the chosen option's text
        content?: unknown; // markdown, possibly wrapped in HTML
        location?: string;
        poster?: { imgix_url?: string };
    };
};
