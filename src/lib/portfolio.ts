// ─────────────────────────────────────────────────────────────
// PORTFOLIO: real client work and results only.
// To add a logo or card image, drop the file in /public/work and set
// `logo` or `image` on the brand (for example image: "/work/toykoo.webp").
// Set `instagram` to the brand's IG URL to show a clickable Instagram icon.
// ─────────────────────────────────────────────────────────────


export type Brand = {
  name: string;
  url?: string;
  instagram?: string;
  image?: string;
  logo?: string;
  featured?: boolean;
  /** gradient used for the placeholder tile until a real image is added */
  tone: [string, string];
};

export const brands: Brand[] = [
  {
    name: "Awaken Jewels",
    url: "https://awakenjewels.com/pages/live-gold-rate",
    featured: true,
    tone: ["#1484ef", "#6a5cff"],
  },
  {
    name: "Kaalyth",
    url: "https://kaalyth.com/",
    featured: true,
    tone: ["#0a0a0a", "#1484ef"],
  },
  {
    name: "Evara",
    url: "https://evara.me/",
    featured: true,
    tone: ["#6a5cff", "#00c2ff"],
  },
  {
    name: "Oraza",
    url: "https://oraza.in/",
    featured: true,
    tone: ["#00c2ff", "#1484ef"],
  },
  {
    name: "Toykoo",
    featured: true,
    tone: ["#1484ef", "#00c2ff"],
  },
  {
    name: "Jyoti Ayurveda",
    featured: true,
    tone: ["#0b6ad0", "#6a5cff"],
  },
  { name: "Little Bite", tone: ["#6a5cff", "#1484ef"] },
  { name: "Expert Netting Solution", tone: ["#00c2ff", "#6a5cff"] },
  { name: "Radhe Fashion Surat", tone: ["#1484ef", "#6a5cff"] },
  { name: "Matra Diamond", tone: ["#0a0a0a", "#6a5cff"] },
  { name: "Dope Jewel", tone: ["#6a5cff", "#00c2ff"] },
  { name: "Rajdeep Hero", tone: ["#0b6ad0", "#00c2ff"] },
  { name: "Shivay Hero", tone: ["#1484ef", "#0a0a0a"] },
  { name: "Suman Buildcon", tone: ["#6a5cff", "#0b6ad0"] },
  { name: "Bansari Resort & Banquet", tone: ["#00c2ff", "#1484ef"] },
  { name: "Cleon Smart", tone: ["#1484ef", "#6a5cff"] },
  { name: "OgScale", tone: ["#0a0a0a", "#00c2ff"] },
];

export const sectors = ["FMCG", "Luxury Retail", "Fashion", "Automotive", "Real Estate", "Hospitality"];

export const caseStudies = [
  {
    brand: "Toykoo",
    tag: "Performance Marketing · 2025",
    headline: "Scale with profitability",
    text: "Campaigns run with a strict focus on profitable, aggressive growth.",
    stats: [
      { value: 6.7, prefix: "₹", suffix: "M+", decimals: 1, label: "Ad spend managed" },
      { value: 53.1, prefix: "₹", suffix: "M+", decimals: 1, label: "Revenue generated" },
      { value: 17500, suffix: "+", decimals: 0, label: "Purchases" },
      { value: 7.91, suffix: "x", decimals: 2, label: "Average ROAS" },
    ],
  },
  {
    brand: "Jyoti Ayurveda",
    tag: "Lead Generation",
    headline: "High-intent leads that convert",
    text: "Premium leads cost more, and they are worth it: they drive the highest rate of actual client conversions.",
    stats: [
      { value: 3790, suffix: "+", decimals: 0, label: "Leads generated" },
      { value: 5700, suffix: "+", decimals: 0, label: "Messaging conversions" },
    ],
  },
];

export const headlineStats = [
  { value: 53.1, prefix: "₹", suffix: "M+", decimals: 1, label: "Revenue generated for Toykoo in 2025" },
  { value: 7.91, suffix: "x", decimals: 2, label: "Average ROAS on Toykoo campaigns" },
  { value: 17500, suffix: "+", decimals: 0, label: "Purchases driven for Toykoo" },
  { value: 3790, suffix: "+", decimals: 0, label: "Leads generated for Jyoti Ayurveda" },
];
