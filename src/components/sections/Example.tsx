"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";
import { MEDIA } from "@/config/site";
import Eyebrow from "@/components/shared/Eyebrow";
import Atmosphere from "@/components/shared/Atmosphere";
import { gsap, prefersReducedMotion, useGSAP, EASE, MQ } from "@/lib/gsap";
import { getDict, type Lang } from "@/i18n";
import { useInViewVideo } from "@/hooks/useInViewVideo";

const REST = 50;

/**
 * Image / video comparison: the render on the left, the film playing on the right.
 * Mouse: the divider follows the cursor on hover and eases back to the middle on leave.
 * Touch: it sweeps slowly by itself until a finger moves across it. Keyboard: arrow keys.
 */
export default function Example({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const root = useRef<HTMLElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const still = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const pos = useRef({ x: REST });
  const [muted, setMuted] = useState(true);
  useInViewVideo(film);

  const paint = () => {
    const { x } = pos.current;
    if (still.current) still.current.style.clipPath = `inset(0 ${100 - x}% 0 0)`;
    if (line.current) line.current.style.left = `${x}%`;
    if (range.current) range.current.value = String(Math.round(x));
  };

  const moveTo = (x: number, duration = 0.35) =>
    gsap.to(pos.current, { x, duration: prefersReducedMotion() ? 0 : duration, ease: EASE.out, overwrite: true, onUpdate: paint });

  const follow = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    moveTo(gsap.utils.clamp(0, 100, ((e.clientX - r.left) / r.width) * 100));
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // No hover on touch screens, so the divider shows the idea by itself while in view.
      mm.add(`(hover: none) and ${MQ.motion}`, () => {
        gsap.fromTo(
          pos.current,
          { x: 25 },
          {
            x: 75,
            duration: 3.5,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            onUpdate: paint,
            scrollTrigger: { trigger: "[data-ex-stage]", start: "top bottom", end: "bottom top", toggleActions: "play pause resume pause" },
          },
        );
      });
    },
    { scope: root },
  );

  const toggleSound = () => {
    const v = film.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted) v.play().catch(() => {});
  };

  return (
    <section ref={root} id="example" data-theme="light" className="atmo on-light overflow-hidden" aria-labelledby="ex-title">
      <Atmosphere />
      <div className="container-x section-y">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-20">
          <div className="flex flex-col gap-6">
            <Eyebrow className="text-mute-l">{t.example.eyebrow}</Eyebrow>
            <h2 id="ex-title" className="t-h2">
              <span data-split className="block">{t.example.title1}</span>
              <span data-blur className="serif ink-gradient block pt-1 pb-2">
                {t.example.title2}
              </span>
            </h2>
            <p className="t-lead max-w-md text-mute-l" data-reveal>
              {t.example.lead}
            </p>
            <dl className="mt-2 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10">
              {t.example.facts.map((f) => (
                <div key={f.k} className="flex flex-col gap-1 bg-ivory/85 p-4 md:p-5" data-reveal>
                  <dt className="text-2xl font-semibold tracking-tight whitespace-nowrap sm:text-3xl md:text-4xl">
                    {/* Numbers and units always read left to right ("24–48h", "9:16 + 16:9"), also on the Arabic page. */}
                    <span dir="ltr">{f.k}</span>
                  </dt>
                  <dd className="text-sm text-mute-l">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <figure data-ex-stage className="relative mx-auto w-full max-w-[34rem] lg:w-[min(40vw,34rem,calc(100svh-12rem))]" data-blur>
            <div
              dir="ltr"
              className="relative aspect-square cursor-ew-resize touch-pan-y overflow-hidden rounded-[22px] bg-ink shadow-[0_40px_80px_-30px_rgba(21,40,30,0.55)] select-none has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-ink md:rounded-[28px]"
              onPointerMove={follow}
              onPointerUp={follow}
              onPointerLeave={(e) => e.pointerType === "mouse" && moveTo(REST, 0.8)}
            >
              <video
                ref={film}
                className="absolute inset-0 size-full object-cover"
                src={MEDIA.exampleFilm}
                poster={MEDIA.exampleStill}
                muted
                loop
                playsInline
                preload="none"
              />
              <span className="t-label absolute top-4 right-4 rounded-full bg-ink/65 px-3 py-1.5 text-ivory backdrop-blur" dir={t.dir}>{t.example.video}</span>
              {/* The still and its label are clipped together, so each label disappears with its side. */}
              <div ref={still} className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - REST}% 0 0)` }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={MEDIA.exampleCollage} alt={t.example.imageAlt} draggable={false} className="size-full object-cover" />
                <span className="t-label absolute top-4 left-4 rounded-full bg-ink/65 px-3 py-1.5 text-ivory backdrop-blur" dir={t.dir}>{t.example.image}</span>
              </div>
              <div ref={line} className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.35)]" style={{ left: `${REST}%` }} aria-hidden>
                <span className="absolute top-1/2 left-1/2 flex size-11 -translate-1/2 items-center justify-center rounded-full bg-white text-ink shadow-[0_4px_16px_rgba(0,0,0,0.3)]">
                  <ChevronLeft className="-mr-1 size-4" />
                  <ChevronRight className="-ml-1 size-4" />
                </span>
              </div>
              <input
                ref={range}
                type="range"
                min={0}
                max={100}
                step={5}
                defaultValue={REST}
                onChange={(e) => moveTo(Number(e.target.value))}
                className="sr-only"
                aria-label={t.example.rangeLabel}
              />
            </div>
            {/* Sound button sits below the frame: on phones it would cover the captions in the film. */}
            <div className="mt-4 flex items-center justify-between gap-4">
              <figcaption className="t-label flex flex-col gap-1 text-mute-l">
                <span>{t.example.caption1}</span>
                <span>{t.example.caption2}</span>
              </figcaption>
              <button
                type="button"
                onClick={toggleSound}
                aria-pressed={!muted}
                className="flex shrink-0 items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm text-ivory"
              >
                {muted ? <VolumeX className="size-4" aria-hidden /> : <Volume2 className="size-4" aria-hidden />}
                {muted ? t.example.soundOn : t.example.soundOff}
              </button>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
