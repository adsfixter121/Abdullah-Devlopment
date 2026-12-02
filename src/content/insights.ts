/**
 * Long-form writing for the Insights section and /insights/[slug].
 * Content only — components stay presentation-only.
 */

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: readonly string[] }
  | { type: "ol"; items: readonly string[] }
  | { type: "callout"; title: string; items: readonly string[] };

export type Article = {
  slug: string;
  title: string;
  /** Used for meta description, OG and the article lede. */
  description: string;
  category: string;
  /** ISO date (YYYY-MM-DD). */
  publishedAt: string;
  body: readonly ArticleBlock[];
};

export const articles: readonly Article[] = [
  {
    slug: "designing-for-trust-in-fintech-onboarding",
    title: "Designing for trust in fintech onboarding",
    description:
      "People hand a financial product their identity and their money before it has earned either. Here's how I design onboarding that earns trust step by step instead of asking for it up front.",
    category: "Product Design",
    publishedAt: "2026-11-12",
    body: [
      {
        type: "p",
        text: "Fintech onboarding is a strange negotiation. In the first five minutes, a product asks people for their legal name, a photo of their ID, sometimes their face, and eventually their money — before it has done a single useful thing for them. Every other product category gets to earn trust through use. Financial products have to borrow it up front and then pay it back.",
      },
      {
        type: "p",
        text: "That reframing changes how I approach the work. Onboarding is not a form to be shortened; it's a sequence of small promises the interface makes and then keeps. Speed matters, but predictability matters more. Here are the principles I lean on.",
      },
      { type: "h2", text: "1. Show the whole path before the first step" },
      {
        type: "p",
        text: "Anxiety comes from not knowing how much is left or what will be asked next. Before the first field, I show the shape of the journey: three or four named stages, roughly how long it takes, and what people should have nearby (an ID document, a phone with a camera). A visible stepper that names stages — \"About you\", \"Verify identity\", \"Fund account\" — does more for confidence than a progress bar that only shows percentage.",
      },
      {
        type: "p",
        text: "The promise has to be honest. If verification can take a day, say so on the first screen, not after someone has photographed their passport.",
      },
      { type: "h2", text: "2. Explain why before you ask" },
      {
        type: "p",
        text: "Every sensitive request should carry its reason right next to it, in plain language. \"We're required by law to verify your identity\" is better than silence; \"We need your date of birth to confirm you're old enough to open an account\" is better still, because it's specific. I keep these explanations short and inline — one line under the field, with a link for people who want the detail — rather than hiding them behind an info icon that most people never tap.",
      },
      {
        type: "p",
        text: "The same goes for permissions. Asking for camera access with a native prompt out of nowhere gets denied. Asking after a screen that says what the camera is for, and what happens to the image, gets accepted.",
      },
      { type: "h2", text: "3. Design the verification wait, not just the form" },
      {
        type: "p",
        text: "Identity checks are often the slowest and most opaque part of the journey, and they're usually designed last. I treat \"pending\" as a first-class state with its own screen: what is happening, how long it usually takes, what people can do in the meantime, and how they'll be told when it's done. If the product can let people explore with limited features while they wait, the wait stops feeling like a wall.",
      },
      {
        type: "p",
        text: "Failure states deserve the same care. \"Verification failed\" with no next step is one of the fastest ways to lose someone for good. Say what likely went wrong (glare on the document, a cropped edge), show how to fix it, and offer a human route if retrying doesn't work.",
      },
      { type: "h2", text: "4. Make security visible without making it scary" },
      {
        type: "p",
        text: "Trust signals work when they're specific and placed where the worry happens. A generic padlock badge in the footer does little. A short note next to the bank-linking step that says which connection method is used and that the product never sees the bank password does a lot. I avoid fear-based copy (\"Protect yourself from fraud!\") during onboarding; it raises the very anxiety we're trying to lower.",
      },
      { type: "h2", text: "5. Let people stop and come back" },
      {
        type: "p",
        text: "Real people get interrupted. Their ID is in the other room; the baby wakes up. Onboarding that saves progress automatically and lets people resume exactly where they left off — on any device — respects that. I design the \"welcome back\" state explicitly: what's done, what's left, and a single clear action to continue.",
      },
      { type: "h2", text: "6. Consistency is a trust signal" },
      {
        type: "p",
        text: "In money products, visual inconsistency reads as risk. A button that changes style between steps, a third-party verification screen that looks nothing like the rest of the app, or a typo in a legal line all make people wonder whether they're still in the right place. A tight design system pays for itself here: consistent components, consistent tone of voice, and a clear transition (with your brand still present) whenever a partner's screen takes over.",
      },
      {
        type: "callout",
        title: "Onboarding trust checklist",
        items: [
          "The first screen names every stage and gives an honest time estimate.",
          "Every sensitive field says why it's needed, inline and in plain language.",
          "System permission prompts are preceded by a screen that explains their purpose.",
          "Pending, failed and manual-review states each have a designed screen with a next step.",
          "Progress is saved automatically and resumable across devices.",
          "Error messages say what happened and how to fix it — never just \"Something went wrong\".",
          "Security notes are specific and placed at the moment of worry, not in the footer.",
          "Third-party steps keep enough of your brand that people know where they are.",
        ],
      },
      { type: "h2", text: "How I test it" },
      {
        type: "p",
        text: "Funnel analytics tell you where people drop off, but not why. For onboarding I pair them with moderated sessions where participants think aloud through the real flow — with a test ID if needed — and I listen for hesitation more than for errors. A pause before tapping \"Continue\" on a consent screen is a design problem even if the tap eventually happens. The goal is a journey where people never have to wonder what's happening to their information, and that's something you can hear long before you can measure it.",
      },
    ],
  },
  {
    slug: "design-tokens-the-contract-between-design-and-code",
    title: "Design tokens: the contract between design and code",
    description:
      "Tokens aren't a naming exercise — they're an agreement about decisions. How I structure, name and govern design tokens so design and engineering stop drifting apart.",
    category: "Design Systems",
    publishedAt: "2026-10-08",
    body: [
      {
        type: "p",
        text: "Most design-to-code drift doesn't come from carelessness. It comes from translation. A designer picks a grey in Figma, an engineer eyeballs a close-enough hex value, and six months later the product has eleven greys that nobody chose on purpose. Design tokens fix this by replacing translation with a shared vocabulary: named decisions that both sides reference instead of copying values.",
      },
      {
        type: "p",
        text: "I think of tokens as a contract. A contract is useful only if both parties understand it, it's written down in one place, and there's a process for changing it. That framing shapes every choice below.",
      },
      { type: "h2", text: "Three tiers, three jobs" },
      {
        type: "p",
        text: "I structure tokens in three tiers, because each tier answers a different question:",
      },
      {
        type: "ul",
        items: [
          "Primitive tokens answer \"what values exist?\" — the raw palette, spacing scale, radii and type sizes. Names describe the value: orange-500, space-4, radius-lg.",
          "Semantic tokens answer \"what is this value for?\" — bg, surface, ink, muted, line, accent. Names describe intent, and they point at primitives.",
          "Component tokens answer \"what does this component use?\" — button-bg, input-border-focus. I add these sparingly, only where a component genuinely needs to diverge from the semantic layer.",
        ],
      },
      {
        type: "p",
        text: "Product code should almost never reference primitives directly. If a screen uses orange-500 instead of accent, you've lost the ability to rebrand, theme or adjust contrast in one place. The semantic layer is where the contract really lives.",
      },
      { type: "h2", text: "Name for intent, not appearance" },
      {
        type: "p",
        text: "A token called light-grey becomes a lie the day you add dark mode. A token called surface stays true: in light mode it might be white, in dark mode a near-black, and every component using it adapts without a code change. This is the single biggest return on getting naming right — themes become a matter of remapping semantic tokens, not hunting through components.",
      },
      {
        type: "p",
        text: "I also keep names boring and predictable. Consistent patterns such as category-role-state (for example, line, line-strong) make tokens guessable, and a guessable system is a system people actually use instead of hard-coding values out of frustration.",
      },
      { type: "h2", text: "One source of truth, many outputs" },
      {
        type: "p",
        text: "The contract needs a single canonical home. Depending on the team, that might be variables in the design tool synced to a JSON file in the repository, or the repository itself as the source with design tooling consuming it. What matters is that there is exactly one place where a value changes, and everything else is generated: CSS custom properties for the web, platform files for native apps, documentation pages for everyone.",
      },
      {
        type: "p",
        text: "CSS custom properties are a natural fit on the web because they resolve at runtime. Define semantic tokens on the root, redefine them under a dark theme selector, and components never need to know which theme is active. Utility frameworks can then expose those variables as classes, so engineers write bg-surface rather than a raw value.",
      },
      { type: "h2", text: "Tokens carry more than colour" },
      {
        type: "p",
        text: "Teams often start and stop with colour. The contract gets much stronger when it also covers spacing, radii, typography, elevation and — often forgotten — motion. Shared easing curves and duration tokens are why a product's animations feel like one system rather than a collection of individual preferences.",
      },
      { type: "h2", text: "Governance: how the contract changes" },
      {
        type: "p",
        text: "A contract nobody can amend gets ignored. I set up a lightweight process: anyone can propose a token, proposals explain the need (usually a real screen that the current set can't express), and a small group of design and engineering owners reviews them on a regular cadence. Deprecations are announced, aliased to their replacement for a release or two, and then removed. Changelogs matter; people trust a system they can see evolving deliberately.",
      },
      {
        type: "callout",
        title: "Token health checklist",
        items: [
          "Product code references semantic tokens, not primitives or raw values.",
          "Every semantic colour token has a defined light and dark value.",
          "Text and background token pairs are checked for contrast in both themes.",
          "There is one canonical source, and every platform output is generated from it.",
          "Spacing, radius, type and motion are tokenised — not just colour.",
          "New tokens require a real use case; deprecated tokens are aliased before removal.",
          "Design files and code use the same token names, character for character.",
        ],
      },
      { type: "h2", text: "Start smaller than you think" },
      {
        type: "p",
        text: "The most common mistake I see is trying to tokenise everything on day one. Start with the semantic colours and spacing scale that cover most screens, wire them into both the design file and the codebase, and let real product work reveal what's missing. A small contract that everyone honours beats a comprehensive one that lives only in a spreadsheet.",
      },
    ],
  },
  {
    slug: "motion-with-purpose",
    title: "Motion with purpose: when animation earns its place",
    description:
      "Animation is a tool for explaining change, not decoration. The questions I ask before adding motion, the timings I reach for, and how to respect people who'd rather have less of it.",
    category: "Interaction",
    publishedAt: "2026-09-17",
    body: [
      {
        type: "p",
        text: "Good motion is mostly invisible. People don't notice that a panel slid in from the edge it was summoned from; they just understand where it came from and how to dismiss it. Bad motion is the opposite: noticeable, repetitive, and slowly irritating. The difference is rarely about polish. It's about whether the animation has a job.",
      },
      { type: "h2", text: "The one question I ask" },
      {
        type: "p",
        text: "Before adding any animation, I ask: what would someone misunderstand if this change happened instantly? If the answer is \"nothing\", the motion is decoration and needs a very good reason to exist. If the answer is \"they'd lose track of where the item went\" or \"they wouldn't notice the save happened\", the motion is doing real work.",
      },
      { type: "p", text: "In practice, motion earns its place when it does one of these jobs:" },
      {
        type: "ul",
        items: [
          "Orientation — showing where something came from or went to, so the spatial model of the interface stays intact.",
          "Continuity — connecting two states (a card expanding into a detail view) so people don't feel teleported.",
          "Feedback — confirming that an action registered: a button press, a copied link, a completed upload.",
          "Attention — directing the eye to a change that matters, like a new error or an updated total.",
          "Character — a small amount of personality in moments people see rarely, such as a first launch or a success screen.",
        ],
      },
      {
        type: "p",
        text: "That last category is legitimate, but it's the one that goes wrong most often. Personality belongs in rare moments. Anything people see dozens of times a day should be quick and quiet.",
      },
      { type: "h2", text: "Timing and easing" },
      {
        type: "p",
        text: "Most interface motion should be fast. My working ranges: around 100–200ms for small feedback like hover and press states, 200–400ms for elements entering or leaving, and up to roughly 500–700ms only for large, rare transitions where continuity really matters. If people ever wait for an animation to finish before they can act, it's too slow.",
      },
      {
        type: "p",
        text: "Easing does as much as duration. Things entering should decelerate — start fast and settle — which is why ease-out curves feel responsive. Things leaving can accelerate away. Linear motion almost always feels mechanical except for continuous effects like a progress indicator or a marquee. I define a small set of shared curves and durations as tokens so every animation in a product speaks the same dialect.",
      },
      { type: "h2", text: "Animate the cheap properties" },
      {
        type: "p",
        text: "On the web, transform and opacity can usually be animated without triggering layout, so they stay smooth even on modest devices. Animating width, height, top or left forces the browser to recalculate layout every frame and is where jank comes from. When a layout change genuinely needs to animate, techniques that measure the before and after states and animate a transform between them give the effect without the cost.",
      },
      { type: "h2", text: "Respect reduced motion" },
      {
        type: "p",
        text: "Some people experience nausea or dizziness from large movement on screen, and operating systems let them say so. Honouring the prefers-reduced-motion setting isn't optional polish; it's accessibility. Reduced motion doesn't have to mean no feedback — I usually replace movement with a simple cross-fade, keep state changes visible, and remove parallax, auto-playing loops and large zooms entirely.",
      },
      {
        type: "p",
        text: "Motion also must never be the only signal. If a field shakes to show an error, there still needs to be an error message, programmatically associated with the field, that a screen reader can announce.",
      },
      { type: "h2", text: "Specifying motion for engineers" },
      {
        type: "p",
        text: "A prototype shows how motion should feel, but it isn't a spec. For handoff I write down the trigger, the properties that change, the duration and easing token, any delay or stagger, and what happens with reduced motion. That turns \"make it feel snappy\" into something an engineer can build and a reviewer can check.",
      },
      {
        type: "callout",
        title: "Motion review checklist",
        items: [
          "Every animation has a stated job: orientation, continuity, feedback, attention or character.",
          "Frequent interactions stay under ~200ms; nothing blocks input while it plays.",
          "Entering elements ease out; durations and curves come from shared tokens.",
          "Only transform and opacity are animated unless there's a measured reason not to.",
          "prefers-reduced-motion is honoured with a calmer alternative, not just disabled.",
          "No information is conveyed by motion alone.",
          "Each animation has a written spec: trigger, properties, duration, easing, reduced-motion behaviour.",
        ],
      },
      {
        type: "p",
        text: "When I review a product's motion, I often remove more than I add. What remains tends to feel faster, clearer and more intentional — which is the whole point. Animation that earns its place makes an interface easier to understand. Everything else is just movement.",
      },
    ],
  },
];

const WORDS_PER_MINUTE = 220;

function blockText(block: ArticleBlock): string {
  switch (block.type) {
    case "p":
    case "h2":
      return block.text;
    case "ul":
    case "ol":
      return block.items.join(" ");
    case "callout":
      return `${block.title} ${block.items.join(" ")}`;
  }
}

export function readingMinutes(article: Article): number {
  const words = article.body.map(blockText).join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

/** Deterministic (UTC) so server and client always agree. */
export function formatArticleDate(iso: string, month: "short" | "long" = "short"): string {
  return new Intl.DateTimeFormat("en-US", { month, year: "numeric", day: month === "long" ? "numeric" : undefined, timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );
}

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

/** Card data for the Insights section on the home page. */
export const insights = articles.map((a) => ({
  slug: a.slug,
  title: a.title,
  category: a.category,
  publishedAt: a.publishedAt,
  date: formatArticleDate(a.publishedAt),
  readTime: `${readingMinutes(a)} min read`,
}));
