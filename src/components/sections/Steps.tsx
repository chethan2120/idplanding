"use client";

import { useRef } from "react";
import { Images, Palette, Clapperboard } from "lucide-react";
import { WhatsAppButton } from "@/components/ui/Button";
import { getDict, type Lang } from "@/i18n";
import Eyebrow from "@/components/shared/Eyebrow";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

const ICONS = [Images, Palette, Clapperboard];

export default function Steps({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        // A lime line draws across the steps; each step lights up as the line reaches it.
        const tl = gsap.timeline({ scrollTrigger: { trigger: "[data-steps]", start: "top 75%", end: "bottom 55%", scrub: 0.5 } });
        tl.fromTo("[data-steps-line='x']", { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 1 }, 0);
        tl.fromTo("[data-steps-line='y']", { scaleY: 0 }, { scaleY: 1, ease: "none", duration: 1 }, 0);
        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el, i) => {
          tl.fromTo(el.querySelector("[data-step-dot]"), { backgroundColor: "#2b2f27", color: "#a3a69b" }, { backgroundColor: "#b8d82e", color: "#1a1f05", duration: 0.12 }, i * 0.4);
          tl.fromTo(el.querySelector("[data-step-n]"), { opacity: 0.25 }, { opacity: 1, duration: 0.2 }, i * 0.4);
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="how" data-theme="dark" className="section-y relative overflow-hidden bg-ink" aria-labelledby="how-title">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="flex flex-col gap-6">
            <Eyebrow className="text-lime">{t.steps.eyebrow}</Eyebrow>
            <h2 id="how-title" className="t-h2">
              <span data-split className="block">{t.steps.title1}</span>
              <span data-blur className="serif light-gradient block pt-1 pb-2">
                {t.steps.title2}
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-mute-d" data-reveal>
            {t.steps.lead}
          </p>
        </div>

        <ol data-steps className="relative mt-16 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-8">
          {/* progress line: horizontal on desktop, vertical on mobile */}
          <span className="absolute top-5 right-0 left-0 hidden h-px bg-ivory/12 md:block" aria-hidden />
          <span data-steps-line="x" className="absolute top-5 right-0 left-0 hidden h-px origin-left bg-lime md:block rtl:origin-right" aria-hidden />
          <span className="absolute top-0 bottom-0 start-5 w-px bg-ivory/12 md:hidden" aria-hidden />
          <span data-steps-line="y" className="absolute top-0 bottom-0 start-5 w-px origin-top bg-lime md:hidden" aria-hidden />

          {t.steps.items.map((s, i) => {
            const Icon = ICONS[i];
            return (
              <li key={s.n} data-step className="relative flex gap-6 pl-0 md:flex-col md:gap-8">
                <span data-step-dot className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full bg-lime text-lime-ink ring-8 ring-ink">
                  <Icon className="size-[18px]" aria-hidden />
                </span>
                <div className="flex flex-col gap-3">
                  <span data-step-n className="font-mono text-sm text-lime">
                    {s.n}
                  </span>
                  <h3 className="t-h3">{s.title}</h3>
                  <p className="max-w-xs leading-relaxed text-mute-d">{s.text}</p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-16 flex flex-col items-start gap-5 rounded-3xl border border-ivory/10 bg-ink-2 p-6 sm:flex-row sm:items-center sm:justify-between md:mt-20 md:p-8" data-reveal>
          <p className="text-lg">
            {t.steps.revisionLead}
            <span className="text-lime">{t.steps.revisionHighlight}</span>
            {t.steps.revisionTail}
          </p>
          <WhatsAppButton lang={lang} message={t.msg.general} icon="arrow">
            {t.steps.cta}
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
