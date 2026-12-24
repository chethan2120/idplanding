// PREVIEW ONLY: side-by-side English / Arabic sheet for checking against the client's PDF. Not shipped to the live site.
import type { Metadata } from "next";
import Link from "next/link";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { en, type Dict } from "@/i18n/en";
import { ar } from "@/i18n/ar";
import { AR_NOTES, type Note } from "@/i18n/ar-notes";

const plexArabic = IBM_Plex_Sans_Arabic({ variable: "--font-arabic", subsets: ["arabic"], weight: ["400", "600"], display: "swap" });

export const metadata: Metadata = { title: "Arabic translation sheet (preview)", robots: { index: false, follow: false } };

const SECTIONS: Record<string, string> = {
  meta: "Google / browser tab",
  langSwitch: "Language switch (new)",
  a11y: "Screen-reader texts",
  nav: "Header links",
  header: "Header button",
  msg: "Prefilled WhatsApp messages",
  hero: "1 · Hero",
  proof: "2 · Moving strip",
  example: "3 · Same renders (example)",
  steps: "4 · How it works",
  preview: "5 · Free preview",
  form: "5 · Free preview form",
  styles: "6 · Styles",
  pricing: "7 · Pricing",
  campaigns: "8 · Beyond the reel",
  recent: "9 · Recent films",
  studio: "10 · Studio note",
  faq: "11 · FAQ",
  finalCta: "12 · Final call to action",
  footer: "13 · Footer",
};

// Paths that are code, not copy.
const SKIP = /^(lang|dir|langSwitch\.(href|hrefLang)|nav\.\d+\.href|pricing\.currencyAfter|.*\.showTag|example\.facts\.\d+\.k|steps\.items\.\d+\.n|footer\.(email|phone)|form\.linkPlaceholder)$/;

// Example arguments for texts that contain a number or a name.
const SAMPLES: Record<string, (d: Dict) => unknown[]> = {
  "msg.style": (d) => [d.styles.items[2].name],
  "form.hint": (d) => ["971", d.form.digits(9, 9)],
  "form.otherHintFull": (d) => [d.form.digits(7, 12)],
  "form.digits": () => [9, 9],
  "form.option": (d) => [d.form.countries.AE, "971"],
  "form.err.phone": (d) => [d.form.digits(9, 9)],
  "styles.play": (d) => [d.styles.items[0].name],
  "styles.pause": (d) => [d.styles.items[0].name],
  "pricing.currency": () => [950],
  "pricing.packCta": (d) => [d.pricing.reel.cta, 950],
  "pricing.money": () => [3750],
  "pricing.bundleEach": () => [750],
  "pricing.bundleVs": () => [5, 4750],
  "pricing.bundleSave": () => [1000],
  "campaigns.price": () => [6500],
};

type Row = { path: string; en: string; ar: string; note?: Note };

function flatten(value: unknown, path: string, dict: Dict, out: Map<string, string>) {
  if (SKIP.test(path)) return;
  if (typeof value === "function") {
    const args = SAMPLES[path]?.(dict) ?? [];
    out.set(path, String((value as (...a: unknown[]) => unknown)(...args)));
  } else if (typeof value === "string") {
    out.set(path, value);
  } else if (Array.isArray(value)) {
    value.forEach((v, i) => flatten(v, path ? `${path}.${i}` : String(i), dict, out));
  } else if (value && typeof value === "object") {
    Object.entries(value).forEach(([k, v]) => flatten(v, path ? `${path}.${k}` : k, dict, out));
  }
}

function rows(): Row[] {
  const e = new Map<string, string>();
  const a = new Map<string, string>();
  flatten(en, "", en, e);
  flatten(ar, "", ar, a);
  const keys = [...new Set([...e.keys(), ...a.keys()])];
  return keys
    .map((path) => ({ path, en: e.get(path) ?? "", ar: a.get(path) ?? "", note: AR_NOTES[path] }))
    .filter((r) => r.en.trim() || r.ar.trim());
}

