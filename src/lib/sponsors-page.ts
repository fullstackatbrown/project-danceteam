import { cosmic } from './cosmic';
import type { SponsorsPage } from '@/types/sponsors-page';

export async function getSponsorsPage(): Promise<SponsorsPage | null> {
    try {
        const { object } = await cosmic.objects
            .findOne({ type: 'sponsors-page' })
            .props('id, slug, title, metadata')
            .status('published');
        return object as SponsorsPage;
    } catch {
        return null;
    }
}