import { cosmic } from "./cosmic";
import type { Video } from "@/types/video";

export async function getAllVideos(): Promise<Video[]> {
    try {
        const { objects } = await cosmic.objects
            .find({ type: 'videos' })
            .props('id, slug, title, metadata')
            .status('published');
        return objects as Video[];
    } catch {
        return [];
    }
}