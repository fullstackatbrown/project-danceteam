import { cosmic } from '@/lib/cosmic';

import Link from 'next/link';
import { eventDateParts, formatEventDate } from './formatEventDate';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';


// Cosmic answers an empty result with a 404 error, so treat that as no objects
const orEmpty = (err: { status?: number }) => { if (err?.status === 404) return { objects: [], total: 0 }; throw err; };

export default async function EventsPage({ searchParams }: PageProps<'/events'>){
    const { category } = await searchParams;
    try {
        const { objects: allCategories } = await Promise.resolve(cosmic.objects
        .find({ type: 'categories' })
        .props('id,slug,title'))
        .catch(orEmpty);

        // removing others from the categories list to avoid confusion with the "All" option
        const categories = allCategories.filter((c) => c.slug !== 'others');

        // unknown or missing ?category= falls back to all posts
        const active = categories.find((c) => c.slug === category);

        const data = await Promise.resolve(cosmic.objects
        .find({ type : 'posts', ...(active && { 'metadata.category': active.id }) })
        .props('title,slug,metadata,description,location')
        .limit(50)
        .depth(1))
        .catch(orEmpty);
        
        console.log('EventsPage data(snapshot):', data.objects[0], '\nLength: ', data.total);
    

        return ( // minimal placeholder styling until designer input is ready
            <main className="flex-1 bg-white font-sans text-zinc-900">
                <div className="content-width py-16 sm:py-24">
                    <header className="mb-12 max-w-2xl">
                        {/* <p className="text-sm font-semibold uppercase tracking-widest text-red-700">Brown Dance Team</p> */}
                        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Events</h1>
                        <p className="mt-4 text-lg leading-relaxed text-zinc-600">
                            Halftime Shows, competitions, community performances, and more. Tap a post for details.
                        </p>
                    </header>

                    <nav aria-label="Filter by category" className="mb-10 flex flex-wrap gap-2">
                        {[{ slug: '', title: 'All' }, ...categories].map((c) => {
                            const isActive = c.slug === (active?.slug ?? '');
                            return (
                                <Link
                                    key={c.slug || 'all'}
                                    href={c.slug ? `/events?category=${c.slug}` : '/events'}
                                    aria-current={isActive ? 'page' : undefined}
                                    className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 ${isActive ? 'border-red-700 bg-red-700 text-white' : 'border-zinc-300 text-zinc-700 hover:border-zinc-500'}`}
                                >
                                    {c.title}
                                </Link>
                            );
                        })}
                    </nav>

                    {data.objects.length === 0 ? (
                        <p className="rounded-xl border border-dashed border-zinc-300 p-10 text-center text-zinc-600">
                            {active ? 'No posts in this category yet.' : 'No events yet. Check back soon.'}
                        </p>
                    ) : (
                        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                            {data.objects.map((event) => {
                                const date = eventDateParts(event.metadata?.date_posted);
                                const title = event.metadata?.post_name || event.title;
                                // rich-text content is HTML; strip tags for a short plain-text excerpt
                                const excerpt = event.metadata?.content?.replace(/<[^>]+>/g, ' ').trim();
                                return (
                                    <li key={event.slug}>
                                        <Link
                                            href={`/events/${event.slug}`}
                                            className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-colors duration-200 hover:border-zinc-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-700"
                                        >
                                            <div className="relative aspect-[4/5] overflow-hidden bg-zinc-100">
                                                {event.metadata?.poster?.imgix_url && (
                                                    <img
                                                        className="h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
                                                        src={event.metadata.poster.imgix_url}
                                                        alt={`Poster for ${title}`}
                                                        loading="lazy"
                                                    />
                                                )}
                                                {date && (
                                                    <div className="absolute left-4 top-4 flex min-w-14 flex-col items-center rounded-lg bg-white px-3 py-2 leading-none shadow-sm">
                                                        <span className="text-xs font-semibold uppercase text-red-700">{date.month}</span>
                                                        <span className="mt-1 text-2xl font-semibold">{date.day}</span>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="flex flex-1 flex-col gap-2 p-5">
                                                {event.metadata?.category?.title && (
                                                    <span className="self-start rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-700">{event.metadata.category.title}</span>
                                                )}
                                                <h2 className="text-lg font-semibold leading-snug group-hover:text-red-700">{title}</h2>
                                                <p className="text-sm text-zinc-600">
                                                    {[formatEventDate(event.metadata?.date_posted), event.metadata?.location].filter(Boolean).join(' · ')}
                                                </p>
                                                {excerpt && (
                                                    <MDXRemote source={excerpt} className="mt-2 text-sm text-zinc-600" />
                                                )}
                                            </div>
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </div>
            </main>
        )
    } catch (error) {
        console.error('Error fetching events:', error);
        return notFound();
    }
}
