type CosmicImage = { url: string; imgix_url: string };

export type Post = {
    id: string;
    slug: string;
    title: string;
    metadata: {
        post_name: string;
        date_posted: string;
        poster?: CosmicImage | null;
        content: string;
        location?: string | null;
        category?: { slug: string; title: string } | null;
    };
};
