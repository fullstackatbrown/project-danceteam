import { cosmic } from '@/lib/cosmic';
import { notFound } from 'next/navigation';
import { formatEventDate } from '../events/formatEventDate';
import { bodyFont, displayFont } from '../events/fonts';
import { toMarkdown } from '../events/excerpt';
import { categoryLabel } from '../events/categories';
import type { Post } from '../events/types';
import { isEvent } from '../events/postType';
import { MAX_EVENTS } from '../events/paging';
import PostCardText from './PostCardText';
import PostCardWithImage from './PostCardWithImage';
import MasonryGrid from './MasonryGrid';
import MarkdownExcerpt from './MarkdownExcerpt';

// Render on every request (like /events) so new Cosmic posts appear without a redeploy
export const dynamic = 'force-dynamic';

// Banner background image; null renders a plain black banner until the photo is added
const BANNER_IMAGE: string | null = null;

// "Latest Updates" feed: every non-event post as a card (with or without image) in a masonry layout.
// Posts open the shared post page at /events/[slug].
export default async function PostsPage() {
    let posts: Post[];
    try {
        // Cosmic answers an empty result with a 404 error, so treat that as no posts
        const data = await Promise.resolve(cosmic.objects
        .find({ type: 'posts' })
        .props('title,slug,metadata')
        .limit(MAX_EVENTS))
        .catch((err) => { if (err?.status === 404) return { objects: [] }; throw err; });
        // Everything not explicitly an Event (including a missing type) is a Post. Filtered here
        // rather than in the query because Cosmic can't match "not Event or missing" in one filter.
        posts = (data.objects as Post[]).filter((post) => !isEvent(post.metadata?.type));
    } catch (error) {
        console.error('Error fetching posts:', error);
        notFound();
    }

    return (
        <main className={`${bodyFont.className} flex-1 bg-[#f3f0ea] text-zinc-900`}>
            {/* Banner: set BANNER_IMAGE to the team photo path once it is available */}
            <header className="relative flex h-48 items-center justify-center overflow-hidden bg-black sm:h-64">
                {BANNER_IMAGE && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={BANNER_IMAGE} alt="" className="absolute inset-0 h-full w-full object-cover opacity-50" />
                )}
                <div className="relative flex w-full items-center justify-center gap-4 px-4 sm:gap-6">
                    <span aria-hidden className="h-2 max-w-40 flex-1 border-y border-white" />
                    <h1 className={`${displayFont.className} text-center text-5xl leading-none text-white sm:text-7xl`}>Latest Updates</h1>
                    <span aria-hidden className="h-2 max-w-40 flex-1 border-y border-white" />
                </div>
            </header>

            <div className="content-width py-10 sm:py-14">
                {posts.length === 0 ? (
                    <p className={`${displayFont.className} py-24 text-center text-5xl leading-[1.05] text-[#d6ccc4] sm:text-7xl`}>
                        No posts yet — check back soon!
                    </p>
                ) : (
                    <MasonryGrid
                        items={posts.map((post) => {
                            const excerpt = toMarkdown(post.metadata?.content);
                            const card = {
                                href: `/events/${post.slug}`,
                                title: post.metadata?.post_name || post.title,
                                category: categoryLabel(post.metadata?.category),
                                date: formatEventDate(post.metadata?.date_posted),
                                excerpt: excerpt ? <MarkdownExcerpt source={excerpt} /> : undefined,
                            };
                            const imageSrc: string | undefined = post.metadata?.poster?.imgix_url;
                            return {
                                key: post.slug,
                                tall: Boolean(imageSrc),
                                node: imageSrc ? <PostCardWithImage {...card} imageSrc={imageSrc} /> : <PostCardText {...card} />,
                            };
                        })}
                    />
                )}
            </div>
        </main>
    );
}
