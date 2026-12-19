import { Check } from "lucide-react";
import { buttonClass } from "./Button";
import WhatsAppIcon from "./WhatsAppIcon";
import { getDict, type Lang } from "@/i18n";

/** Honest success state: the message is waiting in WhatsApp and still has to be sent there. */
export default function FormSuccess({ lang, href, onReset }: { lang: Lang; href: string; onReset: () => void }) {
  const s = getDict(lang).form.success;
  return (
    <div className="flex flex-col items-start gap-5 py-6" role="status">
      <span className="grid size-12 place-items-center rounded-full bg-lime text-lime-ink">
        <Check className="size-6" aria-hidden />
      </span>
      <p className="t-h3">{s.title}</p>
      <p className="max-w-md opacity-75">{s.text}</p>
      <div className="flex flex-wrap gap-3">
        <a href={href} target="_blank" rel="noopener noreferrer" className={buttonClass("whatsapp")}>
          <WhatsAppIcon className="size-[1.15em]" />
          {s.again}
        </a>
        <button type="button" onClick={onReset} className="h-12 px-2 text-sm underline underline-offset-4 opacity-75 hover:opacity-100">
          {s.reset}
        </button>
      </div>
    </div>
  );
}
