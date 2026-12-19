import { MAIN_SITE_URL, PHONE } from "@/config/site";
import { waLink } from "@/lib/whatsapp";
import { getDict, type Lang } from "@/i18n";
import Logo from "./Logo";

export default function Footer({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  return (
    <footer className="border-t border-ivory/10 bg-ink pt-16 pb-10 text-ivory" data-theme="dark">
      <div className="container-x grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex max-w-sm flex-col gap-5">
          <Logo lang={lang} />
          <p className="text-sm leading-relaxed text-mute-d">
            {t.footer.about}
          </p>
        </div>
        <nav aria-label={t.footer.onPage}>
          <p className="t-label mb-4 text-mute-d">{t.footer.onPage}</p>
          <ul className="flex flex-col gap-2.5 text-sm">
            {t.nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="opacity-80 transition-opacity hover:opacity-100">
                  {n.label}
                </a>
              </li>
            ))}
            <li>
              <a href={MAIN_SITE_URL} className="opacity-80 transition-opacity hover:opacity-100">
                {t.footer.visit}
              </a>
            </li>
          </ul>
        </nav>
        <div>
          <p className="t-label mb-4 text-mute-d">{t.footer.contact}</p>
          <ul className="flex flex-col gap-2.5 text-sm">
            <li>
              <a href={waLink(t.msg.question)} target="_blank" rel="noopener noreferrer" className="opacity-80 hover:opacity-100">
                {t.footer.whatsapp}
              </a>
            </li>
            <li>
              <a href={`mailto:${t.footer.email}`} className="opacity-80 hover:opacity-100">
                {t.footer.email}
              </a>
            </li>
            <li>
              <a href={`tel:${PHONE}`} dir="ltr" className="opacity-80 hover:opacity-100">
                {t.footer.phone}
              </a>
            </li>
            <li className="text-mute-d">
              {t.footer.address}
            </li>
          </ul>
        </div>
      </div>
      <div className="container-x mt-14 flex flex-col gap-3 border-t border-ivory/10 pt-6 text-xs text-mute-d sm:flex-row sm:justify-between">
        <p>{t.footer.copyright}</p>
        <p>
          {t.footer.credit}{" "}
          <a href="https://webnxt.co" target="_blank" rel="noopener noreferrer" className="text-ivory underline-offset-4 hover:underline">
            WebNxt
          </a>
        </p>
      </div>
    </footer>
  );
}
