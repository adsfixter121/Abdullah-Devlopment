"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { profile, works } from "@/content/site";
import { cn, ease } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";
import { serif } from "@/components/ui/section-header";
import { ArrowUpRight } from "@/components/ui/icons";

// Node positions on a 100×100 canvas (percent), one per product.
const R = 38;
const angles = [-135, -45, 45, 135];
const nodes = works.map((w, i) => {
  const a = (angles[i % angles.length] * Math.PI) / 180;
  return { ...w, x: 50 + R * Math.cos(a), y: 50 + R * Math.sin(a) };
});

/**
 * Interactive map of the product suite: the parent company at the core,
 * products in orbit, data "pulses" flowing along each connection.
 * Hovering a node highlights its link; clicking jumps to its case study.
 */
export function Ecosystem() {
  const [hovered, setHovered] = useState<number | null>(null);
  const reduce = useReducedMotion();

  return (
    <div className="grid items-center gap-14 rounded-[36px] bg-surface p-6 ring-1 ring-line sm:p-10 lg:grid-cols-12 lg:p-14">
      <Reveal className="lg:col-span-5">
        <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-muted">Current role</p>
        <h3 className="mt-4 text-[clamp(1.9rem,3.4vw,2.9rem)] font-medium leading-[1.05] tracking-[-0.04em]">
          Senior Product Designer at{" "}
          <a
            href={profile.company.url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(serif, "text-accent underline decoration-accent/30 decoration-2 underline-offset-[6px] transition-colors hover:decoration-accent")}
          >
            {profile.company.name}
          </a>
        </h3>
        <p className="mt-5 max-w-md text-[17px] leading-relaxed text-muted">
          I lead design across a connected suite of SaaS products — four platforms sharing one design language, one
          component system and one standard of craft.
        </p>

        <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-8">
          {[
            { v: String(works.length), l: "Live products" },
            { v: "1", l: "Shared design system" },
            { v: "100%", l: "Shipped to production" },
          ].map((s) => (
            <div key={s.l}>
              <dt className="sr-only">{s.l}</dt>
              <dd className="text-[clamp(1.8rem,3vw,2.5rem)] font-medium leading-none tracking-[-0.04em]">{s.v}</dd>
              <dd className="mt-2 text-[13px] leading-snug text-muted">{s.l}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <div className="lg:col-span-7">
        <div className="relative mx-auto aspect-square w-full max-w-[540px]">
          {/* Orbit rings */}
          <div aria-hidden className="absolute inset-[12%] rounded-full border border-dashed border-line-strong motion-safe:animate-[spin_80s_linear_infinite]" />
          <div aria-hidden className="absolute inset-[30%] rounded-full border border-line" />
          <div aria-hidden className="absolute inset-[30%] rounded-full bg-accent/10 blur-3xl" />

          {/* Connections */}
          <svg viewBox="0 0 100 100" className="absolute inset-0 size-full overflow-visible" aria-hidden>
            {nodes.map((n, i) => (
              <g key={n.slug}>
                <motion.line
                  x1={50}
                  y1={50}
                  x2={n.x}
                  y2={n.y}
                  strokeWidth={0.35}
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "-15%" }}
                  transition={{ duration: 1.2, delay: 0.2 + i * 0.12, ease: ease.outExpo }}
                  style={{ stroke: hovered === i ? "var(--accent)" : "var(--line-strong)" }}
                  className="transition-[stroke] duration-300"
                />
                {!reduce && (
                  <motion.circle
                    r={0.9}
                    fill="var(--accent)"
                    initial={{ cx: 50, cy: 50, opacity: 0 }}
                    animate={{ cx: [50, n.x], cy: [50, n.y], opacity: [0, 1, 1, 0] }}
                    transition={{ duration: 2.4, delay: 1.4 + i * 0.6, repeat: Infinity, repeatDelay: 1.2, ease: "easeInOut" }}
                  />
                )}
              </g>
            ))}
          </svg>

          {/* Core */}
          <div className="absolute left-1/2 top-1/2 size-[30%] -translate-x-1/2 -translate-y-1/2">
          <motion.a
            href={profile.company.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ scale: 0.6, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
            className="relative grid size-full place-items-center rounded-full bg-inverse text-center text-on-inverse shadow-[0_20px_60px_-20px_rgb(0_0_0/0.5)]"
            aria-label={`${profile.company.name} (opens in a new tab)`}
          >
            <span className="absolute inset-0 rounded-full ring-1 ring-accent/40 motion-safe:animate-pulse-ring" aria-hidden />
            <span>
              <span className="block text-[clamp(0.85rem,2vw,1.15rem)] font-semibold tracking-tight">
                {profile.company.name}
              </span>
              <span className="mt-0.5 block text-[10px] uppercase tracking-[0.16em] text-on-inverse/55">Parent company</span>
            </span>
          </motion.a>
          </div>

          {/* Product nodes */}
          {nodes.map((n, i) => (
            <div key={n.slug} style={{ left: `${n.x}%`, top: `${n.y}%` }} className="absolute -translate-x-1/2 -translate-y-1/2">
            <motion.a
              href={`#work-${n.slug}`}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(i)}
              onBlur={() => setHovered(null)}
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-15%" }}
              transition={{ delay: 0.6 + i * 0.12, type: "spring", stiffness: 260, damping: 20 }}
              className="block"
            >
              <span
                className={cn(
                  "flex items-center gap-2.5 rounded-2xl bg-bg py-2.5 pl-2.5 pr-4 ring-1 transition-all duration-300 sm:py-3 sm:pl-3 sm:pr-5",
                  hovered === i ? "-translate-y-1 shadow-[0_20px_40px_-18px_var(--accent)] ring-accent" : "shadow-[0_10px_30px_-18px_rgb(0_0_0/0.3)] ring-line",
                )}
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-accent text-[13px] font-bold text-on-accent sm:size-9">
                  {n.name.charAt(0)}
                </span>
                <span className="text-left">
                  <span className="block text-[13px] font-semibold leading-tight sm:text-[15px]">{n.name}</span>
                  <span className="hidden whitespace-nowrap text-[11px] text-muted sm:block">{n.category}</span>
                </span>
                <ArrowUpRight
                  className={cn("hidden size-3.5 transition-all duration-300 sm:block", hovered === i ? "rotate-45 text-accent opacity-100" : "opacity-0")}
                />
              </span>
            </motion.a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
