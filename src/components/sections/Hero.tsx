"use client";

import { useEffect, useRef, useState } from "react";
import { HERO_FILMS } from "@/config/site";
import { WhatsAppButton } from "@/components/ui/Button";
import { getDict, type Lang } from "@/i18n";
import Eyebrow from "@/components/shared/Eyebrow";
import { gsap, useGSAP, EASE, MQ } from "@/lib/gsap";

/** Each film plays to its end (20–25s). This only moves on if a film stalls or autoplay is blocked. */
const MAX_SECONDS = 32;

export default function Hero({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const root = useRef<HTMLElement>(null);
  const films = useRef<(HTMLVideoElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const inView = useRef(true);

  // Play the active film from the start, pause the rest, and move on when it ends (MAX_SECONDS at the latest).
  useEffect(() => {
    activeRef.current = active;
    films.current.forEach((v, i) => {
      if (!v) return;
      if (i === active) {
        v.currentTime = 0;
        if (inView.current) v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
    // Fetch the next film a few seconds in, so the one on screen gets the whole connection first.
    const next = films.current[(active + 1) % HERO_FILMS.length];
    const pre = window.setTimeout(() => next && (next.preload = "auto"), 6000);
    const t = window.setTimeout(() => setActive((a) => (a + 1) % HERO_FILMS.length), MAX_SECONDS * 1000);
    return () => {
      window.clearTimeout(pre);
      window.clearTimeout(t);
    };
  }, [active]);

  // Pause the film once the hero has scrolled away (frees the decoder for the rest of the page), resume on return.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      inView.current = e.isIntersecting;
      const v = films.current[activeRef.current];
      if (!v) return;
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const film = HERO_FILMS[active];
  const filmText = t.hero.films[active];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        // Entrance: a small frame opens to the resting window (all values in px so GSAP can interpolate).
        const w = window.innerWidth;
        const h = window.innerHeight;
        const p = w < 768 ? 20 : 24;
        const inset = (t: number, r: number, b: number, l: number, rad: number) => `inset(${t}px ${r}px ${b}px ${l}px round ${rad}px)`;
        const rest = inset(p, p, p, p, 30);
        const tl = gsap.timeline({ delay: 0.2 });
        tl.fromTo("[data-hero-film]", { clipPath: inset(h * 0.22, w * 0.26, h * 0.22, w * 0.26, 28) }, { clipPath: rest, duration: 1.6, ease: EASE.expo }, 0.15)
          .from("[data-hero-film] video", { scale: 1.35, duration: 2, ease: EASE.expo }, 0.15)
          .fromTo("[data-hero-in]", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, ease: EASE.out, stagger: 0.08 }, 0.7);

        // Scroll: film opens to full-bleed, headline drifts up and fades.
        gsap.fromTo("[data-hero-film]", { clipPath: rest }, {
          clipPath: inset(0, 0, 0, 0, 0),
          immediateRender: false,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to("[data-hero-copy]", {
          yPercent: -18,
          opacity: 0.15,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} data-theme="dark" className="relative isolate min-h-[100svh] overflow-hidden bg-ink" aria-labelledby="hero-title">
      {/* Film */}
      <div data-hero-film className="absolute inset-0 -z-10 [clip-path:inset(1.25rem_1.25rem_1.25rem_1.25rem_round_28px)] md:[clip-path:inset(1.5rem_1.5rem_1.5rem_1.5rem_round_32px)]">
{HERO_FILMS.map((f, i) => (
          <video
            key={f.src}
            ref={(el) => {
              films.current[i] = el;
            }}
            className={`absolute inset-0 size-full object-cover transition-opacity duration-1000 ${i === active ? "opacity-100" : "opacity-0"}`}
            src={f.src}
            poster={f.poster}
            autoPlay={i === 0}
            muted
            playsInline
            preload={i === 0 ? "auto" : "none"}
            onEnded={() => i === active && setActive((a) => (a + 1) % HERO_FILMS.length)}
            aria-hidden
          />
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(21,23,19,0.55)_0%,rgba(21,23,19,0.15)_35%,rgba(21,23,19,0.35)_60%,rgba(21,23,19,0.92)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_20%_80%,rgba(21,23,19,0.7),transparent_70%)] rtl:bg-[radial-gradient(ellipse_80%_60%_at_80%_80%,rgba(21,23,19,0.7),transparent_70%)]" />
      </div>

      {/* Film HUD */}
      <div className="pointer-events-none absolute inset-x-0 top-24 z-10 md:top-28">
        <div className="container-x flex items-center justify-end max-md:[--gutter:2.25rem] font-mono text-[11px] tracking-[0.12em] uppercase text-ivory/80">
          <span className="hidden items-center gap-4 sm:flex" data-hero-in>
            <span key={film.src} className="animate-[fade-in_0.8s_ease]">
              {filmText.title} · {filmText.place} · {t.hero.madeFrom}
            </span>
            <span className="flex gap-1.5" aria-hidden>
              {HERO_FILMS.map((f, i) => (
                <span key={f.src} className={`h-1 rounded-full transition-all duration-500 ${i === active ? "w-6 bg-lime" : "w-2 bg-ivory/40"}`} />
              ))}
            </span>
          </span>
        </div>
      </div>

      <div data-hero-copy className="container-x relative max-md:[--gutter:2.25rem] flex min-h-[100svh] flex-col justify-end pt-40 pb-16 md:pb-20">
        <Eyebrow className="mb-6 text-lime" >
          <span data-hero-in className="rounded-full bg-ink/65 px-3 py-1.5 backdrop-blur">{t.hero.eyebrow}</span>
        </Eyebrow>
        <h1 id="hero-title" className="t-display text-ivory">
          <span data-split="now" data-delay="0.55" className="block">{t.hero.title1}</span>
          <span data-hero-in className="serif light-gradient block pt-1 pb-2 text-[1.04em]">
            {t.hero.title2}
          </span>
        </h1>
        <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,34rem)_1fr] md:items-end rtl:lg:grid-cols-[minmax(0,38rem)_1fr]">
          <p className="t-lead text-ivory/85" data-hero-in>
            {t.hero.lead}
          </p>
          <div className="flex flex-col gap-3 md:items-end">
            <div className="flex flex-wrap gap-3" data-hero-in>
              <WhatsAppButton lang={lang} message={t.msg.landing} size="lg" icon="arrow">
                {t.hero.cta}
              </WhatsAppButton>
              <WhatsAppButton lang={lang} message={t.msg.question} variant="ghost" size="lg">
                {t.hero.chat}
              </WhatsAppButton>
            </div>
            <p className="text-sm text-ivory/65" data-hero-in>
              {t.hero.reply}
            </p>
          </div>
        </div>
        <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-ivory/15 pt-6 rtl:max-sm:flex-col" aria-label={t.a11y.keyFacts}>
          {t.hero.chips.map((c) => (
            <li key={c} className="t-label flex items-center gap-2.5 text-ivory/85" data-hero-in>
              <span className="size-1.5 rounded-full bg-lime" aria-hidden />
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
