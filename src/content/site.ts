/**
 * Single source of truth for all site copy.
 * Edit content here — components stay presentation-only.
 */

export const profile = {
  name: "Abdullah Al Nur",
  firstName: "Abdullah",
  role: "Senior Product Designer",
  experienceYears: 5,
  location: "Dhaka, Bangladesh",
  timezone: "Asia/Dhaka",
  email: "abdullah.uiux@gmail.com",
  copyrightYear: 2026,
  company: { name: "AdsFixter", url: "https://adsfixter.com/" },
  availability: "Available for new projects — Q1 2027",
  portrait: "/images/abdullah.png",
  intro:
    "I design digital products that are simple to use, delightful to touch, and built to move business metrics — from zero-to-one MVPs to design systems at scale.",
  bio: [
    "I'm a senior product designer with 5 years of experience turning complex problems into calm, intuitive products. I've partnered with founders, product teams, and engineers across fintech, SaaS, and healthcare.",
    "My work sits at the intersection of strategy, interaction, and systems thinking — I care about the why as much as the pixels, and I ship work that engineers love to build.",
  ],
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Dribbble", href: "https://dribbble.com/abdulla_uiux" },
    { label: "Behance", href: "https://www.behance.net/" },
    { label: "X / Twitter", href: "https://x.com/" },
  ],
} as const;

export const navItems = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "process", label: "Process" },
  { id: "testimonials", label: "Reviews" },
  { id: "contact", label: "Contact" },
] as const;

export const stats = [
  { value: 5, suffix: "+", label: "Years designing products" },
  { value: 60, suffix: "+", label: "Products shipped" },
  { value: 35, suffix: "+", label: "Teams & founders served" },
  { value: 12, suffix: "", label: "Countries reached" },
] as const;

/** Official logos pulled from each live site (see public/brand/products). */
export const brands = {
  adsfixter: { name: "AdsFixter", ratio: 219 / 32, logo: "/brand/products/adsfixter-logo.svg", logoDark: "/brand/products/adsfixter-logo-white.svg", mark: "/brand/products/adsfixter-mark.svg" },
  sitebari: { name: "SiteBari", ratio: 300 / 69, logo: "/brand/products/sitebari-logo.png", logoDark: "/brand/products/sitebari-logo-white.png", mark: "/brand/products/sitebari-mark.png" },
  syncbari: { name: "SyncBari", ratio: 171 / 32, logo: "/brand/products/syncbari-logo.svg", logoDark: "/brand/products/syncbari-logo-white.svg", mark: "/brand/products/syncbari-mark.svg" },
  metabari: { name: "MetaBari", ratio: 153.9 / 32, logo: "/brand/products/metabari-logo.svg", logoDark: "/brand/products/metabari-logo-white.svg", mark: "/brand/products/metabari-mark.svg" },
  mailbari: { name: "MailBari", ratio: 800 / 141, logo: "/brand/products/mailbari-logo.svg", logoDark: "/brand/products/mailbari-logo-white.svg", mark: "/brand/products/mailbari-mark.svg" },
} as const;
export type BrandSlug = keyof typeof brands;

export const clients: readonly BrandSlug[] = ["adsfixter", "sitebari", "syncbari", "metabari", "mailbari"];

export const services = [
  {
    no: "01",
    title: "Product Design",
    summary:
      "End-to-end design for web and mobile products — from first sketch to pixel-perfect handoff.",
    deliverables: ["User flows", "Wireframes", "High-fidelity UI", "Dev handoff"],
  },
  {
    no: "02",
    title: "UX Research & Strategy",
    summary:
      "Interviews, audits, and data-informed insight that de-risk decisions before a single pixel is drawn.",
    deliverables: ["User interviews", "UX audits", "Journey maps", "Roadmapping"],
  },
  {
    no: "03",
    title: "Design Systems",
    summary:
      "Scalable, token-driven component libraries that keep teams fast and products consistent.",
    deliverables: ["Design tokens", "Component library", "Documentation", "Governance"],
  },
  {
    no: "04",
    title: "Prototyping & Motion",
    summary:
      "Interactive prototypes and purposeful motion that validate ideas and make products feel alive.",
    deliverables: ["Clickable prototypes", "Micro-interactions", "Motion specs", "Usability tests"],
  },
] as const;

