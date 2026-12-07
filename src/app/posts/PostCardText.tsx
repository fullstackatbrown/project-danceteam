import Link from 'next/link';
import type { ReactNode } from 'react';
import { displayFont } from '../events/fonts';

export type PostCardProps = {
    href: string;
    title: string;
    category?: string;
    date?: string;
    excerpt?: ReactNode;
};

// Post card without an image: meta line, title, and a short excerpt.
export default function PostCardText({ href, title, category, date, excerpt }: PostCardProps) {
    const meta = [category, date].filter(Boolean).join(' · ');
    return (
        <Link
            href={href}
            className="group block border border-zinc-300 bg-white px-6 py-6 transition-colors duration-200 hover:border-zinc-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a51c24]"
        >
            {meta && <p className="text-xs font-medium uppercase tracking-wider text-[#a51c24]">{meta}</p>}
            <h2 className={`${displayFont.className} mt-1 text-3xl leading-tight text-zinc-900 group-hover:text-[#a51c24]`}>
                {title}
            </h2>
            {excerpt && <div className="mt-3 line-clamp-5 text-sm leading-relaxed text-zinc-700">{excerpt}</div>}
        </Link>
    );
}
