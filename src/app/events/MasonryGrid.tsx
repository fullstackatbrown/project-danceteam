'use client';

import { useSyncExternalStore, type ReactNode } from 'react';

export type MasonryItem = { key: string; node: ReactNode; tall: boolean };

// Column counts per breakpoint, matching Tailwind's sm (640px) and lg (1024px).
const QUERIES: [string, number][] = [['(min-width: 1024px)', 3], ['(min-width: 640px)', 2]];

function getColumnCount() {
    return QUERIES.find(([q]) => window.matchMedia(q).matches)?.[1] ?? 1;
}

function subscribe(onChange: () => void) {
    const lists = QUERIES.map(([q]) => window.matchMedia(q));
    lists.forEach((l) => l.addEventListener('change', onChange));
    return () => lists.forEach((l) => l.removeEventListener('change', onChange));
}

// Estimated card heights: a card with an image is roughly three text cards tall.
const TALL_WEIGHT = 3;
const SHORT_WEIGHT = 1;

// Places each item, in order, into the currently shortest column (leftmost on ties).
// This keeps newest posts near the top while filling gaps like the design mockup.
export function distribute(items: MasonryItem[], columnCount: number): MasonryItem[][] {
    const columns: MasonryItem[][] = Array.from({ length: columnCount }, () => []);
    const heights = new Array(columnCount).fill(0);
    for (const item of items) {
        const shortest = heights.indexOf(Math.min(...heights));
        columns[shortest].push(item);
        heights[shortest] += item.tall ? TALL_WEIGHT : SHORT_WEIGHT;
    }
    return columns;
}

export default function MasonryGrid({ items }: { items: MasonryItem[] }) {
    // Server render uses one column; the real count applies right after hydration.
    const columnCount = useSyncExternalStore(subscribe, getColumnCount, () => 1);
    const columns = distribute(items, columnCount);

    return (
        <div className="flex items-start gap-6">
            {columns.map((column, i) => (
                // every second column is pushed down for the staggered look
                <ul key={i} className={`flex min-w-0 flex-1 flex-col gap-6 ${i % 2 === 1 ? 'mt-12' : ''}`}>
                    {column.map((item) => (
                        <li key={item.key}>{item.node}</li>
                    ))}
                </ul>
            ))}
        </div>
    );
}
