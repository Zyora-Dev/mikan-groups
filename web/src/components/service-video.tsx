"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/** Silent looping clip. Plays only while on screen, can be paused, and waits
 *  for a click when the visitor prefers reduced motion. */
export function ServiceVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    stopped.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !stopped.current) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <>
      <video ref={ref} src={src} poster={poster} aria-label={label} muted loop playsInline preload="none"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        className="absolute inset-0 size-full object-cover" />
      <button type="button" onClick={toggle} aria-label={playing ? "Pause animation" : "Play animation"}
        className="absolute bottom-0 right-0 flex size-12 items-center justify-center bg-foreground text-white transition-colors hover:bg-brand-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white">
        {playing ? <Pause className="size-5" /> : <Play className="size-5" />}
      </button>
    </>
  );
}
