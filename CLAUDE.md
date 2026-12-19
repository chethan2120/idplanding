# IDP AI Creative Studio — Property Films Landing Page (WebNxt)

@AGENTS.md

Separate repo from the main website (`../website`). One conversion page for ads and campaigns, modelled on the
Vidimize landing **structure** (https://app.vidimize.com/custom-productions/ai-real-estate-uae). Never copy Vidimize's wording, prices, brand or images.

| File | What it holds |
|---|---|
| [README.md](README.md) | Run, build, deploy, section map |
| [docs/OPEN-QUESTIONS.md](docs/OPEN-QUESTIONS.md) | What the client still has to confirm. Never invent answers |
| [TASK.md](TASK.md) | One-line change log. Update after every meaningful change |
| `src/config/packages.ts` | Single source of truth for prices + prefilled WhatsApp messages (same numbers as the website) |
| `src/config/site.ts` | WhatsApp number, contact facts, media paths, site URL |
| `src/config/content.ts` | Steps, styles, FAQ, recent films, landing WhatsApp openers |

## Non-negotiables
- Follow the `webnxt-project-standards` skill. **No backend**: every CTA and the form hand off to WhatsApp with a prefilled message.
- Next.js 16 App Router, `output: "export"`, `trailingSlash: true`, `images.unoptimized`. `npm run build` → `out/`.
- This Next.js version differs from training data: check `node_modules/next/dist/docs/` before using an API.
- Hosting: Hostinger (`out/` + `public/.htaccess`) and Vercel (`vercel.json`).
- Logo + section links + WhatsApp only in the header. No links that pull people off the page except the footer.
- Prices only from `packages.ts`. If the website's prices change, change both repos.
- Name field strips digits. Phone: country-code select (default +971) + digits only + exact length per country.
- GSAP for all animation, Lenis smooth scroll, respect `prefers-reduced-motion`.
- Never invent testimonials, stats, client logos, a founder name or office claims.
- Copy: plain, confident, marketing-led. No "unleash", "revolutionise", "seamless", "cutting-edge", "elevate".
- Footer credit: "Design and Developed By [WebNxt](https://webnxt.co)".
