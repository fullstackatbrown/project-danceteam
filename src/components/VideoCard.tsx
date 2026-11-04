"use client";

import { useState } from "react";
import { Video } from "@/types/video";
import { getYouTubeId, getEmbedUrl, getThumbnailUrl } from "@/lib/youtube";

export default function VideoCard({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);
  const id = getYouTubeId(video.metadata.youtube_url);

  if (!id) return null;

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black shadow-md">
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
              src={getThumbnailUrl(id)}
              alt=""
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors group-hover:bg-black/40">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 shadow-lg transition-transform group-hover:scale-110">
                <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-black">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </span>
          </button>
        )}
      </div>

      <div>
        <h3 className="text-lg font-semibold">{video.title}</h3>
        <p className="text-sm text-gray-500">{video.metadata.subtitle}</p>
      </div>
    </div>
  );
}