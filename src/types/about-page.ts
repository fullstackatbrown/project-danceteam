type CosmicImage = { url: string; imgix_url: string };

export type AboutPage = {
    id: string;
    slug: string;
    title: string;
    metadata: {
        heading: string;
        intro: string;
        image?: CosmicImage | null;
        mission: string;
        history: string;
        join_text: string;
        instagram_url?: string | null;
        contact_email?: string | null;
    };
};
