type CosmicImage = { url: string; imgix_url: string };

export type Homepage = {
    id: string;
    slug: string;
    title: string;
    metadata: {
        hero_title: string;
        hero_tagline: string;
        hero_image?: CosmicImage | null;
        intro_text: string;
    };
};