export type Work = {
  slug: BrandSlug;
  name: string;
  url: string;
  domain: string;
  category: string;
  /** Hero headline as written on the live product. */
  tagline: string;
  summary: string;
  role: string;
  scope: readonly string[];
  features: readonly string[];
  /** Only figures the product itself publishes. */
  stat?: { value: string; label: string };
  /** Full-page capture of the live site (1440 × 4200). */
  shot: string;
};

export const works: readonly Work[] = [
  {
    slug: "sitebari",
    name: "SiteBari",
    url: "https://sitebari.com/",
    domain: "sitebari.com",
    category: "eCommerce Platform",
    tagline: "Create your store. Automate your growth.",
    summary:
      "An all-in-one eCommerce platform for merchants — store setup, products, orders, customers, analytics and landing pages, with local payments and courier sync built in.",
    role: "Senior Product Designer",
    scope: ["Product strategy", "Merchant dashboard", "Store builder", "Design system"],
    features: ["bKash & Nagad payments", "Pathao / Steadfast courier sync", "Real-time sales reports", "Landing page builder"],
    stat: { value: "1.6K+", label: "stores launched" },
    shot: "/images/work/sitebari-full.jpg",
  },
  {
    slug: "syncbari",
    name: "SyncBari",
    url: "https://syncbari.com/",
    domain: "syncbari.com",
    category: "Agency Operating System",
    tagline: "The operating system for modern agencies.",
    summary:
      "One workspace for agencies to run clients, projects, team, invoices, payments and support — anchored by a unified inbox that pulls every conversation into one place.",
    role: "Senior Product Designer",
    scope: ["Information architecture", "Unified inbox", "CRM & projects", "Interaction design"],
    features: ["Unified multi-channel inbox", "CRM & client management", "Projects & tasks", "Invoices & payments"],
    stat: { value: "20+", label: "agencies onboard" },
    shot: "/images/work/syncbari-full.jpg",
  },
  {
    slug: "metabari",
    name: "MetaBari",
    url: "https://metabari.com/",
    domain: "metabari.com",
    category: "Ad Agency CRM",
    tagline: "Manage smarter, scale faster.",
    summary:
      "A CRM for agencies that run ads for clients — track spend, manage Meta, Google and TikTok ad accounts, automate top-ups and keep client wallets and billing in one dashboard.",
    role: "Senior Product Designer",
    scope: ["Workflow design", "Data-dense dashboards", "Client portal", "Automation UX"],
    features: ["Automated top-ups", "Approval workflows", "Client wallets & billing", "AI creative pre-check"],
    stat: { value: "3", label: "ad platforms unified" },
    shot: "/images/work/metabari-full.jpg",
  },
  {
    slug: "mailbari",
    name: "MailBari",
    url: "https://mailbari.com/",
    domain: "mailbari.com",
    category: "Business Email Platform",
    tagline: "Business email for modern teams.",
    summary:
      "Secure, professional email hosting on your own domain — a clean webmail experience with spam protection, encryption and daily backups for growing businesses.",
    role: "Senior Product Designer",
    scope: ["Webmail UI", "Onboarding", "Marketing site", "Visual identity"],
    features: ["Custom-domain email", "Spam & threat protection", "End-to-end encryption", "Daily backups"],
    stat: { value: "99.9%", label: "uptime" },
    shot: "/images/work/mailbari-full.jpg",
  },
];

export const dribbbleUrl = "https://dribbble.com/abdulla_uiux";

export const shotCategories = ["All", "Dashboard", "Web", "Mobile"] as const;
export type ShotCategory = (typeof shotCategories)[number];

