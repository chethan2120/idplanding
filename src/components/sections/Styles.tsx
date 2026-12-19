"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { STYLES } from "@/config/content";
import { WhatsAppButton } from "@/components/ui/Button";
import { getDict, type Lang } from "@/i18n";
import Eyebrow from "@/components/shared/Eyebrow";
import { cn } from "@/lib/cn";

type Style = (typeof STYLES)[number];
type StyleText = { name: string; text: string; project: string };

const canHover = () => window.matchMedia("(hover: hover)").matches;

/** One film format as a playable 9:16 clip. Hover previews it on desktop; the button (or a tap) plays and pauses. */
function StyleCard({ s, txt, i, lang }: { s: Style; txt: StyleText; i: number; lang: Lang }) {
  const t = getDict(lang);
  const video = useRef<HTMLVideoElement>(null);
  const card = useRef<HTMLLIElement>(null);
  const [playing, setPlaying] = useState(false);

  const play = () => video.current?.play().catch(() => {});
  const pause = () => video.current?.pause();
  const toggle = () => (video.current?.paused ? play() : pause());

  // Stop a clip once its card leaves the screen, so only what people can see uses bandwidth.
  useEffect(() => {
    const el = card.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => !e.isIntersecting && video.current?.pause(), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <li
      ref={card}
      className="group flex w-[72vw] max-w-[18rem] shrink-0 snap-start flex-col overflow-hidden rounded-[22px] border border-ivory/10 bg-ivory/[0.04] md:w-auto md:max-w-none"
      onMouseEnter={() => canHover() && play()}
      onMouseLeave={() => canHover() && pause()}
    >
      <div className="relative aspect-[9/16] overflow-hidden bg-ink">
        <video
          ref={video}
          className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          src={s.film}
          poster={s.poster}
          muted
          loop
          playsInline
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          aria-label={`${txt.name}: ${txt.project}`}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/50" />
        <span className="absolute top-4 start-4 font-mono text-sm text-lime">0{i + 1}</span>
        <span className="t-label absolute top-4 end-4 rounded-full bg-ink/50 px-2.5 py-1 text-ivory/80 backdrop-blur">9:16</span>
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? t.styles.pause(txt.name) : t.styles.play(txt.name)}
          className="peer absolute inset-0 flex items-end p-4 focus-visible:outline-none"
        >
          <span className="glass flex size-11 items-center justify-center rounded-full text-ivory transition-transform hover:scale-105">
            {playing ? <Pause className="size-4" aria-hidden /> : <Play className="ml-0.5 size-4 fill-current" aria-hidden />}
          </span>
        </button>
        <span className="pointer-events-none absolute inset-0 rounded-t-[22px] ring-lime ring-inset peer-focus-visible:ring-2" aria-hidden />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5 xl:p-4">
        <h3 className="text-lg leading-tight font-medium tracking-tight">{txt.name}</h3>
        <p className="text-sm text-ivory/70">{txt.text}</p>
        <p className="mt-auto pt-2 font-mono text-[11px] tracking-[0.08em] text-lime uppercase">{txt.project}</p>
        <WhatsAppButton lang={lang} message={t.msg.style(txt.name)} size="sm" variant="ghost" icon="arrow" className="mt-3 self-start">
          {t.styles.choose}
        </WhatsAppButton>
      </div>
    </li>
  );
}

/** Six film formats as playable vertical clips: a swipe row on phones, a grid from tablet up. */
export default function Styles({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  return (
    <section id="styles" data-theme="dark" className="section-y relative overflow-hidden bg-ink" aria-labelledby="styles-title">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="flex flex-col gap-6">
            <Eyebrow className="text-lime">{t.styles.eyebrow}</Eyebrow>
            <h2 id="styles-title" className="t-h2">
              <span data-split className="block">{t.styles.title1}</span>
              <span data-blur className="serif light-gradient block pt-1 pb-2">
                {t.styles.title2}
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-mute-d" data-reveal>
            {t.styles.lead}
          </p>
        </div>

        <ul
          className={cn(
            "mt-14 -mx-[var(--gutter)] flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-3 overflow-x-auto px-[var(--gutter)] pb-2 [scrollbar-width:none]",
            "md:mx-0 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0 xl:grid-cols-6",
          )}
          aria-label={t.styles.listLabel}
          data-reveal
        >
          {STYLES.map((s, i) => (
            <StyleCard key={s.name} s={s} txt={t.styles.items[i]} i={i} lang={lang} />
          ))}
        </ul>
      </div>
    </section>
  );
}
