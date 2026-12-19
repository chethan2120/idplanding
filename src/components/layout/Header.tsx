"use client";

import { useEffect, useRef, useState } from "react";
import { WhatsAppButton } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { getDict, type Lang } from "@/i18n";
import Logo from "./Logo";

/** Glass header: logo, section links, language switch, one WhatsApp CTA. Hides on scroll down, returns on scroll up. Flips to ink text over light sections. */
export default function Header({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const root = useRef<HTMLElement>(null);
  const [hidden, setHidden] = useState(false);
  const [light, setLight] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 240 && y > last + 2 ? true : y < last - 2 ? false : (h) => h);
      last = y;
      // Theme: what section sits under the header?
      const under = document.elementsFromPoint(window.innerWidth / 2, 40).find((n) => !root.current?.contains(n));
      const el = under?.closest<HTMLElement>("[data-theme]");
      setLight(el?.dataset.theme === "light");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      ref={root}
      className={cn(
        "header-in fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-transform duration-500 ease-[var(--ease-out)] md:px-5 md:pt-4",
        hidden && "-translate-y-[120%]",
      )}
    >
      <div
        className={cn(
          "mx-auto flex h-14 max-w-[86rem] items-center justify-between gap-4 rounded-full ps-4 pe-2 transition-colors duration-500 md:h-[60px] md:ps-5",
          light ? "glass-light text-ink" : "glass text-ivory",
        )}
      >
        <Logo lang={lang} />
        <nav aria-label={t.a11y.sections} className="hidden lg:block">
          <ul className="flex items-center gap-1 text-sm">
            {t.nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="rounded-full px-4 py-2 whitespace-nowrap opacity-80 transition-[opacity,background-color] hover:bg-current/10 hover:opacity-100 rtl:max-xl:px-2.5"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Language switch: same pill style as the section links. Goes to the other language's page. */}
          <a
            href={t.langSwitch.href}
            hrefLang={t.langSwitch.hrefLang}
            lang={t.langSwitch.hrefLang}
            aria-label={t.langSwitch.aria}
            className="lang-switch rounded-full px-2.5 py-2 text-sm whitespace-nowrap opacity-80 transition-[opacity,background-color] hover:bg-current/10 hover:opacity-100 sm:px-4"
          >
            <span className="sm:hidden">{t.langSwitch.short}</span>
            <span className="hidden sm:inline">{t.langSwitch.label}</span>
          </a>
          {/* The floating button already covers WhatsApp chat on phones, so the header carries the main CTA instead. */}
          <WhatsAppButton lang={lang} message={t.msg.landing} size="sm" icon="arrow" className="max-sm:px-3.5 md:h-11 md:px-5">
            <span className="min-[360px]:hidden">{t.header.ctaTiny}</span>
            <span className="hidden min-[360px]:inline sm:hidden">{t.header.ctaShort}</span>
            <span className="hidden sm:inline">{t.header.cta}</span>
          </WhatsAppButton>
        </div>
      </div>
    </header>
  );
}
