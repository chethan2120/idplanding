// Single source of truth for prices (docs/02). Never type a price anywhere else.
// On-site names follow the naming proposal in docs/02 (pending client OK, docs/09).

export type Pack = {
  id: string;
  code: string;
  tag: string;
  name: string;
  internalName: string;
  price: number;
  summary: string;
  features: string[];
  delivery: string;
  revisions: string;
  cta: string;
  waMessage: string;
  badge?: string;
};

export const formatAED = (n: number) => `AED ${n.toLocaleString("en-US")}`;

export const REEL: Pack = {
  id: "reel",
  code: "Pack 01",
  tag: "For social",
  name: "Property Reel",
  internalName: "Render Reel",
  price: 950,
  summary: "Your renders turned into a finished film, ready to post.",
  features: [
    "20–25 second film, vertical & landscape",
    "Made from 5 or more existing renders",
    "Design kept faithful to your renders, architect-checked",
  ],
  delivery: "Delivered in 24–48 hours",
  revisions: "One revision",
  cta: "Order Property Reel",
  waMessage: "",
};

export const REEL_PLUS: Pack = {
  id: "reel-plus",
  code: "Pack 02",
  tag: "Best value",
  badge: "Best value",
  name: "Property Reel Plus",
  internalName: "Render Reel Plus",
  price: 1450,
  summary: "Your film with branding and a professional voice.",
  features: [
    "Everything in Property Reel",
    "Branding and campaign-ready format",
    "Vertical & landscape, up to 30 seconds",
    "Arabic or English voice-over",
    "Logo, project name and contact end card",
  ],
  delivery: "Delivered in 24–48 hours",
  revisions: "One revision",
  cta: "Order Property Reel Plus",
  waMessage: "",
};

export const BUNDLES = [
  { id: "bundle-5", count: 5, price: 3750, each: 750, save: 1000, cta: "Get 5 reels" },
  { id: "bundle-10", count: 10, price: 6900, each: 690, save: 2600, cta: "Get 10 reels" },
].map((b) => ({
  ...b,
  name: `${b.count} Property Reels`,
  waMessage: `Hi, I'd like the ${b.count} Property Reels bundle (${formatAED(b.price)}).`,
}));
export const BUNDLE_VALIDITY_DAYS = 60;

export const VISUALS_6: Pack = {
  id: "visuals-6",
  code: "Pack 03",
  tag: "Concept visuals",
  name: "Concept Visuals 6",
  internalName: "Image Plus 1",
  price: 1500,
  summary: "Six photoreal interior or exterior images from your drawings, checked by our architects.",
  features: [
    "6 photoreal renders, exterior or interior",
    "Architect-checked against your drawings",
    "Culturally accurate people where needed",
    "High-resolution files for print and web",
  ],
  delivery: "Delivered in 24 hours",
  revisions: "One revision",
  cta: "Send my drawings",
  waMessage: "",
};

export const VISUALS_10: Pack = {
  ...VISUALS_6,
  id: "visuals-10",
  code: "Pack 04",
  name: "Concept Visuals 10",
  internalName: "Image Plus 2",
  price: 2150,
  summary: "Ten images, same quality and architect check.",
  features: ["10 photoreal renders, exterior or interior", ...VISUALS_6.features.slice(1)],
  delivery: "Delivered in 24–48 hours",
};

export const LAUNCH: Pack = {
  id: "launch",
  code: "Pack 05",
  tag: "Campaign",
  badge: "Recommended for launches",
  name: "Launch Campaign",
  internalName: "Launch Campaign",
  price: 6500,
  summary: "Everything a launch needs across social, sales gallery and web.",
  features: [
    "90-second hero film",
    "6 cutdowns for social and ads",
    "10 campaign stills",
    "Arabic and English voice-over",
    "Widescreen, vertical and square",
  ],
  delivery: "Delivered in 5 working days",
  revisions: "Two revisions",
  cta: "Plan my campaign",
  waMessage: "",
};

export const SIGNATURE: Pack = {
  id: "signature",
  code: "Pack 06",
  tag: "Campaign",
  name: "Signature Campaign",
  internalName: "Signature Campaign",
  price: 9990,
  summary: "A lifestyle-led campaign with people, story and brochure visuals.",
  features: [
    "2-minute hero film with lifestyle scenes",
    "10 cutdowns",
    "20 campaign stills",
    "Photoreal, culturally accurate residents and guests",
    "Script and storyboard approved before production",
  ],
  delivery: "Delivered in 7 working days",
  revisions: "Three revisions",
  cta: "Plan my campaign",
  waMessage: "",
};

// Prefilled WhatsApp messages (docs/06), built from prices so they never drift.
REEL.waMessage = `Hi, I'd like to order a Property Reel (${formatAED(REEL.price)}).`;
REEL_PLUS.waMessage = `Hi, I'd like to order a Property Reel Plus (${formatAED(REEL_PLUS.price)}).`;
VISUALS_6.waMessage = `Hi, I'd like Concept Visuals – 6 images (${formatAED(VISUALS_6.price)}). I'll send my drawings.`;
VISUALS_10.waMessage = `Hi, I'd like Concept Visuals – 10 images (${formatAED(VISUALS_10.price)}). I'll send my drawings.`;
LAUNCH.waMessage = `Hi, I'd like to plan a Launch Campaign (${formatAED(LAUNCH.price)}).`;
SIGNATURE.waMessage = `Hi, I'd like to plan a Signature Campaign (${formatAED(SIGNATURE.price)}).`;

export const ALL_PACKS = [REEL, REEL_PLUS, VISUALS_6, VISUALS_10, LAUNCH, SIGNATURE];

export const FREE_PREVIEW = {
  seconds: 10,
  hours: "12–24",
  bullets: [
    "10-second vertical preview with a watermark",
    "Delivered on WhatsApp within 12–24 hours",
    "No payment required",
  ],
};

export const MSG = {
  general: "Hi IDP AI Creative Studio, I'd like to discuss a project.",
  floating: "Hi, I have a question about your property films.",
  custom: "Hi, I have a larger brief and would like a custom proposal.",
  offPlan: "Hi, we're launching an off-plan project and would like to discuss a campaign.",
  style: (style: string) => `Hi, I'd like a property film in the "${style}" style.`,
  project: (title: string) => `Hi, I saw the ${title} film on your website and would like something similar.`,
};

export const PRICE_NOTE = "Prices in AED. VAT, start date and usage rights confirmed before you order.";

// Service options for the contact form.
export const SERVICE_OPTIONS = [
  REEL.name,
  REEL_PLUS.name,
  "Property Reel bundle (5 or 10)",
  "Concept Visuals",
  LAUNCH.name,
  SIGNATURE.name,
  "Branding or other studio work",
];
