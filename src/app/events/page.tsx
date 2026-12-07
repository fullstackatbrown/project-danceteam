import { cosmic } from '@/lib/cosmic';

import Link from 'next/link';
import { formatEventDate } from './formatEventDate';
import { bodyFont, displayFont } from './fonts';
import EventCardText from './EventCardText';
import EventCardWithImage from './EventCardWithImage';
import { notFound } from 'next/navigation';
import MasonryGrid from './MasonryGrid';
import { toMarkdown } from './excerpt';
import MarkdownExcerpt from './MarkdownExcerpt';
import { categoriesFromMetafields, categoryLabel } from './categories';


// Banner background image; null renders a plain black banner until the photo is added
const BANNER_IMAGE: string | null = null;

// Cosmic answers an empty result with a 404 error, so treat that as no objects
const orEmpty = (err: { status?: number }) => { if (err?.status === 404) return { objects: [], total: 0 }; throw err; };

export default async function EventsPage({ searchParams }: PageProps<'/events'>){
    const { category } = await searchParams;
    try {
        // Category options come from the `category` select on the `posts` type.
        // If they can't be loaded, the page still shows all posts, just without filters.
        const postsType = await Promise.resolve(cosmic.objectTypes.findOne('posts'))
        .catch((err) => { console.error('Error fetching post categories:', err); return null; });

        // removing others from the categories list to avoid confusion with the "All" option
        const categories = categoriesFromMetafields(postsType?.object_type?.metafields).filter((c) => c.slug !== 'others');

        // unknown or missing ?category= falls back to all posts
        const active = categories.find((c) => c.slug === category);

        const data = await Promise.resolve(cosmic.objects
        .find({ type : 'posts', ...(active && { 'metadata.category': active.title }) })
        .props('title,slug,metadata,description,location')
        .limit(50))
        .catch(orEmpty);
        
        console.log('EventsPage data(snapshot):', data.objects[0], '\nLength: ', data.total);
    

        return (
            <main className={`${bodyFont.className} flex-1 bg-[#f3f0ea] text-zinc-900`}>
                {/* Banner: set BANNER_IMAGE to the team photo path once it is available */}
                <header className="relative flex h-48 items-center justify-center overflow-hidden bg-black sm:h-64">
                    {BANNER_IMAGE && (
                        <img src={BANNER_IMAGE} alt="" className="absolute inset-0 h-full w-full object-cover opacity-50" />
                    )}
                    <div className="relative flex w-full items-center justify-center gap-4 px-4 sm:gap-6">
                        <span aria-hidden className="h-2 max-w-40 flex-1 border-y border-white" />
                        <h1 className={`${displayFont.className} text-center text-5xl leading-none text-white sm:text-7xl`}>Latest Updates</h1>
                        <span aria-hidden className="h-2 max-w-40 flex-1 border-y border-white" />
                    </div>
                </header>

                <div className="content-width py-10 sm:py-14">
                    <nav aria-label="Filter by category" className="mb-10 flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-16">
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

                    {data.objects.length === 0 ? (
                        <p className="border border-dashed border-zinc-400 p-10 text-center text-zinc-600">
                            {active ? 'No posts in this category yet.' : 'No events yet. Check back soon.'}
                        </p>
                    ) : (
                        <MasonryGrid
                            items={data.objects.map((event) => {
                                const excerpt = toMarkdown(event.metadata?.content);
                                const card = {
                                    href: `/events/${event.slug}`,
                                    title: event.metadata?.post_name || event.title,
                                    category: categoryLabel(event.metadata?.category),
                                    date: formatEventDate(event.metadata?.date_posted),
                                    excerpt: excerpt ? <MarkdownExcerpt source={excerpt} /> : undefined,
                                };
                                const imageSrc: string | undefined = event.metadata?.poster?.imgix_url;
                                return {
                                    key: event.slug,
                                    tall: Boolean(imageSrc),
                                    node: imageSrc ? <EventCardWithImage {...card} imageSrc={imageSrc} /> : <EventCardText {...card} />,
                                };
                            })}
                        />
                    )}
                </div>
            </main>
        )
    } catch (error) {
        console.error('Error fetching events:', error);
        return notFound();
    }
}
