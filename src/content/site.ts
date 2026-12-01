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
  email: "hello@abdullahalnur.com",
  copyrightYear: 2026,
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
    { label: "Dribbble", href: "https://dribbble.com/" },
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

export const clients = [
  "Northwind",
  "Fintra",
  "Brightloop",
  "Medibook",
  "Orbit",
  "Lumen",
  "Kinetic",
  "Vertex",
  "Hyperion",
] as const;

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

export type WorkVisual = "fintech" | "dashboard" | "health" | "system";

export const workCategories = ["All", "Fintech", "SaaS", "Mobile", "Design System"] as const;
export type WorkCategory = (typeof workCategories)[number];

export const works: ReadonlyArray<{
  slug: string;
  title: string;
  client: string;
  category: Exclude<WorkCategory, "All">;
  year: number;
  role: string;
  summary: string;
  metric: { value: string; label: string };
  visual: WorkVisual;
}> = [
  {
    slug: "fintra",
    title: "Banking, rebuilt for the next 2M users",
    client: "Fintra",
    category: "Fintech",
    year: 2026,
    role: "Lead Product Designer",
    summary: "Redesigned onboarding and money movement for a fast-growing neobank.",
    metric: { value: "+38%", label: "activation rate" },
    visual: "fintech",
  },
  {
    slug: "pulse",
    title: "Analytics that answer questions, not raise them",
    client: "Pulse Analytics",
    category: "SaaS",
    year: 2025,
    role: "Senior Product Designer",
    summary: "A B2B dashboard rethought around jobs-to-be-done and progressive disclosure.",
    metric: { value: "−42%", label: "time to insight" },
    visual: "dashboard",
  },
  {
    slug: "medibook",
    title: "Booking care in under 60 seconds",
    client: "Medibook",
    category: "Mobile",
    year: 2024,
    role: "Product Designer",
    summary: "A patient-first booking app for a network of 300+ clinics.",
    metric: { value: "4.8★", label: "App Store rating" },
    visual: "health",
  },
  {
    slug: "orbit",
    title: "One system, six products, zero drift",
    client: "Orbit DS",
    category: "Design System",
    year: 2024,
    role: "Design Systems Lead",
    summary: "A token-driven system unifying a multi-product SaaS suite.",
    metric: { value: "120+", label: "components shipped" },
    visual: "system",
  },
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

export const experience = [
  {
    period: "2024 — Present",
    role: "Senior Product Designer",
    company: "Northwind Labs",
    body: "Leading design for a fintech product suite. Built the design system and mentor a team of 4 designers.",
  },
  {
    period: "2022 — 2024",
    role: "Product Designer",
    company: "Brightloop",
    body: "Owned the end-to-end experience of a B2B analytics platform used by 1,200+ companies.",
  },
  {
    period: "2021 — 2022",
    role: "UI/UX Designer",
    company: "Pixelcraft Studio",
    body: "Designed websites and mobile apps for startups across health, education and e-commerce.",
  },
] as const;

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

export const testimonials = [
  {
    quote:
      "Abdullah doesn't just design screens — he shapes the product. Our activation jumped 38% within a quarter of shipping his onboarding redesign.",
    name: "Sarah Mitchell",
    role: "VP of Product",
    company: "Fintra",
    initials: "SM",
  },
  {
    quote:
      "The rare designer who thinks like an engineer. His specs are immaculate and the design system he built cut our UI build time in half.",
    name: "Daniel Okafor",
    role: "Engineering Lead",
    company: "Pulse Analytics",
    initials: "DO",
  },
  {
    quote:
      "He brought calm and clarity to a chaotic roadmap. Research-led, fast, and incredibly thoughtful about every detail.",
    name: "Emma Larsen",
    role: "Founder & CEO",
    company: "Medibook",
    initials: "EL",
  },
  {
    quote:
      "Working with Abdullah felt like adding a co-founder to the team. He owned outcomes, not just deliverables.",
    name: "Ryan Chen",
    role: "Head of Design",
    company: "Orbit",
    initials: "RC",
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