const BADGE: Record<Note["kind"] | "pdf", { label: string; cls: string }> = {
  pdf: { label: "From PDF", cls: "bg-[#e3f1d3] text-[#24420f]" },
  draft: { label: "Draft – needs client OK", cls: "bg-[#fde7b0] text-[#5a3b00]" },
  fixed: { label: "PDF typo fixed – confirm", cls: "bg-[#dbe8fb] text-[#173a6b]" },
  choice: { label: "PDF choice – confirm", cls: "bg-[#ecdffb] text-[#3e1f6b]" },
};

export default function TranslationSheet() {
  const all = rows();
  const count = (k: Note["kind"] | "pdf") => all.filter((r) => (r.note?.kind ?? "pdf") === k).length;
  const groups = new Map<string, Row[]>();
  for (const r of all) {
    const top = r.path.split(".")[0];
    groups.set(top, [...(groups.get(top) ?? []), r]);
  }

  return (
    <div className={`${plexArabic.variable} min-h-svh bg-[#f6f5ef] px-4 py-10 text-[#151713] md:px-10`} style={{ colorScheme: "light" }}>
      <div className="mx-auto max-w-7xl">
        <p className="t-label opacity-60">Preview only · not part of the live site</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Arabic translation sheet</h1>
        <p className="mt-3 max-w-3xl opacity-75">
          Every text on the landing page: English on the left, the Arabic the page will show on the right. Check each “From PDF” line against the
          client’s PDF, and approve or correct the coloured ones. Section order follows the page.
        </p>
        <div className="mt-5 flex flex-wrap gap-2 text-sm">
          {(["pdf", "draft", "fixed", "choice"] as const).map((k) => (
            <span key={k} className={`rounded-full px-3 py-1 font-medium ${BADGE[k].cls}`}>
              {BADGE[k].label}: {count(k)}
            </span>
          ))}
          <span className="rounded-full border border-black/15 px-3 py-1">Total lines: {all.length}</span>
        </div>
        <div className="mt-5 flex flex-wrap gap-3 text-sm">
          <Link className="rounded-full bg-[#151713] px-4 py-2 text-white" href="/ar/">Open the Arabic page →</Link>
          <Link className="rounded-full border border-black/20 px-4 py-2" href="/">Open the English page →</Link>
        </div>

        {[...groups.entries()].map(([top, list]) => (
          <section key={top} className="mt-10">
            <h2 className="mb-3 text-xl font-semibold">{SECTIONS[top] ?? top}</h2>
            <div className="overflow-hidden rounded-2xl border border-black/10 bg-white">
              <table className="w-full table-fixed border-collapse text-sm">
                <thead className="bg-black/[0.04] text-left">
                  <tr>
                    <th className="w-[38%] p-3 font-medium">English (live page)</th>
                    <th className="w-[38%] p-3 text-right font-medium">العربية (Arabic page)</th>
                    <th className="w-[24%] p-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((r) => {
                    const b = BADGE[r.note?.kind ?? "pdf"];
                    return (
                      <tr key={r.path} id={r.path} className="border-t border-black/[0.07] align-top">
                        <td className="p-3 whitespace-pre-wrap">{r.en || <span className="opacity-40">—</span>}</td>
                        <td dir="rtl" lang="ar" className="p-3 text-[15px] leading-7 whitespace-pre-wrap" style={{ fontFamily: "var(--font-arabic)" }}>
                          {r.ar || <span className="opacity-40">—</span>}
                        </td>
                        <td className="p-3">
                          <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${b.cls}`}>{b.label}</span>
                          {r.note && <p className="mt-1.5 text-xs leading-relaxed opacity-75">{r.note.note}</p>}
                          <p className="mt-1.5 font-mono text-[10px] opacity-40">{r.path}</p>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
