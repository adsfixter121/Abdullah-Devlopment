"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { works, type BrandSlug } from "@/content/site";
import { cn, ease } from "@/lib/utils";
import { BrandMark } from "@/components/ui/brand";

/** Canvas units — HTML nodes are positioned with the same coordinates as %. */
const W = 600;
const H = 500;
const HUB = { x: 300, y: 230 };

type Node = { slug: BrandSlug; x: number; y: number; side: "left" | "right"; label: string; event: string };

const layout: Record<string, Omit<Node, "slug">> = {
  sitebari: { x: 112, y: 92, side: "left", label: "eCommerce", event: "New order · bKash paid" },
  syncbari: { x: 488, y: 92, side: "right", label: "Agency OS", event: "New message · Inbox" },
  mailbari: { x: 112, y: 368, side: "left", label: "Business email", event: "Mailbox created" },
  metabari: { x: 488, y: 368, side: "right", label: "Ad agency CRM", event: "Top-up approved" },
};

const nodes: Node[] = works.map((w) => ({ slug: w.slug, ...layout[w.slug] }));

/** Smooth horizontal S-curve from a product card into the hub. */
const pathFor = (n: Node) => {
  const startX = n.side === "left" ? n.x + 78 : n.x - 78;
  const endX = n.side === "left" ? HUB.x - 62 : HUB.x + 62;
  const mid = (startX + endX) / 2;
  return `M ${startX} ${n.y} C ${mid} ${n.y}, ${mid} ${HUB.y}, ${endX} ${HUB.y}`;
};

const pct = (v: number, of: number) => `${(v / of) * 100}%`;
const CYCLE = 2800;
const shared = ["Design system", "SSO", "Billing", "Analytics"];

