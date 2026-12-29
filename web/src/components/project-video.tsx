"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";

/** A project's installation video: the still and a play button first, then
 *  the browser's own controls. Nothing downloads until it is played. */
export function ProjectVideo({ src, poster, title, duration, caption }: {
  src: string; poster: string; title: string; duration?: string; caption?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  return (
    <figure>
      <div className="relative aspect-video overflow-hidden bg-foreground">
        <video ref={ref} src={src} poster={poster} controls={started} playsInline muted preload="none"
          aria-label={`${title}: installation video`} className="absolute inset-0 size-full" />
        {!started && (
          <button type="button" aria-label={`Play video: ${title}`}
            onClick={() => { setStarted(true); ref.current?.play().catch(() => {}); ref.current?.focus(); }}
            className="group absolute inset-0 flex items-center justify-center bg-neutral-950/20 transition-colors duration-300 hover:bg-neutral-950/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-brand-green">
            <span className="flex size-20 items-center justify-center bg-brand-green text-white transition-transform duration-300 group-hover:scale-110">
              <Play className="ml-1 size-9 fill-current" />
            </span>
            {duration && (
              <span className="absolute bottom-0 right-0 bg-foreground px-4 py-2.5 text-[15px] font-bold tabular-nums text-white">{duration}</span>
            )}
          </button>
        )}
      </div>
      {caption && (
        <figcaption className="flex gap-3 pt-4 text-[15px] font-medium leading-snug text-foreground">
          <span className="mt-[0.6em] h-0.5 w-6 shrink-0 bg-brand-green" />
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
