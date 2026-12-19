import Marquee from "@/components/shared/Marquee";
import { getDict, type Lang } from "@/i18n";

export default function Proof({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  return (
    <section data-theme="dark" aria-label={t.a11y.proof} className="border-y border-ivory/10 bg-ink py-6 md:py-8">
      <Marquee items={t.proof} speed={45} className="text-xl font-medium tracking-tight text-ivory md:text-3xl" />
    </section>
  );
}
