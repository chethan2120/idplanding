"use client";

import { useRef } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

/** Counts a verified number up once when it scrolls into view. Renders the final value for SSR / reduced motion. */
export default function CountUp({ value, prefix = "", className }: { value: number; prefix?: string; className?: string }) {
  const el = useRef<HTMLSpanElement>(null);
  const format = (n: number) => `${prefix}${Math.round(n).toLocaleString("en-US")}`;

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MQ.motion, () => {
      const obj = { n: value * 0.6 };
      gsap.to(obj, {
        n: value,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: { trigger: el.current, start: "top 90%", once: true },
        onStart: () => {},
        onUpdate: () => {
          if (el.current) el.current.textContent = format(obj.n);
        },
      });
      return () => {
        if (el.current) el.current.textContent = format(value);
      };
    });
  });

  return (
    <span ref={el} className={className}>
      {format(value)}
    </span>
  );
}
