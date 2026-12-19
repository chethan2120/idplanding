"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, MQ } from "@/lib/gsap";
import { cn } from "@/lib/cn";

/** Endless horizontal ticker. Pauses on hover, offscreen and for reduced motion. */
export default function Marquee({
  items,
  className,
  speed = 40,
  separator = "✳",
}: {
  items: string[];
  className?: string;
  speed?: number;
  separator?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const tween = gsap.to(track.current, { xPercent: -50, ease: "none", duration: speed, repeat: -1 });
        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => (self.isActive ? tween.play() : tween.pause()),
        });
        const el = root.current!;
        const pause = () => tween.pause();
        const play = () => st.isActive && tween.play();
        el.addEventListener("mouseenter", pause);
        el.addEventListener("mouseleave", play);
        return () => {
          el.removeEventListener("mouseenter", pause);
          el.removeEventListener("mouseleave", play);
        };
      });
    },
    { scope: root },
  );

  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t, i) => (
        <span key={i} dir="auto" className="flex items-center whitespace-nowrap">
          <span className="px-6 md:px-10">{t}</span>
          <span className="text-lime" aria-hidden>
            {separator}
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div ref={root} dir="ltr" className={cn("overflow-hidden", className)}>
      <div ref={track} dir="ltr" className="flex w-max will-change-transform">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
