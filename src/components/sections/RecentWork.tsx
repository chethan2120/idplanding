"use client";

import { useRef } from "react";
import { RECENT } from "@/config/content";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import { getDict, type Lang } from "@/i18n";
import Eyebrow from "@/components/shared/Eyebrow";

/** Two rows of real project stills drifting in opposite directions; scroll speed nudges them. */
export default function RecentWork({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const root = useRef<HTMLElement>(null);
  const films = RECENT.map((r, i) => ({ image: r.image, ...t.recent.items[i] }));
  const half = Math.ceil(films.length / 2);
  const rows = [films.slice(0, half), films.slice(half)];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.utils.toArray<HTMLElement>("[data-row]").forEach((row, i) => {
          const dir = i ? 1 : -1;
          gsap.fromTo(row, { xPercent: i ? -50 : 0 }, { xPercent: i ? 0 : -50, ease: "none", duration: 60, repeat: -1 });
          gsap.fromTo(row.parentElement, { x: -60 * dir }, { x: 60 * dir, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} data-theme="dark" className="relative overflow-hidden bg-ink pb-[var(--section-y)]" aria-labelledby="recent-title">
      <div className="container-x mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="flex flex-col gap-4">
          <Eyebrow className="text-lime">{t.recent.eyebrow}</Eyebrow>
          <h2 id="recent-title" className="t-h3 max-w-xl rtl:max-w-2xl" data-reveal>
            {t.recent.title}
          </h2>
        </div>
      </div>
      <div className="flex flex-col gap-4">
        {rows.map((items, r) => (
          <div key={r} dir="ltr">
            <ul data-row className="flex w-max gap-4">
              {[...items, ...items].map((p, i) => (
                <li key={i} dir={t.dir} aria-hidden={i >= items.length || undefined} className="relative h-44 w-72 shrink-0 overflow-hidden rounded-2xl md:h-56 md:w-96">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={i >= items.length ? "" : `${p.title}, ${p.place}`} loading="lazy" className="size-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
                  <div className="absolute inset-x-4 bottom-3 flex items-end justify-between gap-2">
                    <span className="text-sm font-medium">{p.title}</span>
                    <span className="t-label text-ivory/70">{p.place}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
