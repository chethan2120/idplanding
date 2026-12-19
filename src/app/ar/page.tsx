import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import LandingPage from "@/components/LandingPage";
import { MEDIA, SITE_NAME } from "@/config/site";
import { ar } from "@/i18n/ar";

// Arabic only: Latin characters on this page keep falling back to the English fonts.
const plexArabic = IBM_Plex_Sans_Arabic({ variable: "--font-arabic", subsets: ["arabic"], weight: ["400", "500", "600", "700"], display: "swap" });

export const metadata: Metadata = {
  title: ar.meta.title,
  description: ar.meta.description,
  alternates: { canonical: "/ar/", languages: { en: "/", ar: "/ar/" } },
  openGraph: {
    type: "website",
    url: "/ar/",
    siteName: SITE_NAME,
    title: ar.meta.title,
    description: ar.meta.description,
    locale: "ar_AE",
    images: [{ url: MEDIA.og, width: 1376, height: 768, alt: ar.meta.ogAlt }],
  },
  twitter: { card: "summary_large_image", title: ar.meta.title, description: ar.meta.description, images: [MEDIA.og] },
};

export default function ArabicPage() {
  return <LandingPage lang="ar" className={plexArabic.variable} />;
}
