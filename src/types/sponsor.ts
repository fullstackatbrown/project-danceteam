export interface Sponsor {
    id: string;
    slug: string;
    title: string;
    metadata: {
        logo?: { url: string; imgix_url: string };
        website?: string;
    };
}