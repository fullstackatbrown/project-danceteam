"use client";

import { useEffect, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiPause, FiPlay } from "react-icons/fi";
import type { HeroSlide } from "@/types/homepage";

const SECONDS_PER_PHOTO = 5;

// Framed photo slideshow for the homepage hero: one photo at a time,
// with previous / pause / next buttons in the bottom-right corner.
export default function PhotoCarousel({ slides }: { slides: HeroSlide[] }) {
  // Skip rows where no image was uploaded.
  const photos = slides.filter((slide) => slide.image);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    // Don't auto-advance for visitors who asked for reduced motion.
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!playing || reducedMotion || photos.length < 2) return;
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % photos.length),
      SECONDS_PER_PHOTO * 1000,
    );
    return () => clearInterval(timer);
  }, [playing, photos.length]);

  if (photos.length === 0) return null;

  const current = photos[index];
  const showPrevious = () => setIndex((index - 1 + photos.length) % photos.length);
  const showNext = () => setIndex((index + 1) % photos.length);
  const buttonClass =
    "flex h-6 w-6 items-center justify-center bg-cream text-ink hover:bg-white";

  return (
    <div className="relative h-full w-full border-[6px] border-cream bg-zinc-900">
      <img
        src={current.image!.imgix_url}
        alt={current.alt_text ?? ""}
        className="h-full w-full object-cover"
      />
      {current.alt_text && (
        <span className="absolute right-0 top-0 bg-cream px-2 py-1 font-display text-xs tracking-wide text-ink">
          {current.alt_text}
        </span>
      )}
      {photos.length > 1 && (
        <div className="absolute bottom-0 right-0 flex gap-1 bg-cream p-1">
          <button onClick={showPrevious} aria-label="Previous photo" className={buttonClass}>
            <FiChevronLeft />
          </button>
          <button
            onClick={() => setPlaying(!playing)}
            aria-label={playing ? "Pause slideshow" : "Play slideshow"}
            className={buttonClass}
          >
            {playing ? <FiPause className="text-xs" /> : <FiPlay className="text-xs" />}
          </button>
          <button onClick={showNext} aria-label="Next photo" className={buttonClass}>
            <FiChevronRight />
          </button>
        </div>
      )}
    </div>
  );
}
