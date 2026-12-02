"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { process } from "@/content/site";
import { serif } from "@/components/ui/section-header";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitText } from "@/components/ui/split-text";
import { Reveal } from "@/components/ui/reveal";

/** Sticky intro on the left; steps light up as they cross the viewport centre. */
export function Process() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 60%", "end 60%"] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" className="py-20 sm:py-24">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Eyebrow className="mb-5">
              Process
            </Eyebrow>
            <SplitText
              segments={["A proven path from", { text: "fuzzy idea", className: `${serif} text-accent` }, "to shipped product."]}
              className="text-[clamp(2.25rem,4.6vw,4rem)] font-medium leading-[1.02] tracking-[-0.04em]"
            />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-muted">
                Structured enough to be predictable, flexible enough to follow the evidence. Every step has clear outputs you can see.
              </p>
            </Reveal>
          </div>
        </div>

        <ol ref={listRef} className="relative lg:col-span-7">
          {/* progress rail */}
          <div aria-hidden className="absolute bottom-0 left-[23px] top-0 w-px bg-line">
            <motion.div style={{ scaleY: lineScale }} className="h-full w-full origin-top bg-accent" />
          </div>
          {process.map((step, i) => (
            <Step key={step.no} step={step} index={i} total={process.length} progress={scrollYProgress} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function Step({
  step,
  index,
  total,
  progress,
}: {
  step: (typeof process)[number];
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const active = useTransform(progress, [start - 0.05, start + 0.08], [0, 1]);
  const opacity = useTransform(active, [0, 1], [0.35, 1]);
  // Scroll-bound fade bypasses MotionConfig reducedMotion: show steps fully when reduced.
  const reduce = useReducedMotion();
  const dotBg = useTransform(active, (v) => (v > 0.5 ? "var(--accent)" : "var(--surface)"));
  const dotColor = useTransform(active, (v) => (v > 0.5 ? "var(--on-accent)" : "var(--muted)"));

  return (
    <motion.li style={reduce ? undefined : { opacity }} className="relative pb-16 pl-20 last:pb-0">
      <motion.span
        style={{ backgroundColor: dotBg, color: dotColor }}
        className="absolute left-0 top-0 grid size-12 place-items-center rounded-full font-mono text-[13px] ring-1 ring-line"
      >
        {step.no}
      </motion.span>
      <h3 className="pt-1.5 text-[clamp(1.75rem,3vw,2.5rem)] font-medium tracking-[-0.035em]">{step.title}</h3>
      <p className="mt-4 max-w-lg text-[17px] leading-relaxed text-muted">{step.body}</p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {step.outputs.map((o) => (
          <li key={o} className="rounded-full bg-surface px-4 py-2 text-[13px] font-medium ring-1 ring-line">
            {o}
          </li>
        ))}
      </ul>
    </motion.li>
  );
}
