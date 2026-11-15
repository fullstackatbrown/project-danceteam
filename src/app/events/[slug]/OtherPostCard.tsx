import Link from 'next/link';
import { displayFont } from '../fonts';

type Props = { href: string; title: string; imageSrc?: string };

// Compact card for the "Other Posts" row: optional image and title.
export default function OtherPostCard({ href, title, imageSrc }: Props) {
    return (
        <Link
            href={href}
            className="group flex h-full flex-col overflow-hidden border border-[#a51c24]/60 bg-white transition-colors duration-200 hover:border-[#a51c24] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a51c24]"
        >
            <div className="aspect-[3/2] overflow-hidden bg-[#7a1712]">
                {imageSrc && (
                    <img
                        src={imageSrc}
                        alt={`Image for ${title}`}
                        className="h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
                        loading="lazy"
                    />
                )}
            </div>
            <h3 className={`${displayFont.className} px-4 py-4 text-2xl leading-tight text-zinc-900 group-hover:text-[#a51c24]`}>
                {title}
            </h3>
        </Link>
    );
}
