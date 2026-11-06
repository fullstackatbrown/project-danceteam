export type Video = {
    id: string;
    slug: string;
    title: string;
    metadata: {
        youtube_url: string;
        subtitle: string;
    };
}