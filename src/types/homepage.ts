type CosmicImage = { url: string; imgix_url: string };

// One row of the `hero_slides` repeater in Cosmic.
export type HeroSlide = {
    image?: CosmicImage | null;
    alt_text?: string;
};

export type Homepage = {
    id: string;
    slug: string;
    title: string;
    metadata: {
        hero_title: string;
        hero_tagline: string;
        hero_slides?: HeroSlide[] | null;
        intro_text: string;
    };
};
