// ─────────────────────────────────────────────────────────────
// PORTFOLIO: real client work and results only.
// Logos live in /public/work/logos. Set `instagram` or `url` to make a
// brand clickable. Categories are industries only; never list services per client.
// ─────────────────────────────────────────────────────────────


export type Category =
  | "Jewellery & Luxury"
  | "Fashion & Apparel"
  | "Food & FMCG"
  | "Fragrances"
  | "Oral Care"
  | "Toys & Collectibles"
  | "Automotive"
  | "Real Estate"
  | "Hospitality & Dining"
  | "Health & Wellness"
  | "Professional Services";


export type Brand = {
  name: string;
  category: Category;
  logo?: string;
  /** "badge" logos come with their own background and are shown as a rounded tile */
  logoStyle?: "word" | "badge" | "dark";
  url?: string;
  instagram?: string;
  featured?: boolean;
};

const L = (f: string) => `/work/logos/${f}`;

export const brands: Brand[] = [
  { name: "Toykoo", category: "Toys & Collectibles", logo: L("toykoo.webp"), instagram: "https://www.instagram.com/toykoo.in/", featured: true },
  { name: "Jyoti Ayurveda", category: "Health & Wellness", logo: L("jyoti-ayurveda.webp"), instagram: "https://www.instagram.com/jyoti._ayurveda/", featured: true },
  { name: "Awaken Jewels", category: "Jewellery & Luxury", logo: L("awaken-jewels.webp"), url: "https://awakenjewels.com/pages/live-gold-rate", instagram: "https://www.instagram.com/awakenjewelsofficial/", featured: true },
  { name: "Kaalyth", category: "Jewellery & Luxury", logo: L("kaalyth.webp"), url: "https://kaalyth.com/", featured: true },
  { name: "Mantra Diamond", category: "Jewellery & Luxury", logo: L("mantra-diamond.webp"), logoStyle: "badge", instagram: "https://www.instagram.com/mantradiamond_jewelry/" },
  { name: "Dope Jewels", category: "Jewellery & Luxury", logo: L("dope-jewels.webp"), instagram: "https://www.instagram.com/dope.jewells/" },
  { name: "Evara", category: "Fashion & Apparel", logo: L("evara.svg"), url: "https://evara.me/", featured: true },
  { name: "Oraza", category: "Oral Care", logo: L("oraza.webp"), url: "https://oraza.in/", instagram: "https://www.instagram.com/orazaworld/", featured: true },
  { name: "The Maxim Paris", category: "Fragrances", logo: L("maximparis.webp"), logoStyle: "dark", url: "https://themaximparis.com/" },
  { name: "Perfumwala", category: "Fragrances", logo: L("perfumwala.webp"), logoStyle: "badge", instagram: "https://www.instagram.com/perfumwala.co/" },
  { name: "Cleon Smart", category: "Oral Care", logo: L("cleon.webp") },
  { name: "Radhe Fashion Surat", category: "Fashion & Apparel", logo: L("radhe-fashion.webp"), logoStyle: "badge", instagram: "https://www.instagram.com/radhe_fashion_05/" },
  { name: "Kalatmak Ethnic", category: "Fashion & Apparel", logo: L("kalatmak.webp"), instagram: "https://www.instagram.com/kalatmak_ethnic/" },
  { name: "Little Bite", category: "Food & FMCG", logo: L("little-bite.webp"), logoStyle: "badge", instagram: "https://www.instagram.com/littlebite.cookies/" },
  { name: "Jalpooree", category: "Food & FMCG", logo: L("jalpooree.webp"), instagram: "https://www.instagram.com/jalpooree/" },
  { name: "Shivay Hero", category: "Automotive", logo: L("shivay-hero.webp"), instagram: "https://www.instagram.com/shivayhero_surat/" },
  { name: "Rajdeep Hero", category: "Automotive", logo: L("rajdeep-hero.webp"), instagram: "https://www.instagram.com/rajdeepheroahmedabad/" },
  { name: "Suman Buildcon", category: "Real Estate", logo: L("suman-buildcon.webp"), logoStyle: "badge", instagram: "https://www.instagram.com/sumanbuildconofficial/" },
  { name: "Bansari Resort & Banquet", category: "Hospitality & Dining", logo: L("bansari.webp"), instagram: "https://www.instagram.com/bansari_resort_banquet/" },
  { name: "Expert Netting Solution", category: "Professional Services", logo: L("expert-netting.webp"), logoStyle: "badge", instagram: "https://www.instagram.com/expertnetting_official/" },
  { name: "OgScale", category: "Toys & Collectibles", logo: L("ogscale.webp"), instagram: "https://www.instagram.com/ogscale_india/" },
];

export const categories: { name: Category; blurb: string }[] = [
  { name: "Jewellery & Luxury", blurb: "Premium jewellery houses where trust, craftsmanship and storytelling drive the sale." },
  { name: "Fashion & Apparel", blurb: "Labels and ethnic-wear brands with collections, drops and festive campaigns that move stock." },
  { name: "Food & FMCG", blurb: "Consumer food brands built into names shoppers recognise and ask for." },
  { name: "Fragrances", blurb: "Perfume brands where premium positioning and sensory storytelling sell." },
  { name: "Oral Care", blurb: "Premium and electric toothbrush brands bringing a modern edge to everyday oral care." },
  { name: "Toys & Collectibles", blurb: "Toy and collectible brands scaling online with performance at the core." },
  { name: "Automotive", blurb: "Two-wheeler dealerships generating test rides, enquiries and showroom footfall." },
  { name: "Real Estate", blurb: "Developers that need qualified site visits and serious buyers, not just clicks." },
  { name: "Hospitality & Dining", blurb: "Resorts, farms and restaurants filling dates for stays, dining and events." },
  { name: "Health & Wellness", blurb: "Ayurveda and wellness brands earning high-intent enquiries that convert." },
  { name: "Professional Services", blurb: "Service businesses that grow on qualified leads, calls and credibility." },
];

export const nextIndustries = [
  "Education & Coaching",
  "Clinics & Healthcare",
  "SaaS & Technology",
  "Travel & Tourism",
  "Interior & Furniture",
  "Electronics & Gadgets",
  "Beauty & Salons",
  "Restaurants & Cafes",
];

export const sectors = ["FMCG", "Luxury Retail", "Fashion", "Automobile", "Real Estate", "Hospitality"];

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
