import { cosmic } from './cosmic';
import type { Post } from '@/types/post';

// All published posts, newest first by their `date_posted` field.
export async function getAllPosts(): Promise<Post[]> {
    try {
        const { objects } = await cosmic.objects
            .find({ type: 'posts' })
            .props('id, slug, title, metadata')
            .depth(1)
            .status('published');
        return (objects as Post[]).sort((a, b) =>
            b.metadata.date_posted.localeCompare(a.metadata.date_posted)
        );
    } catch {
        return [];
    }
}
