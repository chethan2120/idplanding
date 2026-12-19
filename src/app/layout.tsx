import type { Metadata, Viewport } from "next";
import { Inter_Tight, Instrument_Serif, Geist_Mono } from "next/font/google";
import "./globals.css";
import { MEDIA, SITE_NAME, SITE_URL } from "@/config/site";
import { REEL } from "@/config/packages";

const interTight = Inter_Tight({ variable: "--font-inter-tight", subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });
const instrumentSerif = Instrument_Serif({ variable: "--font-instrument-serif", subsets: ["latin"], weight: "400", style: ["italic"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], weight: ["400", "500"], display: "swap" });

const title = `Property Films from Your Renders, from AED ${REEL.price} | ${SITE_NAME}`;
const description =
  "Send the renders or property photos you already have. Get a finished, architect-checked property film in 24–48 hours. No film crew, no site shoot.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  applicationName: SITE_NAME,
  alternates: { canonical: "/", languages: { en: "/", ar: "/ar/" } },
  keywords: [
    "property video Dubai",
    "real estate video UAE",
    "render to video",
    "property reel",
    "off-plan launch video",
    "architectural animation Dubai",
    "property marketing film GCC",
  ],
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    title,
    description,
    locale: "en_AE",
    images: [{ url: MEDIA.og, width: 1376, height: 768, alt: "Najd Tower, Riyadh — a property film by IDP AI Creative Studio" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [MEDIA.og] },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#151713",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Adds .js-motion before paint so reveal targets can start hidden (skipped for reduced motion / no JS).
// Also marks the document as Arabic on /ar/ (the page content itself carries lang="ar" dir="rtl").
const motionFlag = `try{var d=document.documentElement;if(/^\\/ar(\\/|$)/.test(location.pathname))d.lang='ar';if(!matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('js-motion')}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" dir="ltr" className={`${interTight.variable} ${instrumentSerif.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
      </head>
      <body>
        {children}
        <div className="grain-overlay" aria-hidden />
      </body>
    </html>
  );
}
