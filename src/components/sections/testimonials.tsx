"use client";

import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { testimonials } from "@/content/site";
import { cn, ease } from "@/lib/utils";
import { SectionHeader, serif } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { ArrowLeft, ArrowRight, Star } from "@/components/ui/icons";

const AUTOPLAY_MS = 7000;
const total = testimonials.length;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Accessible carousel: autoplay with visible progress, pauses on hover/focus/
 * hidden tab, swipe/drag, arrow-key navigation, and live-region announcements.
 */
export function Testimonials() {
  const [[index, dir], setState] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const regionRef = useRef<HTMLDivElement>(null);

  const go = useCallback((delta: number) => {
    setState(([i]) => [(i + delta + total) % total, delta]);
  }, []);
  const goTo = (i: number) => setState(([cur]) => [i, i > cur ? 1 : -1]);

  // Pause autoplay when tab is hidden.
  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    if (paused || reduce) return;
    const id = setTimeout(() => go(1), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [index, paused, reduce, go]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -400) go(1);
    else if (info.offset.x > 60 || info.velocity.x > 400) go(-1);
  };

  const t = testimonials[index];

  return (
    <section id="testimonials" className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeader
          index="05"
          eyebrow="Testimonials"
          title={["Kind words from", { text: "great people.", className: `${serif} text-accent` }]}
          action={
            <div className="flex items-center gap-3">
              <span className="text-[44px] font-medium leading-none tracking-[-0.05em]">4.9</span>
              <div>
                <div className="flex gap-0.5 text-accent">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4" />
                  ))}
                </div>
                <p className="mt-1 text-[13px] text-muted">Average client rating</p>
              </div>
            </div>
          }
        />

        <Reveal delay={0.1} className="mt-14">
          <div
            ref={regionRef}
            role="region"
            aria-roledescription="carousel"
            aria-label="Client testimonials"
            tabIndex={0}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setPaused(false)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") go(1);
              if (e.key === "ArrowLeft") go(-1);
            }}
            className="relative overflow-hidden rounded-[32px] bg-surface p-7 ring-1 ring-line sm:p-12 lg:p-16"
          >
            <span aria-hidden className={cn(serif, "pointer-events-none absolute right-8 top-0 select-none text-[12rem] leading-none text-accent/10")}>
              &rdquo;
            </span>

            <div className="relative grid min-h-[300px] sm:min-h-[260px]" aria-live={paused ? "polite" : "off"}>
              <AnimatePresence mode="popLayout" initial={false} custom={dir}>
                <motion.figure
                  key={index}
                  custom={dir}
                  variants={{
                    enter: (d: number) => ({ opacity: 0, x: d * 60, filter: "blur(6px)" }),
                    center: { opacity: 1, x: 0, filter: "blur(0px)" },
                    exit: (d: number) => ({ opacity: 0, x: d * -60, filter: "blur(6px)" }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.7, ease: ease.outExpo }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragEnd={onDragEnd}
                  className="col-start-1 row-start-1 cursor-grab active:cursor-grabbing"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${total}`}
                >
                  <blockquote className="max-w-4xl text-[clamp(1.4rem,3vw,2.5rem)] font-medium leading-[1.2] tracking-[-0.03em]">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-10 flex items-center gap-4">
                    <span className="grid size-14 place-items-center rounded-full bg-inverse text-[15px] font-semibold text-on-inverse">
                      {t.initials}
                    </span>
                    <div>
                      <p className="text-[17px] font-semibold tracking-tight">{t.name}</p>
                      <p className="text-[14px] text-muted">
                        {t.role}, {t.company}
                      </p>
                    </div>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className="relative mt-12 flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-2" role="group" aria-label="Choose testimonial">
                {testimonials.map((item, i) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Show testimonial ${i + 1}: ${item.name}`}
                    aria-current={i === index}
                    className="group relative h-10 px-1"
                  >
                    <span className="relative block h-[3px] w-10 overflow-hidden rounded-full bg-line-strong sm:w-16">
                      {i === index && (
                        <motion.span
                          key={`${index}-${paused}`}
                          className="absolute inset-0 origin-left rounded-full bg-accent"
                          initial={{ scaleX: paused || reduce ? 1 : 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: paused || reduce ? 0 : AUTOPLAY_MS / 1000, ease: "linear" }}
                        />
                      )}
                      {i < index && <span className="absolute inset-0 rounded-full bg-ink/40" />}
                    </span>
                  </button>
                ))}
                <span className="ml-3 font-mono text-[13px] text-muted">
                  <span className="text-ink">{pad(index + 1)}</span> / {pad(total)}
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous testimonial"
                  className="grid size-12 place-items-center rounded-full ring-1 ring-line transition-all hover:bg-inverse hover:text-on-inverse active:scale-90"
                >
                  <ArrowLeft className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next testimonial"
                  className="grid size-12 place-items-center rounded-full bg-inverse text-on-inverse transition-all hover:bg-accent hover:text-on-accent active:scale-90"
                >
                  <ArrowRight className="size-5" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
