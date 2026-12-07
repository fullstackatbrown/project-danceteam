export interface SponsorsPage {
    id: string;
    slug: string;
    title: string;
    metadata: {
        deck_url?: string;
        hero_image?: { url: string; imgix_url: string };
        description?: string;
    };
}