import { cosmic } from './cosmic';
import type { TeamPhoto } from '@/types/team-photo';

export async function getTeamPhoto(): Promise<TeamPhoto | null> {
    try {
        const { object } = await cosmic.objects
            .findOne({ type: 'team-photo' })
            .props('id, slug, title, metadata')
            .status('published');
        return object as TeamPhoto;
    } catch {
        return null;
    }
}