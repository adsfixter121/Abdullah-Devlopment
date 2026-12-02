"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { services } from "@/content/site";
import { cn, ease } from "@/lib/utils";
import { SectionHeader, serif } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { ArrowUpRight } from "@/components/ui/icons";

/**
 * Interactive service list: click / tap / keyboard focus opens a row (that is
 * the state `aria-expanded` reports). On mouse devices hovering previews a row
 * visually; leaving the list returns to the explicitly opened one.
 * One row is always open so the section never looks empty.
 */
export function Services() {
  const [active, setActive] = useState(0); // explicit (click / keyboard)
  const [preview, setPreview] = useState<number | null>(null); // mouse hover, visual only
  const shown = preview ?? active;

  return (
    <section id="services" className="bg-inverse py-20 text-on-inverse sm:py-24 [--muted:rgb(243_241_236/0.6)] dark:[--muted:rgb(13_13_12/0.6)]">
      <div className="container-x">
        <SectionHeader
          eyebrow="Services"
          title={["How I can help", { text: "your product", className: serif }, "grow."]}
          description="Flexible engagements — from a focused sprint to embedding with your team for the long run."
                  />

        <ul className="mt-16 border-t border-on-inverse/15" onPointerLeave={() => setPreview(null)}>
          {services.map((s, i) => {
            const open = shown === i;
            return (
              <Reveal as="li" key={s.no} delay={i * 0.06} blur={false} className="border-b border-on-inverse/15">
                  <button
                    type="button"
                    onPointerEnter={(e) => e.pointerType === "mouse" && setPreview(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => {
                      setActive(i);
                      setPreview(null);
                    }}
                    aria-expanded={active === i}
                    className="group grid w-full grid-cols-12 items-center gap-4 py-7 text-left sm:py-9"
                  >
                    <span className="col-span-2 font-mono text-[13px] text-on-inverse/50 sm:col-span-1">{s.no}</span>
                    <span
                      className={cn(
                        "col-span-8 text-[clamp(1.6rem,4vw,3.25rem)] font-medium leading-none tracking-[-0.04em] transition-all duration-500 ease-[var(--ease-out-expo)] sm:col-span-6",
                        open ? "translate-x-0 text-on-inverse" : "text-on-inverse/45 group-hover:text-on-inverse/80",
                      )}
                    >
                      {s.title}
                    </span>
                    <span className="col-span-2 flex justify-end sm:col-span-5">
                      <span
                        className={cn(
                          "grid size-12 place-items-center rounded-full transition-all duration-500 ease-[var(--ease-out-expo)]",
                          open ? "rotate-45 bg-accent text-on-accent" : "bg-on-inverse/10",
                        )}
                      >
                        <ArrowUpRight className="size-5" />
                      </span>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.6, ease: ease.outExpo }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-12 gap-4 pb-9">
                          <p className="col-span-12 max-w-md text-[17px] leading-relaxed text-on-inverse/65 sm:col-span-6 sm:col-start-2">
                            {s.summary}
                          </p>
                          <ul className="col-span-12 flex flex-wrap content-start gap-2 sm:col-span-5 sm:justify-end">
                            {s.deliverables.map((d, j) => (
                              <motion.li
                                key={d}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 + j * 0.05, duration: 0.5, ease: ease.outExpo }}
                                className="rounded-full border border-on-inverse/15 px-4 py-2 text-[13px] text-on-inverse/80"
                              >
                                {d}
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
