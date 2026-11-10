import { cosmic } from '@/lib/cosmic';

import Link from 'next/link';
import { eventDateParts, formatEventDate } from './formatEventDate';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';


export default async function EventsPage(){
    try {
        const data = await cosmic.objects
        .find({ type : 'posts'})
        .props('title,slug,metadata,description,location')
        .limit(10)
        .depth(1);
        
        console.log('EventsPage data(snapshot):', data.objects[0], '\nLength: ', data.total);
    

        return ( // minimal placeholder styling until designer input is ready
            <main className="flex-1 bg-white font-sans text-zinc-900">
                <div className="content-width py-16 sm:py-24">
                    <header className="mb-12 max-w-2xl">
                        <p className="text-sm font-semibold uppercase tracking-widest text-red-700">Brown Dance Team</p>
                        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Events</h1>
                        <p className="mt-4 text-lg leading-relaxed text-zinc-600">
                            Halftime Shows, competitions, community performances, and more. Tap a post for details.
                        </p>
                    </header>

                    {data.objects.length === 0 ? (
                        <p className="rounded-xl border border-dashed border-zinc-300 p-10 text-center text-zinc-600">
                            No events yet. Check back soon.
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
