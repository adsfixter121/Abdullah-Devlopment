"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { faqs, profile } from "@/content/site";
import { cn, ease } from "@/lib/utils";
import { serif } from "@/components/ui/section-header";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitText } from "@/components/ui/split-text";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Plus } from "@/components/ui/icons";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="faq" className="py-20 sm:py-24">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Eyebrow className="mb-5">
              FAQ
            </Eyebrow>
            <SplitText
              segments={["Questions,", { text: "answered.", className: `${serif} text-accent` }]}
              className="text-[clamp(2.25rem,4.6vw,4rem)] font-medium leading-[1.02] tracking-[-0.04em]"
            />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-muted">
                Can&apos;t find what you&apos;re looking for? Reach out at{" "}
                <a href={`mailto:${profile.email}`} className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-accent">
                  {profile.email}
                </a>
              </p>
              <div className="mt-8">
                <ButtonLink href="#contact" variant="secondary">
                  Ask a question
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>

        <ul className="lg:col-span-7">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            const btnId = `${baseId}-q-${i}`;
            const panelId = `${baseId}-a-${i}`;
            return (
              <Reveal as="li" key={f.q} delay={i * 0.05} blur={false} className="border-b border-line first:border-t">
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-6 py-7 text-left"
                  >
                    <span
                      className={cn(
                        "text-[clamp(1.1rem,1.8vw,1.35rem)] font-medium tracking-[-0.02em] transition-colors",
                        isOpen ? "text-ink" : "text-ink/80 group-hover:text-ink",
                      )}
                    >
                      {f.q}
                    </span>
                    <span
                      className={cn(
                        "grid size-10 shrink-0 place-items-center rounded-full transition-all duration-500 ease-[var(--ease-out-expo)]",
                        isOpen ? "rotate-[135deg] bg-accent text-on-accent" : "bg-surface-2 group-hover:bg-line-strong",
                      )}
                    >
                      <Plus className="size-4" />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.55, ease: ease.outExpo }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-xl pb-8 pr-14 text-[16px] leading-relaxed text-muted">{f.a}</p>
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
