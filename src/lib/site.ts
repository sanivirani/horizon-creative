// ─────────────────────────────────────────────────────────────
// SITE CONTENT: edit text, services, FAQs and contact details here.
// The page reads everything from this file, so you rarely need to
// touch the components.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Horizon Creative",
  url: "https://horizoncreative.in",
  email: "info@horizoncreative.in",
  phoneDisplay: "+91 96014 78973",
  phoneE164: "+919601478973",
  whatsappText: "Hi Horizon Creative, I'd like a free growth audit for my business.",
  instagram: "https://www.instagram.com/the_horizoncreative/",
  facebook: "https://www.facebook.com/profile.php?id=61595931736133",
  linkedin: "https://www.linkedin.com/company/114414210/",
  location: "Gujarat, India",
  title: "Horizon Creative | Digital Marketing, Websites & Ads Agency in India",
  description:
    "Horizon Creative is a digital marketing agency from Gujarat, India. We build brands, websites and Shopify stores, run Meta and Google Ads, and create social media, video and design that bring you customers. Get a free growth audit.",
};

export const whatsappLink = `https://wa.me/${site.phoneE164.replace("+", "")}?text=${encodeURIComponent(site.whatsappText)}`;

export const emailLink = `mailto:${site.email}?subject=${encodeURIComponent("Project inquiry from horizoncreative.in")}&body=${encodeURIComponent("Hi Horizon Creative,\n\nBusiness name:\nWebsite / Instagram:\nWhat I need help with:\n\nThanks!")}`;

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Results", href: "#results" },
  { label: "Industries", href: "#industries" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
];

export const services = [
  {
    title: "Branding",
    image: "/img/branding.webp",
    text: "Logo, colours, type and a clear voice, so people recognise you and remember you.",
    points: ["Logo & identity", "Brand guidelines", "Packaging & print"],
  },
  {
    title: "Websites & E-commerce",
    image: "/img/websites.webp",
    text: "Fast websites and Shopify stores that are built to turn visitors into enquiries and orders.",
    points: ["Shopify stores", "Business websites", "Landing pages"],
  },
  {
    title: "Meta & Google Ads",
    image: "/img/ads.webp",
    text: "Paid campaigns with proper tracking, so every rupee or dollar you spend is measured.",
    points: ["Meta (Facebook & Instagram) Ads", "Google Search & Shopping", "Tracking & reporting"],
  },
  {
    title: "Social Media",
    image: "/img/social.webp",
    text: "A steady, on-brand feed that builds trust and keeps your business in front of buyers.",
    points: ["Content calendar", "Posts, stories & reels", "Page management"],
  },
  {
    title: "Video & Reels",
    image: "/img/video.webp",
    text: "Short videos and reels that stop the scroll and explain what you sell in seconds.",
    points: ["Reels & shorts", "Product videos", "Ad creatives"],
  },
  {
    title: "Graphic Design",
    image: "/img/design.webp",
    text: "Posts, banners, brochures and ad creatives that look like they belong to one brand.",
    points: ["Social creatives", "Ad banners", "Brochures & catalogues"],
  },
];

export const auditIncludes = [
  {
    title: "Website or store check",
    text: "Speed, mobile experience, trust signals and the path from visitor to enquiry or sale.",
  },
  {
    title: "Social media review",
    text: "How your profile, content and posting rhythm look to a new customer.",
  },
  {
    title: "Ads & tracking check",
    text: "Whether your ads and tracking are set up to show what is actually working.",
  },
  {
    title: "Three clear next steps",
    text: "The three changes that would make the biggest difference first. Yours to keep, no obligation.",
  },
];

export const process = [
  { step: "01", title: "Audit", text: "We look at your website, social media and ads, and find what is holding growth back." },
  { step: "02", title: "Plan", text: "You get a simple plan with priorities, timelines and a fixed quote." },
  { step: "03", title: "Build", text: "We design, build and launch: brand, website, content or campaigns." },
  { step: "04", title: "Grow", text: "We track results, report in plain language and keep improving month on month." },
];

export const reasons = [
  { title: "One team for everything", text: "Brand, website, content and ads under one roof, so nothing gets lost between agencies." },
  { title: "You talk to the people doing the work", text: "No layers of account managers. Direct WhatsApp and email with the team building your project." },
  { title: "Built for any business", text: "Retail and D2C brands, local businesses, service companies and B2B, in India and abroad." },
  { title: "Clear numbers", text: "We set up tracking first and report on enquiries, sales and cost, not just likes." },
];

export const faqs = [
  {
    q: "What is the free growth audit?",
    a: "A review of your website or store, social media and ads. Send us your website or Instagram link on WhatsApp or email, and we send back our findings and the three changes we would make first. It is free and there is no obligation to work with us.",
  },
  {
    q: "What kind of businesses do you work with?",
    a: "All kinds: D2C and e-commerce brands, retail stores, local service businesses, manufacturers and B2B companies. If you sell something and want more customers online, we can help.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. We work with businesses in India and internationally, and we are happy to work across time zones over WhatsApp, email and video calls.",
  },
  {
    q: "Can you build a Shopify store?",
    a: "Yes. Shopify stores are one of our core services, from theme setup and custom Liquid work to payments, shipping and launch.",
  },
  {
    q: "How much do your services cost?",
    a: "It depends on what you need. After the audit we send a fixed quote for a project or a monthly plan, so you know the cost before we start.",
  },
  {
    q: "How soon will I hear back?",
    a: "Message us on WhatsApp or email. We usually reply within one working day.",
  },
];

export const industries = [
  { title: "D2C & e-commerce brands", text: "Shopify stores, product content and ads that turn browsers into buyers.", image: "/img/laptopstore.webp" },
  { title: "Retail & local businesses", text: "Get found nearby, look trustworthy online and bring people through the door.", image: "/img/storefront.webp" },
  { title: "Service & B2B companies", text: "A sharp brand and website that win enquiries and make sales calls easier.", image: "/img/team.webp" },
  { title: "New businesses & startups", text: "Launch with a brand, website and social presence that look established from day one.", image: "/img/piggy.webp" },
];

export const heroChips = ["Shopify", "Meta Ads", "Google Ads", "Reels", "Branding", "SEO"];
