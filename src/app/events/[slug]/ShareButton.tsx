'use client';

import { useEffect, useRef, useState } from 'react';

type Status = 'idle' | 'copied' | 'error';

// Shares the current post: the native share sheet where supported (mostly mobile),
// otherwise copies the link to the clipboard and briefly confirms it.
export default function ShareButton({ title }: { title: string }) {
    const [status, setStatus] = useState<Status>('idle');
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

    function flash(next: Status) {
        setStatus(next);
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => setStatus('idle'), 2000);
    }

    async function share() {
        const url = window.location.href;
        if (navigator.share) {
            try {
                await navigator.share({ title, url });
                return;
            } catch (err) {
                // the user closing the share sheet is not an error
                if (err instanceof DOMException && err.name === 'AbortError') return;
                // any other failure falls through to copying the link
            }
        }
        try {
            await navigator.clipboard.writeText(url);
            flash('copied');
        } catch {
            flash('error');
        }
    }

    return (
        <div className="flex items-center gap-2">
            <span aria-live="polite" className="text-xs uppercase tracking-wide text-white/80">
                {status === 'copied' ? 'Link copied' : status === 'error' ? "Couldn't copy link" : ''}
            </span>
            <button
                type="button"
                onClick={share}
                aria-label="Share this post"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-white/80 transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="h-6 w-6" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15V3m0 0L8 7m4-4l4 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                </svg>
            </button>
        </div>
    );
}
