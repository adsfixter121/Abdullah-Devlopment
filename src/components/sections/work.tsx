"use client";

import { AnimatePresence, LayoutGroup, motion, useMotionValue, useSpring } from "motion/react";
import { useMemo, useState, type PointerEvent } from "react";
import { works, workCategories, type WorkCategory } from "@/content/site";
import { cn, ease } from "@/lib/utils";
import { SectionHeader, serif } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { ArrowUpRight } from "@/components/ui/icons";
import { WorkVisual } from "./work-visual";

export function Work() {
  const [filter, setFilter] = useState<WorkCategory>("All");
  const [hovering, setHovering] = useState(false);

  const counts = useMemo(() => {
    const c = Object.fromEntries(workCategories.map((k) => [k, 0])) as Record<WorkCategory, number>;
    c.All = works.length;
    works.forEach((w) => c[w.category]++);
    return c;
  }, []);

  const visible = useMemo(
    () => (filter === "All" ? works : works.filter((w) => w.category === filter)),
    [filter],
  );

  // Cursor-follow "View case" pill (desktop pointers only).
  const mx = useMotionValue(-200);
  const my = useMotionValue(-200);
  const sx = useSpring(mx, { stiffness: 500, damping: 40, mass: 0.5 });
  const sy = useSpring(my, { stiffness: 500, damping: 40, mass: 0.5 });
  const onMove = (e: PointerEvent) => {
    mx.set(e.clientX);
    my.set(e.clientY);
  };

  return (
    <section id="work" className="py-24 sm:py-32" onPointerMove={onMove}>
      <div className="container-x">
        <SectionHeader
          index="02"
          eyebrow="Selected work"
          title={["Case studies with", { text: "measurable", className: `${serif} text-accent` }, "impact."]}
          description="A few recent projects where thoughtful design moved the numbers that matter."
        />

        {/* Filters */}
        <Reveal delay={0.1} blur={false} className="mt-12">
          <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
            {workCategories.map((cat) => {
              const selected = filter === cat;
              const disabled = counts[cat] === 0;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={selected}
                  disabled={disabled}
                  onClick={() => setFilter(cat)}
                  className={cn(
                    "relative flex h-10 items-center gap-2 rounded-full px-4 text-[14px] font-medium transition-colors disabled:opacity-40",
                    selected ? "text-on-inverse" : "text-ink ring-1 ring-line hover:ring-line-strong",
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId="work-filter"
                      className="absolute inset-0 -z-0 rounded-full bg-inverse"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="relative">{cat}</span>
                  <span className={cn("relative font-mono text-[11px]", selected ? "text-on-inverse/60" : "text-muted")}>
                    {counts[cat]}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <LayoutGroup>
          <motion.ul layout className="mt-10 grid gap-x-6 gap-y-14 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {visible.map((w, i) => (
                <motion.li
                  key={w.slug}
                  layout
                  initial={{ opacity: 0, y: 40, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.3 } }}
                  transition={{ duration: 0.8, delay: i * 0.06, ease: ease.outExpo }}
                  className={cn(filter === "All" && i % 2 === 1 && "md:mt-24")}
                >
                  <a
                    href="#contact"
                    onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
                    onPointerLeave={() => setHovering(false)}
                    className="group block md:cursor-none"
                    aria-label={`${w.client} — ${w.title}`}
                  >
                    <div className="relative aspect-[4/3.2] overflow-hidden rounded-[28px] bg-surface-2">
                      <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]">
                        <WorkVisual kind={w.visual} />
                      </div>
                      <div className="absolute left-4 top-4 flex gap-2">
                        <span className="rounded-full bg-white/90 px-3 py-1.5 text-[12px] font-medium text-neutral-900 backdrop-blur">
                          {w.category}
                        </span>
                        <span className="rounded-full bg-black/30 px-3 py-1.5 text-[12px] font-medium text-white backdrop-blur">
                          {w.year}
                        </span>
                      </div>
                      <div className="absolute bottom-4 right-4 rounded-2xl bg-white/90 px-4 py-3 text-neutral-900 backdrop-blur-md transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-1">
                        <p className="text-[22px] font-semibold leading-none tracking-tight">{w.metric.value}</p>
                        <p className="mt-1 text-[11px] text-neutral-500">{w.metric.label}</p>
                      </div>
                    </div>
                    <div className="mt-6 flex items-start justify-between gap-6">
                      <div>
                        <p className="text-[13px] font-medium text-muted">
                          <span className="font-mono">0{works.indexOf(w) + 1}</span> · {w.client} · {w.role}
                        </p>
                        <h3 className="mt-2 text-[clamp(1.35rem,2.2vw,1.75rem)] font-medium leading-tight tracking-[-0.03em]">
                          {w.title}
                        </h3>
                        <p className="mt-2 max-w-md text-[15px] text-muted">{w.summary}</p>
                      </div>
                      <span className="mt-1 grid size-11 shrink-0 place-items-center rounded-full ring-1 ring-line transition-all duration-500 group-hover:rotate-45 group-hover:bg-accent group-hover:text-on-accent group-hover:ring-accent md:hidden">
                        <ArrowUpRight className="size-4" />
                      </span>
                    </div>
                  </a>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>
      </div>

      <motion.div
        aria-hidden
        style={{ x: sx, y: sy }}
        className="pointer-events-none fixed left-0 top-0 z-50 hidden md:block"
      >
        <div className="-translate-x-1/2 -translate-y-1/2">
          <motion.div
            animate={{ scale: hovering ? 1 : 0, opacity: hovering ? 1 : 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 28 }}
            className="grid size-24 place-items-center rounded-full bg-accent text-[13px] font-semibold text-on-accent shadow-[0_10px_40px_-10px_var(--accent)]"
          >
            <span className="flex items-center gap-1">
              View case <ArrowUpRight className="size-3.5" />
            </span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
