import { cosmic } from './cosmic';
import type { Sponsor } from '@/types/sponsor';

export async function getSponsors(): Promise<Sponsor[]> {
    try {
        const { objects } = await cosmic.objects
            .find({ type: 'sponsors' })
            .props('id, slug, title, metadata')
            .status('published');
        return objects as Sponsor[];
    } catch {
        return [];
    }
}