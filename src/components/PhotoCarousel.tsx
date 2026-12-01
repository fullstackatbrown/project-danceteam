"use client";

import { useState } from "react";
import type { HeroSlide } from "@/types/homepage";

// Banner that shows one photo at a time with previous/next buttons.
// Animation and final layout are still to come (waiting on the design).
export default function PhotoCarousel({ slides }: { slides: HeroSlide[] }) {
  // Skip rows where no image was uploaded.
  const photos = slides.filter((slide) => slide.image);
  const [index, setIndex] = useState(0);

  if (photos.length === 0) return null;

  const current = photos[index];
  const showPrevious = () => setIndex((index - 1 + photos.length) % photos.length);
  const showNext = () => setIndex((index + 1) % photos.length);

  return (
    <div className="absolute inset-0">
      <img
        src={current.image!.imgix_url}
        alt={current.alt_text ?? ""}
        className="h-full w-full object-cover md:opacity-40"
      />
      {photos.length > 1 && (
        <div className="absolute bottom-4 right-4 flex gap-2">
          <button onClick={showPrevious} aria-label="Previous photo" className="rounded-full bg-white/80 px-3 py-1">
            ‹
          </button>
          <button onClick={showNext} aria-label="Next photo" className="rounded-full bg-white/80 px-3 py-1">
            ›
          </button>
        </div>
      )}
    </div>
  );
}
