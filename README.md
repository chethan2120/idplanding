# IDP AI Creative Studio — Property Films Landing Page

A single conversion page for property films (renders → finished film), built for ad and campaign traffic.
Section order follows the Vidimize reference structure; wording, design and media are IDP's own.

## Run
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to out/
npm run lint
```

## Deploy
- **Hostinger:** upload the contents of `out/` to `public_html/` (`.htaccess` is included: HTTPS, 404, security headers, caching).
- **Vercel:** import the repo; `vercel.json` sets trailing slashes and security headers.
- Set `NEXT_PUBLIC_SITE_URL` to the final domain before building (canonical, sitemap, Open Graph).

## Before launch
- Go through `docs/OPEN-QUESTIONS.md` with the client.

## Page sections (`src/app/page.tsx`)
| # | Section | Id | Notes |
|---|---|---|---|
| 1 | Hero | — | Five client glimpses play in turn; the film opens from a small frame, then to full-bleed on scroll. REC timecode. Two WhatsApp CTAs + 3 key facts |
| 2 | Proof marquee | — | Six plain promises |
| 3 | A finished example | `#example` | Image / video slider for Villa 5BHK: divider follows the cursor on hover, sweeps by itself on touch. Sound toggle |
| 4 | How it works | `#how` | 3 steps, lime progress line draws on scroll |
| 5 | Free preview | `#preview` | Form with optional image link → structured WhatsApp message (validated, honeypot) |
| 6 | Styles | `#styles` | 6 playable silent clips; each has its own WhatsApp message |
| 7 | Pricing | `#pricing` | Property Reel (launch offer, regular price struck through) vs Reel Plus (count-up prices), 5/10 bundles with savings bars, price note |
| 8 | Beyond the reel | `#campaigns` | Launch and Signature Campaign side by side, custom brief full width, off-plan strip |
| 9 | Recent films | — | Two drifting rows of real project stills |
| 10 | Note from the studio | `#studio` | Architects first, award, offices |
| 11 | FAQ | `#faq` | 10 questions + ask on WhatsApp |
| 12 | Final CTA | — | Film window grows to full-bleed, two CTAs |

Floating WhatsApp orb appears after the hero and steps aside over the form and the final CTA.

## Media
All images and films are the client's own, copied from the main website repo (`public/media/`, ~73 MB).
Public use of the films is still to be confirmed by the client (see open questions).

Web encodes (24.12.2026): H.264, faststart. Hero films have their own full-width copies in `glimpses/` (CRF 22, capped at 5 Mbps);
`styles/*.mp4` are the exact 9:16 centre the style cards show (CRF 21), except Facade Reveal (original was already lighter).
Only the first hero film loads with the page; the next hero film after 6 s; Example, Final CTA and style clips only near the screen.

## Stack
Next.js 16 (static export) · React 19 · Tailwind CSS 4 · GSAP 3 (ScrollTrigger, SplitText) · Lenis · lucide-react.
Fonts: Inter Tight, Instrument Serif (italic), Geist Mono via `next/font/google`.
