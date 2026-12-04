"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";

type Photo = { slug: string; title: string; caption: string; url: string };

// Album grid; clicking a photo opens it full screen with previous/next browsing.
export default function PhotoGrid({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (by: number) => setOpen((i) => (i === null ? i : (i + by + photos.length) % photos.length)),
    [photos.length],
  );

  // Keyboard: arrows browse, Escape closes. Also stop the page scrolling behind.
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open, close, step]);

  const photo = open === null ? null : photos[open];

  return (
    <>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {photos.map((p, i) => (
          <button
            key={p.slug}
            type="button"
            onClick={() => setOpen(i)}
            className="group cursor-zoom-in overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D2B1F]"
            aria-label={`Enlarge photo ${i + 1} of ${photos.length}`}
          >
            <img
              className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              src={`${p.url}?w=800&auto=format,compress`}
              alt={p.title}
              loading="lazy"
            />
          </button>
        ))}
      </div>

      {photo && open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={photo.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95"
          onClick={close}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <img
            key={photo.slug}
            src={`${photo.url}?w=2400&auto=format,compress`}
            alt={photo.title}
            className="max-h-[90vh] max-w-[calc(100vw-2rem)] object-contain sm:max-w-[calc(100vw-10rem)]"
            onClick={(e) => e.stopPropagation()}
          />

          <p className="absolute top-4 left-4 rounded-md bg-white/10 px-3 py-1.5 text-sm text-white/90">
            {photo.caption || `${open + 1} / ${photos.length}`}
            {photo.caption && <span className="ml-2 text-white/50">{open + 1} / {photos.length}</span>}
          </p>

          <LightboxButton label="Close" className="top-2 right-2" onClick={close}>
            <FiX className="h-7 w-7" />
          </LightboxButton>
          {photos.length > 1 && (
            <>
              <LightboxButton label="Previous photo" className="left-2 top-1/2 -translate-y-1/2" onClick={() => step(-1)}>
                <FiChevronLeft className="h-9 w-9" />
              </LightboxButton>
              <LightboxButton label="Next photo" className="right-2 top-1/2 -translate-y-1/2" onClick={() => step(1)}>
                <FiChevronRight className="h-9 w-9" />
              </LightboxButton>
            </>
          )}
        </div>
      )}
    </>
  );
}

function LightboxButton({
  label,
  className,
  onClick,
  children,
}: {
  label: string;
  className: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      className={`absolute flex h-12 w-12 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white ${className}`}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      {children}
    </button>
  );
}
