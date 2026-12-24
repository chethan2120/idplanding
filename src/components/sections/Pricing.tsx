"use client";

import { useRef } from "react";
import { Check } from "lucide-react";
import { BUNDLES, REEL, REEL_PLUS, type Pack } from "@/config/packages";
import { WhatsAppButton } from "@/components/ui/Button";
import { getDict, type Dict, type Lang } from "@/i18n";
import CountUp from "@/components/shared/CountUp";
import Eyebrow from "@/components/shared/Eyebrow";
import Atmosphere from "@/components/shared/Atmosphere";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import { cn } from "@/lib/cn";

type PackText = Dict["pricing"]["reel"];

function PackCard({ pack, txt, featured, lang }: { pack: Pack; txt: PackText; featured?: boolean; lang: Lang }) {
  const t = getDict(lang);
  const currency = <span className={cn("text-lg font-medium", featured ? "text-mute-d" : "text-mute-l")}>{t.pricing.currency(pack.price)}</span>;
  return (
    <article
      data-pack
      className={cn(
        "relative flex flex-col rounded-[28px] p-7 md:p-10",
        featured ? "spin-border bg-ink text-ivory shadow-[0_40px_80px_-30px_rgba(21,23,19,0.6)]" : "glass-light text-ink",
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <p className={cn("t-label", featured ? "text-mute-d" : "text-mute-l")}>
          {txt.code}
          {txt.showTag && ` · ${txt.tag}`}
        </p>
        {txt.badge && <span className="t-label shrink-0 whitespace-nowrap rounded-full bg-lime px-3 py-1.5 text-lime-ink">{txt.badge}</span>}
      </div>
      <h3 className="mt-6 text-2xl font-medium tracking-tight md:text-3xl">{txt.name}</h3>
      <p className="mt-6 flex items-baseline gap-2">
        {!t.pricing.currencyAfter && currency}
        <CountUp value={pack.price} className="text-6xl font-semibold tracking-[-0.04em] tabular-nums md:text-7xl" />
        {t.pricing.currencyAfter && currency}
        {pack.regularPrice && (
          // Launch offer: the regular price sits struck through beside the offer price.
          <s className={cn("ms-1 self-start text-2xl font-medium tracking-tight tabular-nums decoration-2 md:text-3xl", featured ? "text-mute-d" : "text-mute-l")}>
            <span className="sr-only">{t.pricing.regularPrice}: </span>
            {pack.regularPrice.toLocaleString("en-US")}
          </s>
        )}
      </p>
      <p className={cn("t-label mt-2", featured ? "text-mute-d" : "text-mute-l")}>{t.pricing.perProject}</p>
      <p className={cn("mt-6 max-w-sm leading-relaxed", featured ? "text-ivory/80" : "text-mute-l")}>{txt.summary}</p>
      <ul className={cn("mt-8 flex flex-col gap-3 border-t pt-8", featured ? "border-ivory/12" : "border-ink/10")}>
        {[...txt.features, txt.delivery, txt.revisions].map((f) => (
          <li key={f} className="flex items-start gap-3">
            <span className={cn("mt-0.5 grid size-5 shrink-0 place-items-center rounded-full", featured ? "bg-lime text-lime-ink" : "bg-ink text-lime")}>
              <Check className="size-3" aria-hidden />
            </span>
            <span className="leading-snug">{f}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-10">
        <WhatsAppButton lang={lang} message={txt.waMessage} variant={featured ? "lime" : "dark"} size="lg" icon="arrow" className="h-auto min-h-14 w-full py-3 text-center whitespace-normal">
          {t.pricing.packCta(txt.cta, pack.price)}
        </WhatsAppButton>
      </div>
    </article>
  );
}

export default function Pricing({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`(min-width: 768px) and ${MQ.motion}`, () => {
        // Cards rise in from a slight tilt, like prints being laid on a table.
        gsap.fromTo(
          "[data-pack]",
          { y: 80, rotate: (i) => (i ? 3 : -3), opacity: 0 },
          { y: 0, rotate: 0, opacity: 1, duration: 1.1, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: "[data-packs]", start: "top 80%", once: true } },
        );
        gsap.fromTo(
          "[data-bundle]",
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.1, scrollTrigger: { trigger: "[data-bundles]", start: "top 85%", once: true } },
        );
        gsap.fromTo(
          "[data-save-bar]",
          { scaleX: 0 },
          { scaleX: 1, duration: 1.4, ease: "expo.out", stagger: 0.15, scrollTrigger: { trigger: "[data-bundles]", start: "top 80%", once: true } },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="pricing" data-theme="light" className="atmo on-light section-y overflow-hidden" aria-labelledby="pricing-title">
      <Atmosphere rays={false} />
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-6">
            <Eyebrow className="text-mute-l">{t.pricing.eyebrow}</Eyebrow>
            <h2 id="pricing-title" className="t-h2">
              <span data-split className="block">{t.pricing.title1}</span>
              <span data-blur className="serif ink-gradient block pt-1 pb-2">
                {t.pricing.title2}
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-mute-l" data-reveal>
            {t.pricing.lead}
          </p>
        </div>

        <div data-packs className="mt-14 grid gap-5 md:grid-cols-2 md:gap-6">
          <PackCard pack={REEL} txt={t.pricing.reel} lang={lang} />
          <PackCard pack={REEL_PLUS} txt={t.pricing.reelPlus} lang={lang} featured />
        </div>

        <div data-bundles className="mt-16">
          <p className="t-label mb-5 text-mute-l">{t.pricing.bundlesLabel}</p>
          <div className="grid gap-5 md:grid-cols-2 md:gap-6">
            {BUNDLES.map((b, i) => (
              <article key={b.id} data-bundle className="glass-light flex flex-col gap-6 rounded-[24px] p-6 md:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-medium tracking-tight md:text-2xl">{t.pricing.bundles[i].name}</h3>
                    <p className="t-label mt-2 text-mute-l">{t.pricing.bundleValidity}</p>
                  </div>
                  <div className="text-end">
                    <p className="text-3xl font-semibold tracking-tight tabular-nums md:text-4xl">{t.pricing.money(b.price)}</p>
                    <p className="text-sm text-mute-l">{t.pricing.bundleEach(b.each)}</p>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between gap-3 text-sm">
                    <span className="text-mute-l">{t.pricing.bundleVs(b.count, b.count * REEL.price)}</span>
                    <span className="font-medium whitespace-nowrap">{t.pricing.bundleSave(b.save)}</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-ink/8">
                    <div
                      data-save-bar
                      className="h-full origin-left rounded-full bg-ink rtl:origin-right"
                      style={{ width: `${Math.round((b.price / (b.count * REEL.price)) * 100)}%` }}
                    />
                  </div>
                </div>
                <WhatsAppButton lang={lang} message={t.pricing.bundles[i].waMessage} variant="ghost-dark" icon="arrow" className="self-start">
                  {t.pricing.bundles[i].cta}
                </WhatsAppButton>
              </article>
            ))}
          </div>
          <p className="mt-5 text-sm text-mute-l">{t.pricing.bundlesNote}</p>
        </div>

        <div className="mt-12 flex flex-col gap-5 rounded-[24px] border border-ink/10 bg-white/50 p-6 sm:flex-row sm:items-center sm:justify-between md:p-8" data-reveal>
          <div>
            <p className="text-lg font-medium">{t.pricing.questions}</p>
            <p className="mt-1 text-sm text-mute-l">{t.pricing.priceNote}</p>
          </div>
          <WhatsAppButton lang={lang} message={t.msg.question} variant="whatsapp">
            {t.pricing.chat}
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
