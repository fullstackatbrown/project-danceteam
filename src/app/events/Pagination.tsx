import Link from 'next/link';
import { pageHref, pageItems } from './paging';

type Props = { current: number; total: number; categorySlug?: string };

const linkBase =
    'inline-flex min-h-11 min-w-8 items-center justify-center text-sm uppercase tracking-wider transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a51c24]';

// "← PREV  01 02 03  NEXT →" below the events list, as in the mockup.
// Prev appears from page 2, Next until the last page. Hidden when there is only one page.
export default function Pagination({ current, total, categorySlug }: Props) {
    if (total <= 1) return null;
    return (
        <nav aria-label="Events pages" className="mt-8 flex flex-wrap items-center gap-x-3">
            {current > 1 && (
                <Link href={pageHref(current - 1, categorySlug)} rel="prev" className={`${linkBase} mr-2 text-[#a51c24] hover:text-[#7a1712]`}>
                    <span aria-hidden="true">←&nbsp;</span>Previous
                </Link>
            )}
            {pageItems(current, total).map((item, i) =>
                item === 'gap' ? (
                    <span key={`gap-${i}`} aria-hidden="true" className="text-sm text-zinc-500">…</span>
                ) : (
                    <Link
                        key={item}
                        href={pageHref(item, categorySlug)}
                        aria-label={`Page ${item}`}
                        aria-current={item === current ? 'page' : undefined}
                        className={`${linkBase} ${item === current ? 'font-semibold text-[#a51c24] underline underline-offset-4' : 'text-zinc-600 hover:text-[#a51c24]'}`}
                    >
                        {String(item).padStart(2, '0')}
                    </Link>
                ),
            )}
            {current < total && (
                <Link href={pageHref(current + 1, categorySlug)} rel="next" className={`${linkBase} ml-2 text-[#a51c24] hover:text-[#7a1712]`}>
                    Next<span aria-hidden="true">&nbsp;→</span>
                </Link>
            )}
        </nav>
    );
}
