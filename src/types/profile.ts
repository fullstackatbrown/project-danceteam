type CosmicImage = { url: string; imgix_url: string };

export type Profile = {
    id: string;
    slug: string;
    title: string;
    metadata: {
        image?: CosmicImage | null;
        position: string;
        group: "e-board" | "member";
    };
};

