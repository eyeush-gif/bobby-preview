"use client";
import { useEffect, useRef } from "react";
import { canAutoplay } from "./useInViewVideo";

/** Muted looping hero film; stays on its poster under reduced motion / data saver. */
export default function HeroVideo({ src, poster, className }: { src: string; poster: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || !canAutoplay()) return;
    v.src = src;
    v.muted = true;
    v.play().catch(() => {});
  }, [src]);
  return <video ref={ref} className={className} poster={poster} muted loop playsInline preload="none" aria-hidden="true" />;
}
