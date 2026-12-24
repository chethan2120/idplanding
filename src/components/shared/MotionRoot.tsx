"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP, EASE, DUR, STAGGER, MQ } from "@/lib/gsap";

/**
 * Page-wide entrance patterns:
 *  [data-split]  heading line reveal (SplitText mask + yPercent). data-split="now" plays on load.
 *  [data-reveal] fade + rise, batched
 *  [data-blur]   blur-in, batched
 */
export default function MotionRoot() {
  // Mark sections that are off screen so their endless CSS loops can pause (see globals.css).
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.toggleAttribute("data-offscreen", !e.isIntersecting)),
      { rootMargin: "10% 0px" },
    );
    document.querySelectorAll("main > section, footer").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MQ.motion, () => {
      const splits: SplitText[] = [];
      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        const delay = Number(el.dataset.delay ?? 0);
        const immediate = el.dataset.split === "now";
        splits.push(
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            linesClass: "split-line",
            onSplit(self) {
              gsap.set(el, { visibility: "visible" });
              return gsap.from(self.lines, {
                yPercent: 115,
                duration: DUR.slow,
                ease: EASE.expo,
                stagger: 0.1,
                delay,
                scrollTrigger: immediate ? undefined : { trigger: el, start: "top 88%", once: true },
              });
            },
          }),
        );
      });

      ScrollTrigger.batch("[data-reveal]", {
        start: "top 90%",
        once: true,
        onEnter: (batch) =>
          gsap.fromTo(batch, { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: DUR.base, ease: EASE.out, stagger: STAGGER, overwrite: true }),
      });

      ScrollTrigger.batch("[data-blur]", {
        start: "top 92%",
        once: true,
        onEnter: (batch) =>
          gsap.fromTo(
            batch,
            { opacity: 0, filter: "blur(14px)", y: 24 },
            { opacity: 1, filter: "blur(0px)", y: 0, duration: 1.1, ease: EASE.out, stagger: 0.1, overwrite: true, clearProps: "filter" },
          ),
      });

      return () => splits.forEach((s) => s.revert());
    });
    return () => mm.revert();
  });

  return null;
}
