// ─────────────────────────────────────────────────────────────
// PORTFOLIO: real client work and results only.
// To add a logo or card image, drop the file in /public/work and set
// `logo` or `image` on the brand (for example image: "/work/toykoo.webp").
// ─────────────────────────────────────────────────────────────

export type Service = "Shopify Development" | "Performance Marketing" | "Lead Generation";
export type Industry =
  | "Jewellery & Luxury"
  | "Fashion"
  | "FMCG"
  | "Health & Wellness"
  | "Automotive"
  | "Real Estate"
  | "Hospitality"
  | "E-commerce";

export type Brand = {
  name: string;
  services: Service[];
  industry?: Industry;
  summary: string;
  url?: string;
  instagram?: string;
  image?: string;
  logo?: string;
  featured?: boolean;
  /** gradient used for the placeholder tile until a real image is added */
  tone: [string, string];
};

export const serviceFilters: ("All" | Service)[] = [
  "All",
  "Shopify Development",
  "Performance Marketing",
  "Lead Generation",
];

export const brands: Brand[] = [
  {
    name: "Awaken Jewels",
    services: ["Shopify Development"],
    industry: "Jewellery & Luxury",
    summary: "Shopify store for a jewellery brand, including a live gold rate page that keeps pricing transparent for shoppers.",
    url: "https://awakenjewels.com/pages/live-gold-rate",
    featured: true,
    tone: ["#1484ef", "#6a5cff"],
  },
  {
    name: "Kaalyth",
    services: ["Shopify Development"],
    industry: "Jewellery & Luxury",
    summary: "Luxury Shopify storefront for a lab-grown diamond jewellery brand selling to the US market.",
    url: "https://kaalyth.com/",
    featured: true,
    tone: ["#0a0a0a", "#1484ef"],
  },
  {
    name: "Evara",
    services: ["Shopify Development"],
    summary: "Shopify store design and development, built for a smooth path from product page to checkout.",
    url: "https://evara.me/",
    featured: true,
    tone: ["#6a5cff", "#00c2ff"],
  },
  {
    name: "Oraza",
    services: ["Shopify Development"],
    summary: "Shopify store design and development with a clean, conversion-focused storefront.",
    url: "https://oraza.in/",
    featured: true,
    tone: ["#00c2ff", "#1484ef"],
  },
  {
    name: "Toykoo",
    services: ["Performance Marketing"],
    summary: "₹6.7M+ in ad spend managed in 2025, generating ₹53.1M+ in revenue and 17,500+ purchases at a 7.91 average ROAS.",
    featured: true,
    tone: ["#1484ef", "#00c2ff"],
  },
  {
    name: "Jyoti Ayurveda",
    services: ["Lead Generation", "Performance Marketing"],
    industry: "Health & Wellness",
    summary: "3,790+ high-intent leads and 5,700+ messaging conversions from paid campaigns.",
    featured: true,
    tone: ["#0b6ad0", "#6a5cff"],
  },
  { name: "Little Bite Cookies", services: ["Performance Marketing"], industry: "FMCG", summary: "Performance marketing campaigns.", tone: ["#6a5cff", "#1484ef"] },
  { name: "Expert Netting Solution", services: ["Performance Marketing"], summary: "Performance marketing campaigns.", tone: ["#00c2ff", "#6a5cff"] },
  { name: "Radhe Fashion", services: ["Performance Marketing"], industry: "Fashion", summary: "Performance marketing campaigns for a Surat fashion label.", tone: ["#1484ef", "#6a5cff"] },
  { name: "Matra Diamond", services: ["Performance Marketing"], industry: "Jewellery & Luxury", summary: "Performance marketing campaigns.", tone: ["#0a0a0a", "#6a5cff"] },
  { name: "Dope Jewel", services: ["Performance Marketing"], industry: "Jewellery & Luxury", summary: "Performance marketing campaigns.", tone: ["#6a5cff", "#00c2ff"] },
  { name: "Rajdeep Hero", services: ["Performance Marketing"], industry: "Automotive", summary: "Performance marketing campaigns.", tone: ["#0b6ad0", "#00c2ff"] },
  { name: "Shivay Hero", services: ["Performance Marketing"], industry: "Automotive", summary: "Performance marketing campaigns.", tone: ["#1484ef", "#0a0a0a"] },
  { name: "Suman Buildcon", services: ["Performance Marketing"], industry: "Real Estate", summary: "Performance marketing campaigns.", tone: ["#6a5cff", "#0b6ad0"] },
  { name: "Bansari Resort & Banquet", services: ["Performance Marketing"], industry: "Hospitality", summary: "Performance marketing campaigns.", tone: ["#00c2ff", "#1484ef"] },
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
