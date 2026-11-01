import { cosmic } from './cosmic';
import type { Profile } from '@/types/profile';

export async function getAllProfiles(): Promise<Profile[]> {
    try {
        const { objects } = await cosmic.objects
            .find({ type: 'profiles' })
            .props('id, slug, title, metadata')
            .status('published');
        return objects as Profile[];
    } catch {
        return [];
    }
}