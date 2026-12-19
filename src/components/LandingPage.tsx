import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import SmoothScroll from "@/components/shared/SmoothScroll";
import MotionRoot from "@/components/shared/MotionRoot";
import JsonLd from "@/components/shared/JsonLd";
import Hero from "@/components/sections/Hero";
import Proof from "@/components/sections/Proof";
import Example from "@/components/sections/Example";
import Steps from "@/components/sections/Steps";
import FreePreview from "@/components/sections/FreePreview";
import Styles from "@/components/sections/Styles";
import Pricing from "@/components/sections/Pricing";
import Campaigns from "@/components/sections/Campaigns";
import RecentWork from "@/components/sections/RecentWork";
import Studio from "@/components/sections/Studio";
import Faq from "@/components/sections/Faq";
import FinalCta from "@/components/sections/FinalCta";
import { landingSchema } from "@/lib/schema";
import { getDict, type Lang } from "@/i18n";
import { cn } from "@/lib/cn";

// Section order follows the Vidimize reference structure:
// hero → example → 3 steps → free preview → styles → pricing + bundles → beyond the reel → studio note → FAQ → CTA.
// One page body for both languages. `display: contents` keeps the wrapper out of the layout; it only carries lang/dir.
export default function LandingPage({ lang, className }: { lang: Lang; className?: string }) {
  const t = getDict(lang);
  return (
    <div lang={t.lang} dir={t.dir} className={cn("contents", className)}>
      <a href="#" className="sr-only z-[100] rounded-full bg-lime px-5 py-3 font-medium text-lime-ink focus:not-sr-only focus:fixed focus:top-3 focus:start-3">
        {t.a11y.skip}
      </a>
      <SmoothScroll />
      <MotionRoot />
      <Header lang={lang} />
      <main id="main">
        <Hero lang={lang} />
        <Proof lang={lang} />
        <Example lang={lang} />
        <Steps lang={lang} />
        <FreePreview lang={lang} />
        <Styles lang={lang} />
        <Pricing lang={lang} />
        <Campaigns lang={lang} />
        <RecentWork lang={lang} />
        <Studio lang={lang} />
        <Faq lang={lang} />
        <FinalCta lang={lang} />
      </main>
      <Footer lang={lang} />
      <FloatingWhatsApp lang={lang} />
      <JsonLd data={landingSchema(lang)} />
    </div>
  );
}
