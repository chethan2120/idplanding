"use client";

import { useEffect, type RefObject } from "react";

/**
 * Plays a muted, looping background video only while it is on (or near) the screen, and pauses it when it leaves.
 * Replaces `autoPlay`, which makes browsers download the whole file at page load even with preload="none".
 * The poster shows until the film starts, so nothing changes visually.
 */
export function useInViewVideo(ref: RefObject<HTMLVideoElement | null>, rootMargin = "25% 0px") {
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { rootMargin },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [ref, rootMargin]);
}
