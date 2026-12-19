import { MEDIA } from "@/config/site";
import { cn } from "@/lib/cn";
import { getDict, type Lang } from "@/i18n";

/** IDP Ai mark (from the client's current site) + wordmark. Swap for the official SVG when it arrives. The wordmark stays English in both languages. */
export default function Logo({ lang, className }: { lang: Lang; className?: string }) {
  return (
    <a href="#" aria-label={getDict(lang).a11y.logo} className={cn("inline-flex items-center gap-2.5 leading-none", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={MEDIA.logoMark} alt="" width={32} height={32} className="size-8 rounded-[7px]" />
      <span className="flex flex-col" lang="en">
        <span className="text-[0.95rem] font-semibold tracking-tight whitespace-nowrap">AI Creative Studio</span>
        <span className="text-[0.62rem] uppercase tracking-[0.1em] whitespace-nowrap opacity-60 sm:tracking-[0.18em]">by IDP</span>
      </span>
    </a>
  );
}
