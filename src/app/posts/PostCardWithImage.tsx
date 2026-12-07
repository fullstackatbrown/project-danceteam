import Link from 'next/link';
import type { PostCardProps } from './PostCardText';
import { displayFont } from '../events/fonts';

type Props = PostCardProps & { imageSrc: string };

// Post card with an image on top: image, meta line, title, and a short excerpt.
export default function PostCardWithImage({ href, title, category, date, excerpt, imageSrc }: Props) {
    const meta = [category, date].filter(Boolean).join(' · ');
    return (
        <Link
            href={href}
            className="group block overflow-hidden border border-zinc-300 bg-white transition-colors duration-200 hover:border-zinc-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a51c24]"
        >
            <div className="aspect-[5/4] overflow-hidden bg-zinc-900">
                <img
                    className="h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
                    src={imageSrc}
                    alt={`Image for ${title}`}
                    loading="lazy"
                />
            </div>
            <div className="px-6 py-6">
                {meta && <p className="text-xs font-medium uppercase tracking-wider text-[#a51c24]">{meta}</p>}
                <h2 className={`${displayFont.className} mt-1 text-3xl leading-tight text-zinc-900 group-hover:text-[#a51c24]`}>
                    {title}
                </h2>
                {excerpt && <div className="mt-3 line-clamp-5 text-sm leading-relaxed text-zinc-700">{excerpt}</div>}
            </div>
        </Link>
    );
}
