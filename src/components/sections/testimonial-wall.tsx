"use client";

import Image from "next/image";
import { motion, useInView, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useRef, useState, type MutableRefObject } from "react";
import { testimonials } from "@/content/site";
import { cn } from "@/lib/utils";
import { useFrameLoop } from "@/hooks/use-frame-loop";
import { serif } from "@/components/ui/section-header";
import { Star } from "@/components/ui/icons";

type T = (typeof testimonials)[number];

const SPEED = 30; // px per second

function Card({ t, hidden }: { t: T; hidden?: boolean }) {
  return (
    <figure
      aria-hidden={hidden || undefined}
      className={cn(
        "card-elevated relative overflow-hidden rounded-[24px] p-6",
        "transition-[translate,scale,opacity,box-shadow] duration-500 ease-[var(--ease-out-expo)]",
        // Soft focus: hovered card lifts slightly forward; the rest gently recede.
        "group-hover/wall:opacity-60 hover:z-10 hover:!opacity-100 hover:-translate-y-1 hover:scale-[1.03]",
        "hover:!shadow-[inset_0_1px_0_0_var(--card-highlight),0_0_0_1px_rgb(252_85_8/0.35),0_30px_60px_-28px_rgb(0_0_0/0.45)]",
      )}
    >
      <span aria-hidden className={cn(serif, "pointer-events-none absolute right-5 top-3 select-none text-[4.5rem] leading-[0.8] text-accent/15")}>
        &rdquo;
      </span>

      <div className="flex gap-0.5 text-accent" aria-label="5 out of 5 stars">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="size-3.5" />
        ))}
      </div>

      <blockquote className="relative mt-4">
        <p className="text-[18px] font-semibold leading-snug tracking-[-0.02em]">{t.title}</p>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">{t.quote}</p>
      </blockquote>

      <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
        <span className="relative size-11 shrink-0 overflow-hidden rounded-full outline outline-1 outline-line ring-2 ring-[var(--card-from)]">
          <Image src={t.avatar} alt={hidden ? "" : t.name} fill sizes="44px" className="object-cover" />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[15px] font-semibold leading-tight">{t.name}</span>
          <span className="block truncate text-[13px] text-muted">
            {t.role} · {t.company}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

/**
 * One infinitely looping column, driven per-frame with sub-pixel translate3d.
 * `up` drifts bottom → top, `down` drifts top → bottom. Speed eases to zero on
 * hover instead of stopping abruptly. The frame loop itself is only scheduled
 * while the wall is on screen, the column is laid out (not display:none on
 * mobile), the tab is visible and motion isn't reduced.
 */
function Column({
  items,
  direction,
  start = 0,
  running,
  enabled,
  className,
}: {
  items: readonly T[];
  direction: "up" | "down";
  /** Initial offset as a fraction of one loop, so columns don't line up. */
  start?: number;
  /** Soft pause (hover): speed eases to zero. */
  running: MutableRefObject<boolean>;
  /** Hard gate: no per-frame work at all when false. */
  enabled: boolean;
  className?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const loopH = useRef(0);
  const y = useMotionValue(0);
  const speed = useSpring(1, { stiffness: 60, damping: 20 });
  const [laidOut, setLaidOut] = useState(false);

  useEffect(() => {
    const first = trackRef.current?.firstElementChild as HTMLElement | null;
    if (!first) return;
    const measure = () => {
      const prev = loopH.current;
      loopH.current = first.offsetHeight;
      setLaidOut(loopH.current > 0); // 0 when hidden (e.g. `hidden sm:block`)
      if (!prev) y.set(-loopH.current * start);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(first);
    return () => ro.disconnect();
  }, [start, y]);

  useFrameLoop((delta) => {
    speed.set(running.current ? 1 : 0);
    const h = loopH.current;
    const s = speed.get();
    if (!h || s < 0.001) return;
    const dist = (SPEED * s * Math.min(delta, 64)) / 1000;
    let next = y.get() + (direction === "up" ? -dist : dist);
    if (next <= -h) next += h; // up: wrap back by one copy
    if (next > 0) next -= h; // down: wrap forward by one copy
    y.set(next);
  }, enabled && laidOut);

  return (
    // Clip vertically only (side padding keeps a hovered, scaled card uncut).
    <div className={cn("relative -mx-3 h-full px-3 [overflow-x:visible] [overflow-y:clip]", className)}>
      <motion.div ref={trackRef} style={{ y }} className="flex flex-col pt-3 will-change-transform">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex flex-col gap-4 pb-4">
            {items.map((t) => (
              <Card key={`${copy}-${t.name}`} t={t} hidden={copy === 1} />
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function TestimonialWall() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "10% 0px" });
  const reduce = useReducedMotion();
  const [hover, setHover] = useState(false);

  // Read inside the frame loop without re-rendering the columns.
  const running = useRef(true);
  useEffect(() => {
    running.current = !hover;
  }, [hover]);
  const enabled = inView && !reduce;

  const colA = testimonials;
  const colB = [testimonials[2], testimonials[3], testimonials[0], testimonials[1]];

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocusCapture={() => setHover(true)}
      onBlurCapture={() => setHover(false)}
      role="region"
      aria-label="Client testimonials"
      className="group/wall -mx-3 grid h-[560px] grid-cols-1 gap-4 px-3 [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)] sm:h-[620px] sm:grid-cols-2"
    >
      {/* Left: bottom → top · Right: top → bottom */}
      <Column items={colA} direction="up" start={0} running={running} enabled={enabled} />
      <Column items={colB} direction="down" start={0.45} running={running} enabled={enabled} className="hidden sm:block" />
    </div>
  );
}
