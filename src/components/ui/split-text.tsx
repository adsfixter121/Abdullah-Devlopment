"use client";

import { motion } from "motion/react";
import { createElement, type ReactNode } from "react";
import { cn, ease } from "@/lib/utils";
import { ENTRANCE_STYLE_HREF, entranceCss, entranceDelay } from "@/lib/motion-css";

type Segment = string | { text: string; className?: string };

type SplitTextProps = {
  /** Plain string, or segments to style specific words (e.g. serif italics). */
  segments: Segment[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
  stagger?: number;
  /** Animate on mount instead of on scroll into view. */
  immediate?: boolean;
  /**
   * Drive the (on-mount) entrance with CSS keyframes instead of JS, so the
   * text is in the server HTML and animates from first paint. Use for
   * above-the-fold / LCP text.
   */
  cssEntrance?: boolean;
};

/**
 * Word-by-word mask reveal. Screen readers get the full sentence via
 * an sr-only copy; animated words are aria-hidden.
 */
export function SplitText({
  segments,
  as = "h2",
  className,
  delay = 0,
  stagger = 0.045,
  immediate = false,
  cssEntrance = false,
}: SplitTextProps) {
  const words: Array<{ word: string; className?: string }> = segments.flatMap((seg) => {
    const s = typeof seg === "string" ? { text: seg } : seg;
    return s.text
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => ({ word, className: s.className }));
  });
  const fullText = words.map((w) => w.word).join(" ");

  if (cssEntrance) {
    return createElement(
      as,
      { className },
      <>
        <style href={ENTRANCE_STYLE_HREF} precedence="default">
          {entranceCss}
        </style>
        <span className="sr-only">{fullText}</span>
        <span aria-hidden className="inline">
          {words.map(({ word, className: wc }, i) => (
            <span key={i} className="inline-flex overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom">
              <span className={cn("inline-block me-rise", wc)} style={entranceDelay(delay + i * stagger)}>
                {word}
              </span>
              {i < words.length - 1 && <span>&nbsp;</span>}
            </span>
          ))}
        </span>
      </>,
    );
  }

  const trigger = immediate
    ? { animate: "show" as const }
    : { whileInView: "show" as const, viewport: { once: true, margin: "0px 0px -10% 0px" } };

  const content: ReactNode = (
    <>
      <span className="sr-only">{fullText}</span>
      <motion.span
        aria-hidden
        initial="hidden"
        {...trigger}
        transition={{ staggerChildren: stagger, delayChildren: delay }}
        className="inline"
      >
        {words.map(({ word, className: wc }, i) => (
          <span key={i} className="inline-flex overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom">
            <motion.span
              className={cn("inline-block will-change-transform", wc)}
              variants={{
                hidden: { y: "110%", rotate: 4 },
                show: { y: "0%", rotate: 0, transition: { duration: 1, ease: ease.outExpo } },
              }}
            >
              {word}
            </motion.span>
            {i < words.length - 1 && <span>&nbsp;</span>}
          </span>
        ))}
      </motion.span>
    </>
  );

  return createElement(as, { className }, content);
}
