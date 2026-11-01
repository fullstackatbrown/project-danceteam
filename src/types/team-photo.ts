type CosmicImage = { url: string; imgix_url: string };

export type TeamPhoto = {
    id: string;
    slug: string;
    title: string;
    metadata: {
        image?: CosmicImage | null;
        subtitle: string;
    };
};  