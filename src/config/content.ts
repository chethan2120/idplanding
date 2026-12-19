// Landing copy lists (our own wording, from docs/04 of the website repo).
import { MSG as BASE_MSG } from "./packages";

export const NAV = [
  { label: "How it works", href: "#how" },
  { label: "Styles", href: "#styles" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

// Landing-specific openers so the studio can tell these leads came from this page.
export const MSG = {
  ...BASE_MSG,
  landing: "Hi, I saw your property films page and I'd like a film for my project.",
  question: "Hi, I have a question about your property films before I order.",
};

export const PROOF = [
  "Ready in 24–48 hours",
  "No site shoot needed",
  "Your design, kept faithful",
  "Arabic & English voice-over",
  "Architect-checked",
  "Ready to post",
];

export const STEPS = [
  { n: "01", title: "Send your images", text: "Share five or more high-resolution renders or photos on WhatsApp or by link. No watermarked portal images." },
  { n: "02", title: "Pick a style", text: "Choose one of our six film styles below, or tell us how the project should feel." },
  { n: "03", title: "Get your film", text: "Your finished video arrives in 24–48 hours, sized and ready to publish." },
];

// The client's six styles: names and clips from their STYLES folder (04.12.2026). Clips have no audio track.
export const STYLES = [
  { name: "Architecture Facade Reveal", text: "From empty plot to finished tower: form, structure and façade.", project: "Fujairah Residential Tower · Fujairah, UAE", film: "/media/styles/architecture-facade-reveal.mp4", poster: "/media/styles/architecture-facade-reveal.jpg" },
  { name: "Architecture Flythrough", text: "One continuous flight around and through the development.", project: "Azaiba Mixed-Use · Muscat, Oman", film: "/media/styles/architecture-flythrough.mp4", poster: "/media/styles/architecture-flythrough.jpg" },
  { name: "Cinematic", text: "Golden-hour light and launch-film pacing for landmark projects.", project: "Ghana Mixed-Use · Accra, Ghana", film: "/media/styles/cinematic.mp4", poster: "/media/styles/cinematic.jpg" },
  { name: "Detailed Interior Walkthrough", text: "Close-up on materials, joinery and light, room by room.", project: "Salalah Resort · Oman", film: "/media/styles/detailed-interior-walkthrough.mp4", poster: "/media/styles/detailed-interior-walkthrough.jpg" },
  { name: "Dynamic Space Transition", text: "Move from room to room in one smooth sequence.", project: "Villa 4BHK · Dubai Hills, UAE", film: "/media/styles/dynamic-space-transition.mp4", poster: "/media/styles/dynamic-space-transition.jpg" },
  { name: "Lifestyle and Human Experience", text: "People living in the space, so buyers can picture themselves there.", project: "Resort & Wellness Center · Uganda", film: "/media/styles/lifestyle-and-human-experience.mp4", poster: "/media/styles/lifestyle-and-human-experience.jpg" },
];

// Titles and locations as listed in the client's portfolio (website docs/03).
export const RECENT = [
  { title: "Najd Tower", place: "Riyadh, KSA", image: "/media/projects/najd-tower.jpg" },
  { title: "Kathban", place: "Muscat, Oman", image: "/media/projects/kathban.jpg" },
  { title: "Azura Marasi", place: "Fujairah, UAE", image: "/media/projects/azura-marasi.jpg" },
  { title: "Villa 4BHK", place: "Dubai Hills, UAE", image: "/media/projects/villa-4bhk-dubai-hills.jpg" },
  { title: "Diriyah Gate 1", place: "Riyadh, KSA", image: "/media/projects/diriyah-gate-1.jpg" },
  { title: "Ghana Mixed-Use Development", place: "Accra, Ghana", image: "/media/projects/ghana-mixed-use.jpg" },
  { title: "Salalah Resort", place: "Oman", image: "/media/projects/salalah-resort.jpg" },
  { title: "Dawn Properties", place: "Dubai, UAE", image: "/media/projects/dawn-properties.jpg" },
  { title: "Fujairah Residential Tower", place: "Fujairah, UAE", image: "/media/projects/fujairah-residential-tower.jpg" },
  { title: "75 Villas Community", place: "Oman", image: "/media/projects/75-villas-oman.jpg" },
  { title: "PPP Schools", place: "Abu Dhabi, UAE", image: "/media/projects/ppp-schools.jpg" },
  { title: "Al Namaa Business Park", place: "Muscat, Oman", image: "/media/projects/al-namaa-business-park.jpg" },
  { title: "Resort & Wellness Center", place: "Uganda", image: "/media/projects/resort-wellness-uganda.jpg" },
  { title: "RAK Mixed-Use Development", place: "Ras Al Khaimah, UAE", image: "/media/projects/rak-mixed-use.jpg" },
  { title: "Mixed-Use Development UK", place: "Birmingham, UK", image: "/media/projects/mixed-use-uk.jpg" },
  { title: "Villa 5BHK", place: "Jumeirah, UAE", image: "/media/projects/villa-5bhk-jumeirah.jpg" },
];

export const FAQ = [
  { q: "Do I need to arrange a video shoot?", a: "No. We work from renders or property photos you already have." },
  { q: "How many images do I need?", a: "Five or more high-resolution images for a reel. One image for the free preview." },
  { q: "Will the film change my design?", a: "Our architects review every film against your images, so materials, proportions and details stay true to the design." },
  { q: "Can I send real property photos instead of renders?", a: "Yes, if they are high-resolution and not watermarked. Send them over and we'll confirm." },
  { q: "How fast is delivery?", a: "Your film is ready in 24–48 hours, counted from when we have your images and your go-ahead." },
  { q: "Which formats do I get?", a: "Vertical (9:16) and landscape (16:9). The free preview is vertical only." },
  { q: "Can you add my logo and a voice-over?", a: "Yes. Property Reel Plus includes your branding and an Arabic or English voice-over." },
  { q: "Is a revision included?", a: "Yes, every property film includes one revision." },
  { q: "How do bundles work?", a: "Pay once for 5 or 10 reels and use them on any project within 60 days." },
  { q: "Is VAT included?", a: "We confirm VAT and usage rights in writing before you pay." },
];

export const PROJECT_TYPES = [
  "Residential tower",
  "Villa / townhouse",
  "Hospitality",
  "Mixed-use",
  "Commercial",
  "Educational",
  "Other",
];
