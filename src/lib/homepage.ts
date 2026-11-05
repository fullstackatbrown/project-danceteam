import { cosmic } from './cosmic';
import type { Homepage } from '@/types/homepage';

// `homepage` is a singleton object type in Cosmic (only one object).
export async function getHomepage(): Promise<Homepage | null> {
    try {
        const { object } = await cosmic.objects
            .findOne({ type: 'homepage' })
            .props('id, slug, title, metadata')
            .status('published');
        return object as Homepage;
    } catch {
        return null;
    }
}
