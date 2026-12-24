"use client";

import { useRef } from "react";
import { MEDIA } from "@/config/site";
import { WhatsAppButton } from "@/components/ui/Button";
import { getDict, type Lang } from "@/i18n";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import { useInViewVideo } from "@/hooks/useInViewVideo";

export default function FinalCta({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const root = useRef<HTMLElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  useInViewVideo(film);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        // Film window grows to full-bleed while the headline scales up into place.
        gsap.fromTo("[data-cta-film]", { clipPath: "inset(12% 10% 12% 10% round 32px)" }, {
          clipPath: "inset(0% 0% 0% 0% round 0px)",
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 15%", scrub: true },
        });
        gsap.fromTo("[data-cta-title]", { scale: 0.86, opacity: 0.4 }, { scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 20%", scrub: true } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} data-theme="dark" className="relative isolate overflow-hidden bg-ink" aria-labelledby="cta-title">
      <div data-cta-film className="absolute inset-0 -z-10">
        <video ref={film} className="size-full object-cover" src={MEDIA.finalFilm} poster={MEDIA.finalPoster} muted loop playsInline preload="none" aria-hidden />
        <div className="absolute inset-0 bg-ink/65" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,transparent,rgba(21,23,19,0.85))]" />
      </div>
      <div className="container-x flex min-h-[90svh] flex-col items-center justify-center gap-8 py-28 text-center">
        <p className="t-label text-lime" data-reveal>
          {t.finalCta.eyebrow}
        </p>
        <h2 id="cta-title" data-cta-title className="t-display max-w-[16ch]">
          {t.finalCta.title1}
          <span className="serif light-gradient block pt-2 pb-3">
            {t.finalCta.title2}
          </span>
        </h2>
        <p className="t-lead max-w-md text-ivory/80" data-reveal>
          {t.finalCta.lead}
        </p>
        <div className="flex flex-wrap justify-center gap-3" data-reveal>
          <WhatsAppButton lang={lang} message={t.msg.landing} size="lg" icon="arrow">
            {t.finalCta.cta}
          </WhatsAppButton>
          <WhatsAppButton lang={lang} message={t.msg.question} variant="whatsapp" size="lg">
            {t.finalCta.chat}
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
