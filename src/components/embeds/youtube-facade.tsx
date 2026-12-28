"use client";

import { useState } from "react";

type Thumb = "maxresdefault" | "hqdefault";

/**
 * Click-to-play facade. Shows a static thumbnail and only loads YouTube's iframe (and its
 * ~0.5 MB of scripts) once the visitor presses play.
 */
export function YouTubeFacade({ id, title, start }: { id: string; title: string; start?: number }) {
  const [playing, setPlaying] = useState(false);
  const [thumb, setThumb] = useState<Thumb>("maxresdefault");

  const params = new URLSearchParams({ autoplay: "1", rel: "0" });
  if (start) params.set("start", String(start));

  // YouTube serves a 120×90 placeholder (not a 404) when no HD thumbnail exists.
  const checkThumb = (img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth > 0 && img.naturalWidth <= 120) setThumb("hqdefault");
  };

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-black">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?${params}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
          className="group absolute inset-0 size-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- third-party thumbnail */}
          <img
            key={thumb}
            ref={checkThumb}
            src={`https://i.ytimg.com/vi/${id}/${thumb}.jpg`}
            alt=""
            loading="lazy"
            decoding="async"
            onLoad={(event) => checkThumb(event.currentTarget)}
            onError={() => setThumb("hqdefault")}
            className="size-full object-cover"
          />
          <span className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/25" />
          <span className="absolute left-1/2 top-1/2 flex h-12 w-[68px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl bg-[#f03] text-white shadow-lg transition-transform group-hover:scale-105">
            <svg viewBox="0 0 24 24" className="ml-0.5 size-6 fill-current" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