/** Curated from dribbble.com/abdulla_uiux — images stored locally (1600px). */
export const shots: ReadonlyArray<{
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<ShotCategory, "All">;
  image: string;
  width: number;
  height: number;
  href: string;
}> = [
  { slug: "nexflow-analytics", title: "Nexflow", subtitle: "Dark mode analytics dashboard", category: "Dashboard", image: "/images/shots/nexflow-analytics.jpg", width: 1600, height: 1200, href: "https://dribbble.com/shots/27001457-Nexflow-Dark-Mode-Analytics-Dashboard" },
  { slug: "mental-health", title: "Mental Health", subtitle: "AI-assisted wellbeing app", category: "Mobile", image: "/images/shots/mental-health.jpg", width: 1600, height: 1200, href: "https://dribbble.com/shots/24892051-Mental-Health-App" },
  { slug: "fintech-landing", title: "FinTech", subtitle: "Landing page & dashboard", category: "Web", image: "/images/shots/fintech-landing.jpg", width: 1600, height: 1600, href: "https://dribbble.com/shots/26993462-FinTech-Landing-Page-Dashboard-UI" },
  { slug: "ai-advisor", title: "AI Advisor", subtitle: "SaaS · ChatGPT integration", category: "Dashboard", image: "/images/shots/ai-advisor.jpg", width: 1600, height: 1200, href: "https://dribbble.com/shots/27001497-AI-Advisor-SaaS-ChatGPT-Integration" },
  { slug: "finance-app", title: "Finance", subtitle: "Mobile banking app", category: "Mobile", image: "/images/shots/finance-app.jpg", width: 1600, height: 1202, href: "https://dribbble.com/shots/21807549-Finance-Mobile-App" },
  { slug: "foodly", title: "Foodly", subtitle: "Restaurant website", category: "Web", image: "/images/shots/foodly.jpg", width: 1600, height: 1200, href: "https://dribbble.com/shots/26832736-Foodly-Food-Website" },
  { slug: "music-revenue", title: "Music Artist", subtitle: "Sales & revenue dashboard", category: "Dashboard", image: "/images/shots/music-revenue.jpg", width: 1600, height: 1280, href: "https://dribbble.com/shots/26993474-Music-Artist-Sales-Revenue-Dashboard" },
  { slug: "event-app", title: "Event Management", subtitle: "Social events app", category: "Mobile", image: "/images/shots/event-app.jpg", width: 1600, height: 1200, href: "https://dribbble.com/shots/22375806-Event-Management-App" },
  { slug: "ai-robotics", title: "AI Robotics", subtitle: "Product website", category: "Web", image: "/images/shots/ai-robotics.jpg", width: 1600, height: 1200, href: "https://dribbble.com/shots/21786330-Ai-Robotics-website-design" },
  { slug: "nexflow-campaigns", title: "Nexflow", subtitle: "Campaign management", category: "Dashboard", image: "/images/shots/nexflow-campaigns.jpg", width: 1600, height: 1200, href: "https://dribbble.com/shots/26994689-Nexflow-Campaign-Management-Dashboard" },
  { slug: "real-estate", title: "Opulence", subtitle: "Real estate app", category: "Mobile", image: "/images/shots/real-estate.jpg", width: 1600, height: 1202, href: "https://dribbble.com/shots/21690109-Real-state-app-design" },
  { slug: "nft-landing", title: "Busco", subtitle: "NFT marketplace landing", category: "Web", image: "/images/shots/nft-landing.jpg", width: 1600, height: 1200, href: "https://dribbble.com/shots/23537719-NFT-Landing-Page" },
];

export const process = [
  {
    no: "01",
    title: "Discover",
    body: "I dig into the business, the users, and the data. Stakeholder workshops, interviews and audits uncover what really needs solving.",
    outputs: ["Research synthesis", "Problem framing", "Success metrics"],
  },
  {
    no: "02",
    title: "Define",
    body: "Insights become direction. I map journeys and information architecture, then align the team on a clear, testable strategy.",
    outputs: ["User journeys", "IA & flows", "Product strategy"],
  },
  {
    no: "03",
    title: "Design",
    body: "Rapid iteration from low-fi to high-fi, validated with real users at every step. Interaction and motion are designed, not decorated.",
    outputs: ["Wireframes", "UI & prototypes", "Usability testing"],
  },
  {
    no: "04",
    title: "Deliver",
    body: "Tight collaboration with engineering: specs, tokens, QA and post-launch measurement — so what ships matches what was designed.",
    outputs: ["Dev handoff", "Design QA", "Impact review"],
  },
] as const;

