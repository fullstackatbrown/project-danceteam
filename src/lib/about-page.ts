import { cosmic } from './cosmic';
import type { AboutPage } from '@/types/about-page';

// `about-page` is a singleton object type in Cosmic (only one object).
export async function getAboutPage(): Promise<AboutPage | null> {
    try {
        const { object } = await cosmic.objects
            .findOne({ type: 'about-page' })
            .props('id, slug, title, metadata')
            .status('published');
        return object as AboutPage;
    } catch {
        return null;
    }
}
