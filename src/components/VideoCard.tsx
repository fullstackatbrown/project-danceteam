"use client";

import { useEffect, useRef, useState } from "react";
import { Video } from "@/types/video";
import { getYouTubeId, getEmbedUrl, getThumbnailUrl } from "@/lib/youtube";

// A framed video from the "Video Archive" design: shows the YouTube thumbnail with a
// play button and swaps in the player on click. `className` sets the size/aspect ratio.
export default function VideoCard({ video, className = "" }: { video: Video; className?: string }) {
  const [playing, setPlaying] = useState(false);
  const [lowResThumb, setLowResThumb] = useState(false);
  const thumbRef = useRef<HTMLImageElement>(null);
  const id = getYouTubeId(video.metadata.youtube_url);

  // The thumbnail can finish loading before React hydrates, so also check it once on mount.
  useEffect(() => {
    const img = thumbRef.current;
    if (img?.complete && img.naturalWidth <= 120) setLowResThumb(true);
  }, []);

  if (!id) return null;

  return (
    <div className={`relative overflow-hidden border-[3px] border-[#7e0000] bg-[#f5f5f5] ${className}`}>
      {playing ? (
        <iframe
          src={getEmbedUrl(id)}
          title={video.title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play ${video.title}`}
          className="group absolute inset-0 h-full w-full"
        >
          <img
            ref={thumbRef}
            src={getThumbnailUrl(id, lowResThumb ? "hqdefault" : "maxresdefault")}
            // YouTube serves a 120x90 gray placeholder (not an error) when maxres is missing
            loading="lazy"
            onLoad={(e) => e.currentTarget.naturalWidth <= 120 && setLowResThumb(true)}
            onError={() => setLowResThumb(true)}
            alt=""
            className="h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors group-hover:bg-black/40">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 shadow-lg transition-transform motion-safe:group-hover:scale-110">
              <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-[#7e0000]">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
