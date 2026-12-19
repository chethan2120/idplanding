"use client";

import { useRef } from "react";
import { MEDIA } from "@/config/site";
import Eyebrow from "@/components/shared/Eyebrow";
import Atmosphere from "@/components/shared/Atmosphere";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import { getDict, type Lang } from "@/i18n";

/** Note from the studio (Vidimize has a founder note; we sign as the studio until the client names a director). */
export default function Studio({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          "[data-studio-img]",
          { clipPath: "inset(100% 0% 0% 0% round 28px)" },
          { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.5, ease: "expo.out", scrollTrigger: { trigger: "[data-studio-img]", start: "top 80%", once: true } },
        );
        gsap.fromTo("[data-studio-img] img", { yPercent: -8, scale: 1.15 }, { yPercent: 8, scale: 1.05, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
        gsap.fromTo("[data-award]", { y: 60, rotate: 6 }, { y: -30, rotate: -2, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="studio" data-theme="light" className="atmo on-light section-y overflow-hidden" aria-labelledby="studio-title">
      <Atmosphere />
      <div className="container-x grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-20">
        <div className="relative order-2 lg:order-1">
          <div data-studio-img className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-ink/10 sm:aspect-square">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={MEDIA.studioPhoto} alt={t.studio.photoAlt} loading="lazy" className="size-full object-cover" />
          </div>
          <figure data-award className="glass-light absolute -end-2 -bottom-10 flex w-56 items-center gap-3 rounded-2xl p-3 sm:-end-6 sm:w-72 md:p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={MEDIA.award} alt="" loading="lazy" className="size-16 shrink-0 rounded-xl object-cover md:size-20" />
            <figcaption className="text-xs leading-snug md:text-sm">
              <span className="block font-semibold">{t.studio.awardTitle}</span>
              <span className="text-mute-l">
                {t.studio.awardBy}
              </span>
            </figcaption>
          </figure>
        </div>

        <div className="order-1 flex flex-col gap-6 lg:order-2">
          <Eyebrow className="text-mute-l">{t.studio.eyebrow}</Eyebrow>
          <h2 id="studio-title" className="t-h2">
            <span data-split className="block">{t.studio.title1}</span>
            <span data-blur className="serif ink-gradient block pt-1 pb-2">
              {t.studio.title2}
            </span>
          </h2>
          <div className="flex max-w-lg flex-col gap-4 text-lg leading-relaxed text-mute-l" data-reveal>
            <p>
              {t.studio.p1}
            </p>
            <p>
              {t.studio.p2Lead}<span className="text-ink">{t.studio.p2Highlight}</span>
            </p>
          </div>
          <p className="serif text-2xl text-ink" data-reveal>
            {t.studio.signature}
          </p>
          <div className="mt-4 border-t border-ink/10 pt-6" data-reveal>
            <p className="t-label mb-3 text-mute-l">{t.studio.officesLabel}</p>
            <ul className="flex flex-wrap gap-2">
              {t.studio.offices.map((o, i) => (
                <li key={o} className="rounded-full border border-ink/15 bg-white/50 px-4 py-2 text-sm">
                  {o}
                  {i === 0 && <span className="text-mute-l">{t.studio.hq}</span>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
