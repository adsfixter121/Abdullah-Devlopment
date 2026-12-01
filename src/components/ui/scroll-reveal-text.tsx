"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

type Segment = string | { text: string; className?: string };

function Word({ children, progress, range, className }: { children: string; progress: MotionValue<number>; range: [number, number]; className?: string }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className={cn("inline-block", className)}>
      {children}
    </motion.span>
  );
}

/**
 * Words brighten one by one as the paragraph scrolls through the viewport.
 * Screen readers get the full sentence; reduced-motion users see it fully lit.
 */
export function ScrollRevealText({ segments, as = "h2", className }: { segments: Segment[]; as?: "h2" | "h3" | "p"; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const Tag = as;
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });

  const words = segments.flatMap((seg) => {
    const s = typeof seg === "string" ? { text: seg } : seg;
    return s.text.split(/\s+/).filter(Boolean).map((w) => ({ w, className: s.className }));
  });
  const n = words.length;

  return (
    <div ref={ref}>
      <Tag className={className}>
        <span className="sr-only">{words.map((x) => x.w).join(" ")}</span>
        <span aria-hidden>
          {words.map(({ w, className: wc }, i) =>
            reduce ? (
              <span key={i} className={cn("inline-block", wc)}>
                {w}
                {i < n - 1 && "\u00a0"}
              </span>
            ) : (
              <span key={i}>
                <Word progress={scrollYProgress} range={[i / n, Math.min(1, (i + 1.5) / n)]} className={wc}>
                  {w}
                </Word>
                {i < n - 1 && " "}
              </span>
            ),
          )}
        </span>
      </Tag>
    </div>
  );
}
