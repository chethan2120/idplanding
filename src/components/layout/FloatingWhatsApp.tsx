import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { waLink } from "@/lib/whatsapp";
import { getDict, type Lang } from "@/i18n";

/** Bottom-right WhatsApp button. Always visible, from first load to the footer. */
export default function FloatingWhatsApp({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  return (
    <a
      href={waLink(t.msg.question)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.a11y.floating}
      className="wa-pulse fixed end-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 grid size-16 place-items-center rounded-full bg-wa text-white shadow-[0_12px_32px_-6px_rgba(37,211,102,0.65),inset_0_-4px_10px_-4px_rgba(0,80,30,0.45)] transition-transform duration-500 ease-[var(--ease-out)] hover:scale-110 md:end-6 md:bottom-6 md:size-[72px]"
    >
      <WhatsAppIcon className="size-8 drop-shadow-[0_1px_1px_rgba(0,0,0,0.2)] md:size-9" />
    </a>
  );
}
