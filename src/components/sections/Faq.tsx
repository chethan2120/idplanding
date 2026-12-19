import { getDict, type Lang } from "@/i18n";
import Accordion from "@/components/ui/Accordion";
import { WhatsAppButton } from "@/components/ui/Button";
import Eyebrow from "@/components/shared/Eyebrow";

export default function Faq({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  return (
    <section id="faq" data-theme="dark" className="section-y bg-ink" aria-labelledby="faq-title">
      <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
          <Eyebrow className="text-lime">{t.faq.eyebrow}</Eyebrow>
          <h2 id="faq-title" className="t-h2">
            <span data-split className="block">{t.faq.title1}</span>
            <span data-blur className="serif light-gradient block pt-1 pb-2">
              {t.faq.title2}
            </span>
          </h2>
          <div className="mt-4 flex flex-col gap-4 rounded-[24px] border border-ivory/10 bg-ink-2 p-6" data-reveal>
            <p className="text-mute-d">{t.faq.ask}</p>
            <WhatsAppButton lang={lang} message={t.msg.question} variant="whatsapp" className="self-start">
              {t.faq.askCta}
            </WhatsAppButton>
          </div>
        </div>
        <div data-reveal>
          <Accordion items={t.faq.items} tone="dark" />
        </div>
      </div>
    </section>
  );
}
