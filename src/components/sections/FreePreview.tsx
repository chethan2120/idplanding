import { Check } from "lucide-react";
import { getDict, type Lang } from "@/i18n";
import Eyebrow from "@/components/shared/Eyebrow";
import Atmosphere from "@/components/shared/Atmosphere";
import PreviewForm from "@/components/shared/PreviewForm";
import { WhatsAppButton } from "@/components/ui/Button";

export default function FreePreview({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  return (
    <section id="preview" data-theme="light" className="atmo on-light section-y overflow-hidden" aria-labelledby="pv-title">
      <Atmosphere />
      <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
        <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
          <Eyebrow className="text-mute-l">{t.preview.eyebrow}</Eyebrow>
          <h2 id="pv-title" className="t-h2">
            <span data-split className="block">{t.preview.title1}</span>
            <span data-blur className="serif ink-gradient block pt-1 pb-2">
              {t.preview.title2}
            </span>
          </h2>
          <p className="t-lead max-w-md text-mute-l" data-reveal>
            {t.preview.lead}
          </p>
          <ul className="flex flex-col gap-3">
            {t.preview.bullets.map((b) => (
              <li key={b} className="flex items-center gap-3" data-reveal>
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-ink text-lime">
                  <Check className="size-3.5" aria-hidden />
                </span>
                {b}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-4 pt-2" data-reveal>
            <WhatsAppButton lang={lang} message={t.msg.question} variant="ghost-dark">
              {t.preview.chat}
            </WhatsAppButton>
            <span className="text-sm text-mute-l">{t.preview.reply}</span>
          </div>
        </div>
        <div className="glass-light rounded-[28px] p-6 sm:p-8 md:p-10" data-blur>
          <p className="t-label mb-6 text-mute-l">{t.preview.formTitle}</p>
          <PreviewForm lang={lang} />
        </div>
      </div>
    </section>
  );
}
