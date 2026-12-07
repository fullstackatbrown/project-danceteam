import { displayFont } from './fonts';

// Decorative dancers illustration, used here and beside the events list. Set to its path in /public
// once the asset is added; null renders both without it.
export const DANCERS_IMAGE: string | null = null;

// Shown on /events and every category filter when no posts are found.
export default function EventsEmptyState() {
    return (
        <div className="relative flex min-h-[24rem] items-center justify-center overflow-hidden py-16 sm:min-h-[32rem]">
            {DANCERS_IMAGE && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                    src={DANCERS_IMAGE}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 right-0 w-48 opacity-40 select-none sm:w-72 lg:w-80"
                />
            )}
            <p className={`${displayFont.className} relative max-w-3xl text-center text-5xl leading-[1.05] text-[#d6ccc4] sm:text-7xl lg:text-8xl`}>
                No upcoming events — keep checking!
            </p>
        </div>
    );
}