export const experience: ReadonlyArray<{
  period: string;
  role: string;
  company: string;
  url?: string;
  brand?: BrandSlug;
  current?: boolean;
  body: string;
  tags: readonly string[];
}> = [
  {
    period: "2024 — Present",
    role: "Senior Product Designer",
    company: "AdsFixter",
    url: "https://adsfixter.com/",
    brand: "adsfixter",
    current: true,
    body: "Leading product design across AdsFixter's SaaS suite — SiteBari, SyncBari, MetaBari and MailBari — from research and flows to a shared design system.",
    tags: ["SaaS suite", "Design system", "Design lead"],
  },
  {
    period: "2022 — 2024",
    role: "Product Designer",
    company: "Brightloop",
    body: "Owned the end-to-end experience of a B2B analytics platform used by 1,200+ companies.",
    tags: ["B2B", "Analytics", "UX research"],
  },
  {
    period: "2021 — 2022",
    role: "UI/UX Designer",
    company: "Pixelcraft Studio",
    body: "Designed websites and mobile apps for startups across health, education and e-commerce.",
    tags: ["Web", "Mobile", "Startups"],
  },
];

export const toolkit = [
  "Figma",
  "FigJam",
  "Framer",
  "Protopie",
  "Webflow",
  "Notion",
  "Maze",
  "Jitter",
  "Spline",
  "Linear",
] as const;

/** Placeholder reviews & portraits (randomuser.me) — replace with real client quotes and photos before launch. */
export const testimonials = [
  {
    title: "Activation up 38% in one quarter",
    quote: "He doesn't just design screens — he shapes the product. His onboarding redesign paid off fast.",
    name: "Sarah Mitchell",
    role: "VP of Product",
    company: "Fintra",
    avatar: "/images/avatars/women-44.jpg",
  },
  {
    title: "Specs engineers actually love",
    quote: "Immaculate handoff and a design system that cut our UI build time in half.",
    name: "Daniel Okafor",
    role: "Engineering Lead",
    company: "Pulse Analytics",
    avatar: "/images/avatars/men-32.jpg",
  },
  {
    title: "Calm, clarity and real speed",
    quote: "Research-led and incredibly thoughtful. He brought order to a chaotic roadmap.",
    name: "Emma Larsen",
    role: "Founder & CEO",
    company: "Medibook",
    avatar: "/images/avatars/women-68.jpg",
  },
  {
    title: "Like adding a co-founder",
    quote: "Abdullah owns outcomes, not just deliverables. A genuinely senior design partner.",
    name: "Ryan Chen",
    role: "Head of Design",
    company: "Orbit",
    avatar: "/images/avatars/men-75.jpg",
  },
] as const;

export const faqs = [
  {
    q: "What kind of projects do you take on?",
    a: "Mostly product work — SaaS platforms, fintech and mobile apps, plus design systems. I'm at my best on products where UX directly drives business outcomes.",
  },
  {
    q: "How do engagements usually work?",
    a: "Either a fixed-scope project (e.g. an MVP or redesign) or a monthly retainer where I embed with your team. We start with a short discovery call to find the right fit.",
  },
  {
    q: "What does a typical timeline look like?",
    a: "A focused MVP takes 4–8 weeks. Larger redesigns and design systems run 2–4 months. You'll get a clear plan with milestones before we begin.",
  },
  {
    q: "Do you work with developers?",
    a: "Always. I design with implementation in mind, deliver token-based specs, and stay involved through QA so the shipped product matches the design.",
  },
  {
    q: "Can you work across time zones?",
    a: "Yes — I've worked with teams across 12 countries. I keep a generous overlap window with US and EU hours and communicate async-first.",
  },
  {
    q: "How do we get started?",
    a: "Send a message through the form below with a few lines about your project. I reply within 24 hours with next steps.",
  },
] as const;

export const insights = [
  {
    title: "Designing for trust in fintech onboarding",
    category: "Product Design",
    date: "Nov 2026",
    readTime: "6 min read",
  },
  {
    title: "Design tokens: the contract between design and code",
    category: "Design Systems",
    date: "Oct 2026",
    readTime: "8 min read",
  },
  {
    title: "Motion with purpose: when animation earns its place",
    category: "Interaction",
    date: "Sep 2026",
    readTime: "5 min read",
  },
] as const;