export function ProductEcosystem() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20%" });
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const focus = hovered ?? active;
  // Perpetual effects run only while the map is on screen (saves main-thread time while scrolling elsewhere).
  const live = inView && !reduce;

  // Cycle the "live" product only while visible and not being explored.
  useEffect(() => {
    if (!inView || reduce || hovered !== null) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % nodes.length), CYCLE);
    return () => clearTimeout(id);
  }, [active, inView, reduce, hovered]);

  return (
    <div
      ref={ref}
      className="relative mx-auto w-full max-w-[640px]"
      style={{ aspectRatio: `${W} / ${H}` }}
      role="group"
      aria-label="AdsFixter product ecosystem"
    >
      {/* Ambient: dot grid + soft core glow */}
      <div
        aria-hidden
        className="absolute inset-0 [background-image:radial-gradient(var(--line-strong)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
      />
      <div
        aria-hidden
        className="absolute size-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,var(--accent-soft),transparent_65%)]"
        style={{ left: pct(HUB.x, W), top: pct(HUB.y, H) }}
      />

      {/* Connections */}
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full overflow-visible" aria-hidden>
        <defs>
          <filter id="eco-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>
        {nodes.map((n, i) => {
          const d = pathFor(n);
          const on = focus === i;
          return (
            <g key={n.slug}>
              {/* rail */}
              <motion.path
                d={d}
                fill="none"
                stroke="var(--line-strong)"
                strokeWidth={1.25}
                strokeDasharray="3 5"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.3 + i * 0.1, ease: ease.outExpo }}
              />
              {/* active highlight */}
              <motion.path
                d={d}
                fill="none"
                stroke="var(--accent)"
                strokeWidth={1.5}
                animate={{ opacity: on ? 0.55 : 0 }}
                transition={{ duration: 0.5 }}
              />
              {/* data beam: a short dash travelling into the hub (pathLength normalised to 100) */}
              {live && (
                <>
                  <motion.path
                    d={d}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth={on ? 5 : 3}
                    strokeLinecap="round"
                    pathLength={100}
                    strokeDasharray="14 86"
                    filter="url(#eco-glow)"
                    initial={{ strokeDashoffset: 100 }}
                    animate={{ strokeDashoffset: [100, 0], opacity: on ? 0.9 : 0.35 }}
                    transition={{
                      strokeDashoffset: { duration: on ? 1.4 : 2.6, repeat: Infinity, ease: "linear", delay: i * 0.45 },
                      opacity: { duration: 0.4 },
                    }}
                  />
                  <motion.path
                    d={d}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth={on ? 2.2 : 1.6}
                    strokeLinecap="round"
                    pathLength={100}
                    strokeDasharray="14 86"
                    initial={{ strokeDashoffset: 100 }}
                    animate={{ strokeDashoffset: [100, 0], opacity: on ? 1 : 0.6 }}
                    transition={{
                      strokeDashoffset: { duration: on ? 1.4 : 2.6, repeat: Infinity, ease: "linear", delay: i * 0.45 },
                      opacity: { duration: 0.4 },
                    }}
                  />
                </>
              )}
            </g>
          );
        })}
      </svg>

      {/* Hub */}
      <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: pct(HUB.x, W), top: pct(HUB.y, H), width: pct(124, W) }}>
        {live &&
          [0, 1, 2].map((r) => (
            <motion.span
              key={r}
              aria-hidden
              className="absolute inset-0 rounded-[28%] ring-1 ring-accent/40"
              initial={{ scale: 1, opacity: 0 }}
              animate={{ scale: [1, 1.9], opacity: [0.5, 0] }}
              transition={{ duration: 3.6, repeat: Infinity, delay: r * 1.2, ease: "easeOut" }}
            />
          ))}
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
          className="card-elevated relative grid aspect-square place-items-center rounded-[28%] shadow-[0_30px_70px_-30px_rgb(252_85_8/0.55)]"
        >
          <div className="flex flex-col items-center gap-[6%] px-[10%] text-center">
            <BrandMark slug="adsfixter" className="size-[clamp(1.75rem,6vw,2.75rem)]" />
            <span className="text-[clamp(10px,2vw,14px)] font-semibold leading-none tracking-[-0.01em]">AdsFixter</span>
            <span className="text-[clamp(7px,1.3vw,9.5px)] font-medium uppercase tracking-[0.18em] text-muted">Ecosystem</span>
          </div>
        </motion.div>
      </div>

      {/* Product nodes */}
      {nodes.map((n, i) => {
        const w = works.find((x) => x.slug === n.slug)!;
        const on = focus === i;
        return (
          <div
            key={n.slug}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: pct(n.x, W), top: pct(n.y, H), width: pct(170, W) }}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 220, damping: 22, delay: 0.5 + i * 0.1 }}
            >
            <motion.a
              href={`#work-${n.slug}`}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(i)}
              onBlur={() => setHovered(null)}
              animate={{ y: on ? -4 : 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className={cn(
                "card-elevated relative flex items-center gap-[7%] rounded-2xl p-[6%] transition-shadow duration-500",
                on ? "shadow-[0_0_0_1.5px_var(--accent),0_20px_44px_-18px_rgb(252_85_8/0.6)]" : "shadow-[0_14px_34px_-20px_rgb(0_0_0/0.35)]",
              )}
              aria-label={`${w.name} — ${w.category}`}
            >
              <span className="grid aspect-square w-[30%] shrink-0 place-items-center rounded-xl bg-white ring-1 ring-line">
                <BrandMark slug={n.slug} className="size-[62%]" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[clamp(10px,2.1vw,14px)] font-semibold leading-tight">{w.name}</span>
                <span className="block truncate text-[clamp(8px,1.6vw,11px)] text-muted">{n.label}</span>
              </span>
              <span className="absolute right-[6%] top-[12%] flex size-1.5" aria-hidden>
                <span className={cn("absolute inset-0 rounded-full bg-emerald-500", on && "animate-ping opacity-70")} />
                <span className="relative size-1.5 rounded-full bg-emerald-500" />
              </span>
            </motion.a>
            </motion.div>

            {/* Live event chip */}
            <AnimatePresence>
              {on && (
                <motion.span
                  key={n.slug}
                  initial={{ opacity: 0, y: n.y < HUB.y ? -6 : 6, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.45, ease: ease.outExpo }}
                  className={cn(
                    "pointer-events-none absolute left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-inverse px-2.5 py-1 text-[clamp(8px,1.6vw,11px)] font-medium text-on-inverse shadow-lg",
                    n.y < HUB.y ? "bottom-full mb-2" : "top-full mt-2",
                  )}
                >
                  <span className="size-1.5 rounded-full bg-accent" />
                  {n.event}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        );
      })}

      {/* Shared services */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.9, duration: 0.8, ease: ease.outExpo }}
        className="absolute bottom-0 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-surface/70 p-1 pl-3 text-[clamp(8px,1.6vw,11.5px)] ring-1 ring-line backdrop-blur"
      >
        <span className="pr-1 font-medium text-muted">Shared</span>
        {shared.map((s, i) => (
          <motion.span
            key={s}
            animate={live ? { opacity: [0.65, 1, 0.65] } : undefined}
            transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
            className="rounded-full bg-surface-2 px-2.5 py-1 font-medium"
          >
            {s}
          </motion.span>
        ))}
      </motion.div>
    </div>
  );
}
