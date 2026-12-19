// Single place for studio facts (docs/01 + docs/06 of the website repo).

// Every lead (buttons and forms) goes to this number. Digits only, no + or 00.
export const WHATSAPP_NUMBER = "971547798577";

// TODO(client): final landing domain (docs/OPEN-QUESTIONS.md). Override with NEXT_PUBLIC_SITE_URL at build time.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://aistudio.idp-int.com").replace(/\/$/, "");
export const MAIN_SITE_URL = "https://aistudio.idp-int.com";

export const SITE_NAME = "IDP AI Creative Studio";
export const PARENT_NAME = "IDP Engineering Consultancy";
export const PARENT_URL = "https://www.idp-int.com";

export const PHONE = "+97144469761";
export const PHONE_DISPLAY = "+971 4 446 9761";
export const EMAIL = "info@idp-int.com";

export const ADDRESS = {
  line1: "Suite 601, Sama Building",
  area: "Al Barsha",
  poBox: "P.O. Box 391406",
  city: "Dubai",
  country: "United Arab Emirates",
  countryCode: "AE",
};

export const OFFICES = ["Dubai", "Riyadh", "London", "Johannesburg", "Muscat"] as const;

// Award as described in docs/01. Year awaiting client confirmation, so none shown.
export const AWARD = {
  title: "Consultant of the Year",
  by: "Design Middle East Architecture Leaders Awards",
  holder: PARENT_NAME,
};

// Hero plays these 20–25 second glimpses in full, one after another (client PDF + Final.zip, 04.12.2026).
export const HERO_FILMS = [
  { title: "Ghana Mixed-Use Development", place: "Accra, Ghana", src: "/media/styles/cinematic.mp4", poster: "/media/styles/cinematic.jpg" },
  { title: "Al Namaa Business Park", place: "Muscat, Oman", src: "/media/glimpses/al-namaa-business-park.mp4", poster: "/media/glimpses/al-namaa-business-park.jpg" },
  { title: "Resort & Wellness Center", place: "Uganda", src: "/media/styles/lifestyle-and-human-experience.mp4", poster: "/media/styles/lifestyle-and-human-experience.jpg" },
  { title: "RAK Mixed-Use Development", place: "Ras Al Khaimah, UAE", src: "/media/glimpses/rak-mixed-use.mp4", poster: "/media/glimpses/rak-mixed-use.jpg" },
  { title: "Azaiba Mixed-Use Development", place: "Muscat, Oman", src: "/media/styles/architecture-flythrough.mp4", poster: "/media/styles/architecture-flythrough.jpg" },
] as const;

export const MEDIA = {
  logoMark: "/media/site/idp-ai-mark.png",
  exampleStill: "/media/glimpses/villa-5bhk-jumeirah.jpg",
  exampleCollage: "/media/glimpses/villa-5bhk-interiors-collage.jpg",
  exampleFilm: "/media/glimpses/villa-5bhk-jumeirah.mp4",
  finalFilm: "/media/glimpses/villa-4bhk-dubai-hills.mp4",
  finalPoster: "/media/glimpses/villa-4bhk-dubai-hills.jpg",
  studioPhoto: "/media/site/studio-team.jpg",
  award: "/media/site/consultant-of-the-year.webp",
  og: "/media/projects/najd-tower.jpg",
};
