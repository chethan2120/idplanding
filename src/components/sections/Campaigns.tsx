import { Check } from "lucide-react";
import { LAUNCH, SIGNATURE, VISUALS_10, VISUALS_6, type Pack } from "@/config/packages";
import { WhatsAppButton } from "@/components/ui/Button";
import { getDict, type Dict, type Lang } from "@/i18n";
import Eyebrow from "@/components/shared/Eyebrow";
import { cn } from "@/lib/cn";

type PackText = Dict["campaigns"]["launch"];

function Card({ pack, txt, image, wide, lang }: { pack: Pack; txt: PackText; image: string; wide?: boolean; lang: Lang }) {
  const t = getDict(lang);
  return (
    <article data-reveal className={cn("group relative isolate flex min-h-[26rem] flex-col overflow-hidden rounded-[24px] border border-ivory/10 bg-ink-2 p-6 md:p-8", wide && "lg:col-span-2")}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt="" loading="lazy" className="absolute inset-0 -z-10 size-full object-cover opacity-30 transition-[opacity,transform] duration-1000 ease-[var(--ease-out)] group-hover:scale-105 group-hover:opacity-45" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/85 to-ink/40" />
      <div className="flex items-start justify-between gap-4">
        <p className="t-label text-mute-d">
          {txt.code}
          {txt.tag && ` · ${txt.tag}`}
        </p>
        {txt.badge && <span className="t-label rounded-full bg-lime px-3 py-1.5 text-end text-lime-ink">{txt.badge}</span>}
      </div>
      <h3 className="mt-auto pt-16 text-2xl font-medium tracking-tight md:text-3xl">{txt.name}</h3>
      {t.pricing.currencyAfter ? (
        // Arabic: the long currency ("درهماً إماراتياً") sits smaller after the number, as on the price cards, so it fits the card.
        <p className="mt-2 flex flex-wrap items-baseline gap-x-2 text-3xl font-semibold tracking-tight tabular-nums">
          {pack.price.toLocaleString("en-US")}
          <span className="text-base font-medium text-ivory/75">{t.pricing.currency(pack.price)}</span>
        </p>
      ) : (
        <p className="mt-2 text-3xl font-semibold tracking-tight tabular-nums">{t.campaigns.price(pack.price)}</p>
      )}
      <p className="mt-4 max-w-md text-ivory/75">{txt.summary}</p>
      <ul className={cn("mt-6 grid gap-2.5 text-sm", wide && "sm:grid-cols-2")}>
        {[...txt.features, txt.delivery, txt.revisions].map((f) => (
          <li key={f} className="flex items-start gap-2.5">
            <Check className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden />
            {f}
          </li>
        ))}
      </ul>
      <WhatsAppButton lang={lang} message={txt.waMessage} variant="light" icon="arrow" className="mt-8 self-start">
        {txt.cta}
      </WhatsAppButton>
    </article>
  );
}

export default function Campaigns({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  return (
    <section id="campaigns" data-theme="dark" className="section-y relative overflow-hidden bg-ink" aria-labelledby="camp-title">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-6">
            <Eyebrow className="text-lime">{t.campaigns.eyebrow}</Eyebrow>
            <h2 id="camp-title" className="t-h2">
              <span data-split className="block">{t.campaigns.title1}</span>
              <span data-blur className="serif light-gradient block pt-1 pb-2">
                {t.campaigns.title2}
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-mute-d" data-reveal>
            {t.campaigns.lead}
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <Card pack={VISUALS_6} txt={t.campaigns.visuals6} lang={lang} image="/media/projects/kathban.jpg" />
          <Card pack={VISUALS_10} txt={t.campaigns.visuals10} lang={lang} image="/media/projects/dawn-properties.jpg" />
          <Card pack={LAUNCH} txt={t.campaigns.launch} lang={lang} image="/media/projects/diriyah-gate-1.jpg" wide />
          <Card pack={SIGNATURE} txt={t.campaigns.signature} lang={lang} image="/media/projects/azura-marasi.jpg" wide />
          <article data-reveal className="flex flex-col justify-between gap-6 rounded-[24px] border border-dashed border-ivory/20 p-6 md:p-8 lg:col-span-2">
            <div>
              <p className="t-label text-mute-d">{t.campaigns.customLabel}</p>
              <p className="mt-4 text-2xl font-medium tracking-tight md:text-3xl">{t.campaigns.customTitle}</p>
              <p className="mt-3 max-w-md text-mute-d">
                {t.campaigns.customText}
              </p>
            </div>
            <WhatsAppButton lang={lang} message={t.msg.custom} variant="ghost" icon="arrow" className="self-start">
              {t.campaigns.customCta}
            </WhatsAppButton>
          </article>
        </div>

        <div className="mt-6 flex flex-col gap-5 rounded-[24px] bg-lime p-6 text-lime-ink sm:flex-row sm:items-center sm:justify-between md:p-8" data-reveal>
          <p className="text-xl font-medium tracking-tight md:text-2xl">
            {t.campaigns.offPlanTitle} <span className="serif text-[1.15em]">{t.campaigns.offPlanText}</span>
          </p>
          <WhatsAppButton lang={lang} message={t.msg.offPlan} variant="dark" icon="arrow" className="shrink-0">
            {t.campaigns.offPlanCta}
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
