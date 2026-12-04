"use client";

import { useState } from "react";
import Image from "next/image";

export function YouTubeEmbed({
  videoId,
  title,
  thumbnail,
  thumbnailAlt,
}: {
  videoId: string;
  title: string;
  thumbnail: string;
  thumbnailAlt: string;
}) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="absolute inset-0 h-full w-full"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play video: ${title}`}
      className="group absolute inset-0 h-full w-full"
    >
      <Image
        src={thumbnail}
        alt={thumbnailAlt}
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <span
        aria-hidden
        className="absolute inset-0 bg-ink/25 transition-colors group-hover:bg-ink/40"
      />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-16 w-16 items-center justify-center border border-cream/60 bg-ink/40 text-cream backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M8 5.5v13l11-6.5L8 5.5Z" />
          </svg>
        </span>
      </span>
    </button>
  );
}
