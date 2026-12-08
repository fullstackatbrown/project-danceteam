import Link from 'next/link';
import { displayFont } from './fonts';
import { eventDateParts, formatEventDate } from './formatEventDate';

type Props = {
    href: string;
    title: string;
    category?: string;
    date?: unknown; // raw Cosmic date value
    description?: string;
};

// One event in the /events list: date block, category · date, title, one-line description, arrow.
export default function EventRow({ href, title, category, date, description }: Props) {
    const parts = eventDateParts(date);
    const meta = [category, formatEventDate(date)].filter(Boolean).join(' · ');
    return (
        <Link
            href={href}
            className="group flex items-center gap-4 py-5 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a51c24] sm:gap-8"
        >
            <div className="w-14 shrink-0 text-center text-[#a51c24] sm:w-16" aria-hidden={!parts}>
                {parts && (
                    <>
                        <p className={`${displayFont.className} text-4xl leading-none`}>{parts.day}</p>
                        <p className="mt-1 whitespace-nowrap text-[10px] uppercase tracking-wider">
                            {parts.month} · {parts.year}
                        </p>
                    </>
                )}
            </div>
            <div className="min-w-0 flex-1">
                {meta && <p className="text-[11px] uppercase tracking-wider text-zinc-500">{meta}</p>}
                <h2 className={`${displayFont.className} text-2xl leading-tight text-zinc-900 group-hover:text-[#a51c24] sm:text-3xl`}>
                    {title}
                </h2>
                {description && <p className="mt-0.5 truncate text-sm text-zinc-600">{description}</p>}
            </div>
            <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-5 w-5 shrink-0 text-[#a51c24] transition-transform duration-200 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                aria-hidden="true"
            >
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8" />
            </svg>
        </Link>
    );
}
