"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef, useState, useSyncExternalStore, type PointerEvent } from "react";
import { profile, works, type Work as WorkItem } from "@/content/site";
import { cn, ease } from "@/lib/utils";
import { SectionHeader, serif } from "@/components/ui/section-header";
import { ButtonLink } from "@/components/ui/button";
import { ArrowUpRight, Check } from "@/components/ui/icons";
import { BrowserFrame } from "./browser-frame";
import { BrandMark } from "@/components/ui/brand";
import { ProductSuite } from "./product-suite";

const total = works.length;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Stacking only where a whole card fits on screen while pinned (cards are
 * ~650px; pinned top ≈ 104px + 22px per card). Shorter screens get a normal
 * list so no content is ever trapped below the fold.
 */
const mq = "(min-width: 1024px) and (min-height: 800px)";
const useIsDesktop = () =>
  useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(mq);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(mq).matches,
    () => false,
  );

export function Work() {
  const stackRef = useRef<HTMLDivElement>(null);
  const isDesktop = useIsDesktop();
  const [hovering, setHovering] = useState<string | null>(null);
  const hoverWork = works.find((w) => w.slug === hovering) ?? null;
  const [current, setCurrent] = useState(0);

  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start start", "end end"] });
  // Scale/dim are bound 1:1 to scroll. Lenis already smooths the scroll itself — a second
  // spring here made the (spring-lagged) scale fight the (scroll-locked) sticky position: jitter.
  useMotionValueEvent(scrollYProgress, "change", (v) => setCurrent(Math.min(total - 1, Math.floor(v * total))));

  // Cursor-follow pill over live previews.
  const mx = useMotionValue(-200);
  const my = useMotionValue(-200);
  const sx = useSpring(mx, { stiffness: 650, damping: 45, mass: 0.4 });
  const sy = useSpring(my, { stiffness: 650, damping: 45, mass: 0.4 });
  const onMove = (e: PointerEvent) => {
    mx.set(e.clientX);
    my.set(e.clientY);
  };

  return (
    <section
      id="work"
      // overflow-x: clip (not hidden) trims the full-bleed band without creating a scroll container,
      // so the sticky stacking cards keep working and 100vw never adds a sideways scrollbar.
      className="relative overflow-x-clip py-20 sm:py-24"
      onPointerMove={onMove}
    >
      <div className="container-x">
        <SectionHeader
          eyebrow="Selected work"
          title={["Products I design,", { text: "live in production.", className: `${serif} text-accent` }]}
          description={`Real products used by real businesses every day — designed end-to-end as Senior Product Designer at ${profile.company.name}.`}
        />

        <div className="mt-16">
          <ProductSuite />
        </div>

        <div ref={stackRef} className="relative mt-20 lg:mt-28">
          {/* Progress rail (desktop) */}
          <div className="pointer-events-none absolute -left-2 top-0 hidden h-full xl:-left-8 xl:block" aria-hidden>
            <div className="sticky top-1/2 flex -translate-y-1/2 flex-col items-center gap-3">
              {works.map((w, i) => (
                <span
                  key={w.slug}
                  className={cn(
                    "w-[3px] rounded-full transition-all duration-500",
                    i === current ? "h-10 bg-accent" : i < current ? "h-4 bg-ink/40" : "h-4 bg-line-strong",
                  )}
                />
              ))}
              <span className="mt-2 font-mono text-[11px] text-muted [writing-mode:vertical-rl]">
                {pad(current + 1)} / {pad(total)}
              </span>
            </div>
          </div>

          {works.map((w, i) => (
            <WorkCard
              key={w.slug}
              work={w}
              index={i}
              progress={scrollYProgress}
              stacked={isDesktop}
              onHoverChange={setHovering}
            />
          ))}
        </div>
      </div>

      {/* Cursor companion: a refined tooltip that trails the (still visible) cursor.
          Always dark glass — it sits over white site previews in both themes. */}
      <motion.div aria-hidden style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-50 hidden md:block">
        <AnimatePresence>
          {hoverWork && (
            <motion.div
              key="cursor-pill"
              initial={{ opacity: 0, scale: 0.6, filter: "blur(6px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.8, filter: "blur(4px)" }}
              transition={{ type: "spring", stiffness: 420, damping: 30 }}
              className="ml-5 mt-5 flex origin-top-left items-center gap-2.5 rounded-full bg-neutral-950/85 py-1.5 pl-1.5 pr-1.5 text-[13px] font-medium text-white shadow-[0_18px_40px_-14px_rgb(0_0_0/0.55)] ring-1 ring-white/10 backdrop-blur-md backdrop-saturate-150"
            >
              <span className="grid size-7 place-items-center rounded-full bg-white">
                <BrandMark slug={hoverWork.slug} className="size-4" />
              </span>
              <span className="relative flex h-5 items-center overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={hoverWork.slug}
                    initial={{ y: 14, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -14, opacity: 0 }}
                    transition={{ duration: 0.3, ease: ease.outExpo }}
                    className="whitespace-nowrap"
                  >
                    <span className="opacity-60">Open</span> {hoverWork.domain}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="grid size-7 place-items-center rounded-full bg-accent text-on-accent">
                <ArrowUpRight className="size-3.5" />
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

function WorkCard({
  work: w,
  index: i,
  progress,
  stacked,
  onHoverChange,
}: {
  work: WorkItem;
  index: number;
  progress: MotionValue<number>;
  stacked: boolean;
  onHoverChange: (slug: string | null) => void;
}) {
  // Earlier cards recede (scale + dim) as later ones slide over them.
  const start = i / total;
  const targetScale = 1 - (total - 1 - i) * 0.045;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const dim = useTransform(progress, [start, Math.min(1, start + 1 / total)], [0, i === total - 1 ? 0 : 0.35]);
  // Scroll-bound scale bypasses MotionConfig reducedMotion; keep cards static when reduced.
  const reduce = useReducedMotion();

  return (
    <div
      id={`work-${w.slug}`}
      className={cn("scroll-mt-28", stacked ? "sticky mb-[14vh] last:mb-0" : "mb-8 last:mb-0")}
      style={stacked ? { top: 104 + i * 22 } : undefined}
    >
      <motion.article
        style={{
          ...(stacked && !reduce ? { scale, transformOrigin: "50% 0%" } : {}),
          // card-elevated border + highlight, plus an upward shadow that separates stacked cards
          boxShadow:
            "inset 0 1px 0 0 var(--card-highlight), 0 0 0 1px var(--line), 0 -24px 60px -40px rgb(0 0 0 / 0.35)",
        }}
        className={cn("card-elevated card-hover relative overflow-hidden rounded-[36px] p-4 [--hover-scale:1.01] sm:p-6 lg:p-8", stacked && "transform-gpu will-change-transform [backface-visibility:hidden] [contain:layout_paint]")}
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Copy */}
          <div className="flex flex-col p-2 sm:p-2 lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-[13px] text-muted">
                {pad(i + 1)} / {pad(total)}
              </span>
              <span className="h-3 w-px bg-line-strong" />
              <span className="rounded-full bg-accent-soft px-3 py-1 text-[12px] font-medium text-accent">{w.category}</span>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-2xl bg-white shadow-[0_6px_20px_-8px_rgb(0_0_0/0.25)] ring-1 ring-line">
                <BrandMark slug={w.slug} className="size-7" />
              </span>
              <div>
                <h3 className="text-[24px] font-semibold leading-none tracking-[-0.03em]">{w.name}</h3>
                <p className="mt-1.5 text-[13px] text-muted">
                  {w.role} · {profile.company.name}
                </p>
              </div>
            </div>

            <p className="mt-7 text-[clamp(1.6rem,2.6vw,2.25rem)] font-medium leading-[1.1] tracking-[-0.035em] text-balance-pretty">
              “{w.tagline}”
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-muted">{w.summary}</p>

            <ul className="mt-6 grid gap-x-4 gap-y-2.5 sm:grid-cols-2">
              {w.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-[14px]">
                  <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                    <Check className="size-2.5" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {w.scope.map((s) => (
                <span key={s} className="rounded-full px-3 py-1.5 text-[12px] font-medium text-muted ring-1 ring-line">
                  {s}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-t border-line pt-6 lg:mt-auto">
              {w.stat && (
                <div>
                  <p className="text-[36px] font-medium leading-none tracking-[-0.045em]">{w.stat.value}</p>
                  <p className="mt-1.5 text-[13px] text-muted">{w.stat.label}</p>
                </div>
              )}
              <ButtonLink href={w.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${w.name} (opens in a new tab)`}>
                Visit {w.domain}
              </ButtonLink>
            </div>
          </div>

          {/* Live preview */}
          <div className="lg:col-span-7 lg:self-center">
            <BrowserFrame url={w.url} domain={w.domain} name={w.name} src={w.shot} onHoverChange={(v) => onHoverChange(v ? w.slug : null)} />
          </div>
        </div>

        {/* Recede overlay for stacked cards */}
        {stacked && (
          <motion.div aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 rounded-[36px] bg-bg" />
        )}
      </motion.article>
    </div>
  );
}
