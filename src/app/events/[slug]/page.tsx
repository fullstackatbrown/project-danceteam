// This is the event in detail page

import { notFound  } from "next/navigation";
import { cosmic } from "@/lib/cosmic";
import Link from "next/link";
import { formatEventDate } from "../formatEventDate";
import { MDXRemote } from 'next-mdx-remote/rsc';

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function EventDetailPage({ params }: Props) {

    const { slug } = await params;

    // Cosmic answers an empty result with a 404 error, so treat that as not found
    const data = await Promise.resolve(cosmic.objects
    .find({ type: 'posts', slug : slug})
    .depth(1)
    .props('title,slug,metadata,description,location')
    .limit(1))
    .catch((err) => { if (err?.status === 404) return null; throw err; });

    const event = data?.objects[0];
    if (!event){
        console.log(data);
        notFound();
    }

    const { metadata } = event;
    const title = metadata?.post_name || event.title;
    const date = formatEventDate(metadata?.date_posted);

    return ( // minimal placeholder styling until designer input is ready
        <main className="flex-1 bg-white font-sans text-zinc-900">
            <div className="content-width py-12 sm:py-16">
                <Link
                    href="/events"
                    className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md text-sm font-medium text-zinc-600 transition-colors duration-200 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-700"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="h-4 w-4"
                        aria-hidden="true"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                    </svg>
                    All events
                </Link>

                <article className="mt-8 grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-14">
                    <div className="overflow-hidden rounded-2xl bg-zinc-100 md:self-start">
                        {metadata?.poster?.imgix_url ? (
                            <img className="h-auto w-full" src={metadata.poster.imgix_url} alt={`Poster for ${title}`} />
                        ) : (
                            <div className="aspect-[4/5]" />
                        )}
                    </div>

                    <div className="flex flex-col">
                        {metadata?.category?.title && (
                            <span className="mb-3 self-start rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-700">{metadata.category.title}</span>
                        )}
                        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>

                        <dl className="mt-6 grid gap-4 border-y border-zinc-200 py-6 sm:grid-cols-2">
                            {date && (
                                <div>
                                    <dt className="text-xs font-semibold uppercase tracking-widest text-red-700">Date</dt>
                                    <dd className="mt-1 text-base">{date}</dd>
                                </div>
                            )}
                            {metadata?.location && (
                                <div>
                                    <dt className="text-xs font-semibold uppercase tracking-widest text-red-700">Location</dt>
                                    <dd className="mt-1 text-base">{metadata.location}</dd>
                                </div>
                            )}
                        </dl>

                        {metadata?.content && (
                            // markdown HTML authored by the team in Cosmic (trusted source)
                            // <div
                            //     className="mt-6 max-w-prose space-y-4 text-base leading-relaxed text-zinc-700 [&_a]:text-red-700 [&_a]:underline [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:font-semibold [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6"
                            //     dangerouslySetInnerHTML={{ __html: metadata.content }}
                            // />
                            <MDXRemote source={metadata.content} />
                        )}
                    </div>
                </article>
            </div>
        </main>
    );
}
