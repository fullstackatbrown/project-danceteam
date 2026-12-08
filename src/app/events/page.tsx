import { cosmic } from '@/lib/cosmic';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { bodyFont, displayFont } from './fonts';
import { toPlainText } from './excerpt';
import { categoriesFromMetafields, categoryLabel } from './categories';
import EventRow from './EventRow';
import EventsEmptyState, { DANCERS_IMAGE } from './EventsEmptyState';
import type { Post } from './types';
import Pagination from './Pagination';
import { MAX_EVENTS, pageSlice, parsePage, sortNewestFirst, totalPages } from './paging';
import { EVENT_TYPE } from './postType';

// Banner background image; null renders a plain black banner until the photo is added
const BANNER_IMAGE: string | null = null;

export default async function EventsPage({ searchParams }: PageProps<'/events'>){
    const { category, page: rawPage } = await searchParams;
    const page = parsePage(rawPage);

    // Category options come from the `category` select on the `posts` type.
    // If they can't be loaded, the page still shows all posts, just without filters.
    const postsType = await Promise.resolve(cosmic.objectTypes.findOne('posts'))
    .catch((err) => { console.error('Error fetching post categories:', err); return null; });

    // removing others from the categories list to avoid confusion with the "All" option
    const categories = categoriesFromMetafields(postsType?.object_type?.metafields).filter((c) => c.slug !== 'others');

    // unknown or missing ?category= falls back to all posts
    const active = categories.find((c) => c.slug === category);

    let events: Post[];
    let total: number;
    try {
        // Only posts marked as Events; Posts are listed on /posts.
        // Cosmic answers an empty result with a 404 error, so treat that as no events
        const data = await Promise.resolve(cosmic.objects
        .find({ type : 'posts', 'metadata.type': EVENT_TYPE, ...(active && { 'metadata.category': active.title }) })
        .props('title,slug,metadata')
        .limit(MAX_EVENTS))
        .catch((err) => { if (err?.status === 404) return { objects: [] }; throw err; });
        // Cosmic can't sort by date_posted, so sort newest first here, then take this page's slice
        const sorted = sortNewestFirst<Post>(data.objects);
        total = sorted.length;
        events = pageSlice(sorted, page);
    } catch (error) {
        console.error('Error fetching events:', error);
        notFound();
    }

    // ?page past the last page (e.g. a stale link) is a 404 rather than a misleading "no events"
    if (page > 1 && events.length === 0) notFound();

    return (
        <main className={`${bodyFont.className} flex-1 bg-[#f3f0ea] text-zinc-900`}>
            {/* Banner: set BANNER_IMAGE to the photo path once it is available */}
            <header className="relative overflow-hidden bg-black">
                {BANNER_IMAGE && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={BANNER_IMAGE} alt="" className="absolute inset-0 h-full w-full object-cover opacity-60" />
                )}
                <div className="content-width relative flex h-40 items-center sm:h-56">
                    <h1 className={`${displayFont.className} text-6xl leading-none text-white sm:text-7xl`}>Events</h1>
                </div>
            </header>

            <div className="content-width py-10 sm:py-14">
                <nav aria-label="Filter by category" className="mb-8 flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-16">
                    {[{ slug: '', title: 'All Events' }, ...categories].map((c) => {
                        const isActive = c.slug === (active?.slug ?? '');
                        return (
                            <Link
                                key={c.slug || 'all'}
                                href={c.slug ? `/events?category=${c.slug}` : '/events'}
                                aria-current={isActive ? 'page' : undefined}
                                className={`inline-flex min-h-11 items-center text-base uppercase tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a51c24] ${isActive ? 'text-[#a51c24]' : 'text-zinc-600 hover:text-zinc-900'}`}
                            >
                                {c.title}
                            </Link>
                        );
                    })}
                </nav>

                {events.length === 0 ? (
                    <EventsEmptyState />
                ) : (
                    // Without the illustration the list uses the full content width. With it, laptops get
                    // a flexible list column plus a fixed illustration column on the right.
                    <div className={DANCERS_IMAGE ? 'lg:grid lg:grid-cols-[minmax(0,1fr)_16rem] lg:items-center lg:gap-12 xl:grid-cols-[minmax(0,1fr)_20rem]' : ''}>
                        <div className="min-w-0">
                            <ul className="border-t border-zinc-300">
                            {events.map((event) => (
                                <li key={event.slug} className="border-b border-zinc-300">
                                    <EventRow
                                        href={`/events/${event.slug}`}
                                        title={event.metadata?.post_name || event.title}
                                        category={categoryLabel(event.metadata?.category)}
                                        date={event.metadata?.date_posted}
                                        description={toPlainText(event.metadata?.content) || undefined}
                                    />
                                </li>
                            ))}
                        </ul>
                        <Pagination current={page} total={totalPages(total)} categorySlug={active?.slug} />
                        </div>
                        {DANCERS_IMAGE && (
                            // decorative, desktop only: sits beside the list like the mockup
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                                src={DANCERS_IMAGE}
                                alt=""
                                aria-hidden="true"
                                className="pointer-events-none hidden w-full opacity-40 select-none lg:block"
                            />
                        )}
                    </div>
                )}
            </div>
        </main>
    );
}
