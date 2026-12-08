// This is the event in detail page

import { notFound  } from "next/navigation";
import { cosmic } from "@/lib/cosmic";
import Link from "next/link";
import { formatEventDate } from "../formatEventDate";
import { bodyFont, displayFont } from "../fonts";
import PostContent from "./PostContent";
import OtherPostCard from "./OtherPostCard";
import ShareButton from "./ShareButton";
import { categoryLabel } from "../categories";
import { isEvent } from "../postType";
import { MAX_EVENTS, sortNewestFirst } from "../paging";
import type { Post } from "../types";

type Props = {
  params: Promise<{ slug: string }>;
};

// "Other Posts" visibility per index: 1 card on mobile, 2 from 640px, 3 from 1024px
const OTHER_POST_VISIBILITY = ['block', 'hidden sm:block', 'hidden lg:block'];

export default async function EventDetailPage({ params }: Props) {

    const { slug } = await params;

    // Cosmic answers an empty result with a 404 error, so treat that as not found
    const data = await Promise.resolve(cosmic.objects
    .find({ type: 'posts', slug : slug})
    .props('title,slug,metadata,description,location')
    .limit(1))
    .catch((err) => { if (err?.status === 404) return null; throw err; });

    const event = data?.objects[0];
    if (!event){
        notFound();
    }

    const { metadata } = event;
    // Events link back to /events and have no "Other Posts" row; everything else is a Post
    // (see postType.ts) and links back to the Latest Updates page.
    const eventPage = isEvent(metadata?.type);
    const back = eventPage ? { href: '/events', label: 'All events' } : { href: '/posts', label: 'Latest updates' };

    // "Other Posts": the 3 newest other Posts by date_posted. Cosmic can't sort by that field or
    // filter "not Event", so all posts are loaded, then filtered and sorted here (as on /events).
    // A failure here should not take down the post itself, so any error just hides the row.
    let otherPosts: Post[] = [];
    if (!eventPage) {
        const all = await Promise.resolve(cosmic.objects
        .find({ type: 'posts' })
        .props('title,slug,metadata')
        .limit(MAX_EVENTS))
        .catch((err) => { if (err?.status !== 404) console.error('Error fetching other posts:', err); return { objects: [] }; });
        const candidates = (all.objects as Post[]).filter((p) => p.slug !== slug && !isEvent(p.metadata?.type));
        otherPosts = sortNewestFirst(candidates).slice(0, 3);
    }

    const title = metadata?.post_name || event.title;
    const meta = [categoryLabel(metadata?.category), formatEventDate(metadata?.date_posted), metadata?.location].filter(Boolean).join(' · ');
    const imageSrc: string | undefined = metadata?.poster?.imgix_url;

    return (
        <main className={`${bodyFont.className} flex-1 bg-[#f4f4f4] text-zinc-900`}>
            <header className="bg-[#7a1712] text-white">
                <div className={`mx-auto max-w-4xl px-4 pt-6 sm:px-8 ${imageSrc ? 'pb-32 sm:pb-40' : 'pb-16 sm:pb-20'}`}>
                    <Link
                        href={back.href}
                        className="inline-flex min-h-11 items-center gap-2 text-sm font-medium uppercase tracking-wide text-white/80 transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-4 w-4" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                        </svg>
                        {back.label}
                    </Link>
                    <div className="mt-8 flex items-start justify-between gap-4">
                        <h1 className={`${displayFont.className} max-w-2xl text-5xl leading-none sm:text-7xl`}>{title}</h1>
                        <ShareButton title={title} />
                    </div>
                    {meta && <p className="mt-4 text-sm uppercase tracking-wider text-white/75">{meta}</p>}
                </div>
            </header>

            <div className="mx-auto max-w-4xl px-4 pb-16 sm:px-8">
                {/* flow-root stops the image's negative margin from collapsing into the article,
                    which would drag the whole panel up over the banner instead of just the image */}
                <article className="flow-root border-x border-b border-[#a51c24]/60 bg-[#f4f4f4] px-5 pb-12 sm:px-12">
                    {imageSrc && (
                        // pulled up so the image straddles the banner edge, like the mockup
                        <div className="relative -mt-24 mx-auto max-w-md border-4 border-[#a51c24] bg-zinc-900 sm:-mt-32">
                            <img src={imageSrc} alt={`Image for ${title}`} className="h-auto w-full" />
                        </div>
                    )}
                    <div className="mx-auto max-w-xl pt-12">
                        <PostContent content={metadata?.content} />
                    </div>
                </article>

                {otherPosts.length > 0 && (
                    <section aria-labelledby="other-posts" className="mt-10">
                        <h2 id="other-posts" className="text-lg text-zinc-900">Other Posts</h2>
                        <ul className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {otherPosts.map((p, i) => (
                                <li key={p.slug} className={OTHER_POST_VISIBILITY[i]}>
                                    <OtherPostCard
                                        href={`/events/${p.slug}`}
                                        title={p.metadata?.post_name || p.title}
                                        imageSrc={p.metadata?.poster?.imgix_url}
                                    />
                                </li>
                            ))}
                        </ul>
                    </section>
                )}
            </div>
        </main>
    );
}
