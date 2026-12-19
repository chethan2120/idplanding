import { ADDRESS, EMAIL, PARENT_NAME, PARENT_URL, PHONE, SITE_NAME, SITE_URL } from "@/config/site";
import { ALL_PACKS, BUNDLES, LAUNCH, REEL, REEL_PLUS, SIGNATURE, VISUALS_10, VISUALS_6, formatAED } from "@/config/packages";
import { getDict, type Lang } from "@/i18n";

// Built from packages.ts so it follows any price change.
const prices = [...ALL_PACKS, ...BUNDLES].map((p) => p.price);
const priceRange = `${formatAED(Math.min(...prices))} – ${formatAED(Math.max(...prices))}`;

// JSON-LD built only from documented facts (no ratings, no invented data). Names and FAQ follow the page language.
export const landingSchema = (lang: Lang) => {
  const t = getDict(lang);
  const pageUrl = lang === "ar" ? `${SITE_URL}/ar/` : `${SITE_URL}/`;
  const services = [
    [REEL, t.pricing.reel],
    [REEL_PLUS, t.pricing.reelPlus],
    [VISUALS_6, t.campaigns.visuals6],
    [VISUALS_10, t.campaigns.visuals10],
    [LAUNCH, t.campaigns.launch],
    [SIGNATURE, t.campaigns.signature],
  ] as const;
  return {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#studio`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      telephone: PHONE,
      email: EMAIL,
      priceRange,
      address: {
        "@type": "PostalAddress",
        streetAddress: `${ADDRESS.line1}, ${ADDRESS.area}`,
        postOfficeBoxNumber: ADDRESS.poBox.replace("P.O. Box ", ""),
        addressLocality: ADDRESS.city,
        addressCountry: ADDRESS.countryCode,
      },
      areaServed: "Worldwide",
      parentOrganization: { "@type": "Organization", name: PARENT_NAME, url: PARENT_URL },
    },
    ...services.map(([p, txt]) => ({
      "@type": "Service",
      name: txt.name,
      description: txt.summary,
      provider: { "@id": `${SITE_URL}/#studio` },
      areaServed: "Worldwide",
      offers: { "@type": "Offer", price: p.price, priceCurrency: "AED", url: `${pageUrl}#pricing` },
    })),
    ...BUNDLES.map((b, i) => ({
      "@type": "Service",
      name: t.pricing.bundles[i].name,
      provider: { "@id": `${SITE_URL}/#studio` },
      offers: { "@type": "Offer", price: b.price, priceCurrency: "AED", url: `${pageUrl}#pricing` },
    })),
    {
      "@type": "FAQPage",
      inLanguage: lang,
      mainEntity: t.faq.items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
    },
  ],
  };
};
