"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { getLenis, setLenis, scrollToId } from "@/lib/lenis";

/** Lenis smooth scroll synced to GSAP. Page starts at top; a #hash on load jumps to its section; in-page # links glide. */
export default function SmoothScroll() {
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    let stopLenis: (() => void) | undefined;
    if (!prefersReducedMotion()) {
      const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
      setLenis(lenis);
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      stopLenis = () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        setLenis(null);
      };
    }

    // In-page anchor links (header, footer, buttons)
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!.slice(1);
      if (!id) {
        e.preventDefault();
        const l = getLenis();
        if (l) l.scrollTo(0);
        else window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if (scrollToId(id)) {
        e.preventDefault();
        history.replaceState(null, "", `#${id}`);
      }
    };
    document.addEventListener("click", onClick);

    // Hash on first load: wait for pins/fonts, then jump.
    const hash = decodeURIComponent(window.location.hash.slice(1));
    const timers: number[] = [];
    if (hash) {
      const jump = () => {
        getLenis()?.resize();
        ScrollTrigger.refresh();
        scrollToId(hash, true);
      };
      timers.push(window.setTimeout(jump, 120), window.setTimeout(jump, 500));
    }
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      document.removeEventListener("click", onClick);
      timers.forEach(clearTimeout);
      stopLenis?.();
    };
  }, []);

  return null;
}
