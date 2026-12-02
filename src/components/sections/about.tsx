"use client";

import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { experience, profile, stats, testimonials } from "@/content/site";
import { cn, ease } from "@/lib/utils";
import { serif } from "@/components/ui/section-header";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { Counter } from "@/components/ui/counter";
import { ButtonLink } from "@/components/ui/button";
import { LocalTime } from "@/components/ui/local-time";
import { BrandMark } from "@/components/ui/brand";
import { ScrollRevealText } from "@/components/ui/scroll-reveal-text";

const inView = { once: true, margin: "0px 0px -15% 0px" } as const;

/* ── Stat tiles: each number gets a tiny visual that explains it ───────────── */

/**
 * Number that, on each `trigger`, slides out, re-enters scrambled and settles
 * digit by digit (left → right). First appearance uses the count-up.
 */
function ScrambleNumber({ value, suffix, trigger }: { value: number; suffix: string; trigger: number }) {
  const final = String(value);
  const [text, setText] = useState(final + suffix);

  useEffect(() => {
    if (!trigger) return;
    let frame = 0;
    const id = setInterval(() => {
      frame++;
      const settled = (i: number) => frame > 6 + i * 3;
      if (frame > 6 + final.length * 3) {
        clearInterval(id);
        setText(final + suffix);
        return;
      }
      setText([...final].map((d, i) => (settled(i) ? d : String(Math.floor(Math.random() * 10)))).join("") + suffix);
    }, 45);
    return () => clearInterval(id);
  }, [trigger, final, suffix]);

  if (!trigger) return <Counter value={value} suffix={suffix} />;
  return (
    <span className="relative inline-flex overflow-hidden py-[0.06em] align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={trigger}
          initial={{ y: "100%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-100%", opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.45, ease: ease.outExpo }}
          className="tabular-nums"
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function StatTile({
  value,
  suffix,
  label,
  visual,
  corner,
  delay,
}: {
  value: number;
  suffix: string;
  label: string;
  visual?: (live: boolean) => ReactNode;
  /** Small visual tucked into the empty bottom-right corner. */
  corner?: (live: boolean) => ReactNode;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { margin: "-10%" });
  const reduce = useReducedMotion();
  const live = visible && !reduce; // ambient loops only while on screen
  const [trigger, setTrigger] = useState(0);

  return (
    <Reveal
      delay={delay}
      onMouseEnter={() => !reduce && setTrigger((t) => t + 1)}
      className="card-elevated card-hover relative flex flex-col justify-between gap-6 overflow-hidden rounded-[24px] p-6"
    >
      {/* Observed element must have a real box (display: contents never intersects). */}
      <div ref={ref} aria-hidden className="h-14">
        {visual?.(live)}
      </div>
      {corner && (
        <div aria-hidden className="pointer-events-none absolute bottom-6 right-6">
          {corner(live)}
        </div>
      )}
      <div>
        <p className="text-[clamp(2.4rem,4vw,3.25rem)] font-medium leading-none tracking-[-0.05em]">
          <ScrambleNumber value={value} suffix={suffix} trigger={trigger} />
        </p>
        <p className="mt-2 text-[14px] text-muted">{label}</p>
      </div>
    </Reveal>
  );
}

/** Years → a timeline that fills, then a light sweep travels along it. */
function YearsVisual({ live }: { live: boolean }) {
  const years = ["’21", "’22", "’23", "’24", "’25", "Now"];
  return (
    <div className="flex h-full flex-col justify-end gap-2">
      {/* Triggered from the (always-sized) parent: zero-width children never report as in view */}
      <motion.div initial="hidden" whileInView="show" viewport={inView} transition={{ staggerChildren: 0.15, delayChildren: 0.3 }} className="flex gap-1.5">
        {years.slice(0, -1).map((_, i) => {
          const now = i === 4;
          return (
            <div key={i} className="relative h-2 flex-1 overflow-hidden rounded-full bg-surface-2">
              <motion.div
                variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.6, ease: ease.outExpo } } }}
                className={cn("relative h-full origin-left overflow-hidden rounded-full", now ? "bg-accent" : "bg-ink/70")}
              >
                {live && (
                  <motion.span
                    className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/60 to-transparent"
                    initial={{ x: "-120%" }}
                    animate={{ x: ["-120%", "260%"] }}
                    transition={{ duration: 1.1, delay: 1.2 + i * 0.16, repeat: Infinity, repeatDelay: 2.6, ease: "easeInOut" }}
                  />
                )}
              </motion.div>
              {now && live && (
                <motion.span
                  className="absolute inset-0 rounded-full shadow-[0_0_10px_2px_var(--accent)]"
                  animate={{ opacity: [0.15, 0.7, 0.15] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                />
              )}
            </div>
          );
        })}
      </motion.div>
      <div className="flex justify-between font-mono text-[10.5px] text-muted">
        {years.map((y) => (
          <span key={y}>{y}</span>
        ))}
      </div>
    </div>
  );
}

/** Products → a bar chart that grows in, then gently breathes like an equalizer. */
function ProductsVisual({ live }: { live: boolean }) {
  const bars = [30, 42, 36, 55, 48, 62, 58, 74, 66, 82, 78, 100];
  return (
    <motion.div initial="hidden" whileInView="show" viewport={inView} transition={{ staggerChildren: 0.04, delayChildren: 0.25 }} className="flex h-full items-end gap-1">
      {bars.map((h, i) => (
        <motion.span
          key={i}
          variants={{ hidden: { scaleY: 0 }, show: { scaleY: 1, transition: { duration: 0.7, ease: ease.outExpo } } }}
          className="flex flex-1 origin-bottom items-end"
          style={{ height: `${h}%` }}
        >
          <motion.span
            className={cn("block h-full w-full origin-bottom rounded-[3px]", i === bars.length - 1 ? "bg-accent" : "bg-ink/15")}
            animate={live ? { scaleY: [1, 0.72 + ((i * 37) % 20) / 100, 1] } : { scaleY: 1 }}
            transition={live ? { duration: 1.8 + (i % 4) * 0.35, delay: 1 + i * 0.07, repeat: Infinity, ease: "easeInOut" } : { duration: 0.3 }}
          />
        </motion.span>
      ))}
    </motion.div>
  );
}

/** Teams → faces that float in a soft wave. */
function TeamsVisual({ live }: { live: boolean }) {
  const items = [...testimonials.map((t) => ({ key: t.name, avatar: t.avatar as string | null })), { key: "more", avatar: null }];
  return (
    <div className="flex h-full items-end">
      <div className="flex -space-x-2.5">
        {items.map((it, i) => (
          <motion.span
            key={it.key}
            initial={{ opacity: 0, x: -10, scale: 0.8 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={inView}
            transition={{ delay: 0.3 + i * 0.08, type: "spring", stiffness: 300, damping: 22 }}
            className="relative"
          >
            <motion.span
              animate={live ? { y: [0, -5, 0] } : { y: 0 }}
              transition={live ? { duration: 2.4, delay: 1 + i * 0.22, repeat: Infinity, ease: "easeInOut" } : { duration: 0.3 }}
              className={cn(
                "relative grid size-11 place-items-center overflow-hidden rounded-full ring-[3px] ring-[var(--card-from)]",
                !it.avatar && "bg-surface-2 text-[12px] font-semibold",
              )}
            >
              {it.avatar ? <Image src={it.avatar} alt="" fill sizes="44px" className="object-cover" /> : "+31"}
            </motion.span>
          </motion.span>
        ))}
      </div>
    </div>
  );
}

/** Countries → a small dotted world; 12 lit locations softly breathe. */
const MAP = [
  "..####...######.",
  ".######.#######.",
  "..####..######..",
  "...##....####...",
  "....##...##..#..",
  "....##...#...##.",
  ".....#.......#..",
];
const LIT = new Set(["1-2", "1-4", "2-3", "0-9", "1-10", "1-12", "2-11", "2-9", "3-10", "4-5", "5-13", "4-13"]);
function CountriesVisual({ live }: { live: boolean }) {
  const cols = MAP[0].length;

  return (
    <div className="grid gap-[5px]" style={{ gridTemplateColumns: `repeat(${cols}, 5px)` }}>
      {MAP.flatMap((row, r) =>
        [...row].map((c, col) => {
          if (c !== "#") return <span key={`${r}-${col}`} className="size-[5px]" />;
          const lit = LIT.has(`${r}-${col}`);
          const delay = ((r * 7 + col * 3) % 10) * 0.28;
          return (
            <motion.span
              key={`${r}-${col}`}
              initial={{ opacity: 0, scale: 0.4 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={inView}
              transition={{ delay: 0.15 + (r + col) * 0.02, duration: 0.5, ease: ease.outExpo }}
              className="relative size-[5px]"
            >
              <span className={cn("absolute inset-0 rounded-full", lit ? "bg-accent/30" : "bg-ink/15")} />
              {lit && (
                <motion.span
                  className="absolute inset-0 rounded-full bg-accent shadow-[0_0_8px_1px_var(--accent)]"
                  animate={live ? { opacity: [0.25, 1, 0.25], scale: [0.8, 1.25, 0.8] } : { opacity: 0.9, scale: 1 }}
                  transition={live ? { duration: 3.2, delay, repeat: Infinity, ease: "easeInOut" } : { duration: 0.3 }}
                />
              )}
            </motion.span>
          );
        }),
      )}
    </div>
  );
}

const visuals = [YearsVisual, ProductsVisual, TeamsVisual, null] as const;

/* ── Section ─────────────────────────────────────────────────────────────── */

export function About() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 55%"] });
  const rail = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="container-x">
        {/* Statement — brightens word by word as you read */}
        <div className="max-w-5xl">
          <Eyebrow className="mb-5">About me</Eyebrow>
          <ScrollRevealText
            segments={[
              "I help ambitious teams turn",
              { text: "complex ideas", className: `${serif} text-accent` },
              "into products that feel effortless — balancing user needs, business goals and engineering reality.",
            ]}
            className="text-[clamp(2rem,4.2vw,3.6rem)] font-medium leading-[1.1] tracking-[-0.04em]"
          />
        </div>

        {/* Bento: bio + four visual stats */}
        <div className="mt-16 grid gap-4 lg:grid-cols-12">
          <Reveal className="card-elevated card-hover relative flex flex-col overflow-hidden rounded-[28px] p-7 sm:p-9 [--hover-scale:1.01] lg:col-span-6">
            <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-accent/10 blur-3xl" />
            <p className={cn(serif, "relative text-[clamp(2rem,3.4vw,2.75rem)] leading-none text-accent")}>{profile.name}</p>
            <p className="relative mt-2 text-[14px] font-medium text-muted">
              {profile.role} · {profile.company.name}
            </p>
            <div className="relative mt-8 space-y-4 text-[16.5px] leading-relaxed text-muted">
              {profile.bio.map((p, i) => (
                <p key={i} className={i === 0 ? "text-ink" : undefined}>
                  {p}
                </p>
              ))}
            </div>
            <div className="relative mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 lg:mt-auto">
              <span className="flex items-center gap-2 text-[14px] text-muted">
                <span className="relative flex size-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative size-2 rounded-full bg-emerald-500" />
                </span>
                {profile.location.split(",")[0]} · <LocalTime timeZone={profile.timezone} className="font-mono text-ink" />
              </span>
              <ButtonLink href="#contact" variant="secondary">
                Work with me
              </ButtonLink>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {stats.map((s, i) => {
              const Visual = visuals[i];
              return (
                <StatTile
                  key={s.label}
                  value={s.value}
                  suffix={s.suffix}
                  label={s.label}
                  delay={0.08 * i}
                  visual={Visual ? (live) => <Visual live={live} /> : undefined}
                  corner={Visual ? undefined : (live) => <CountriesVisual live={live} />}
                />
              );
            })}
          </div>
        </div>

        {/* Experience */}
        <div className="mt-28 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <Eyebrow className="mb-5">Experience</Eyebrow>
              <h3 className="text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.05] tracking-[-0.04em]">
                {profile.experienceYears}+ years of <span className={cn(serif, "text-accent")}>shipping</span> products.
              </h3>
              <p className="mt-5 max-w-xs text-[16px] leading-relaxed text-muted">
                From studio projects to leading design for a multi-product SaaS suite.
              </p>
            </div>
          </div>

          <ol ref={listRef} className="relative space-y-4 lg:col-span-8">
            {/* Progress rail */}
            <div aria-hidden className="absolute bottom-6 left-[27px] top-6 hidden w-px bg-line sm:block">
              <motion.div style={{ scaleY: rail }} className="h-full w-full origin-top bg-accent" />
            </div>

            {experience.map((e, i) => (
              <Reveal as="li" key={e.company} delay={i * 0.08} className="relative sm:pl-16">
                {/* Rail node */}
                <span aria-hidden className="absolute left-[21px] top-8 hidden size-[13px] sm:block">
                  {e.current && <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-50" />}
                  <span className={cn("relative block size-full rounded-full ring-4 ring-bg", e.current ? "bg-accent" : "bg-line-strong")} />
                </span>

                <article
                  className={cn(
                    "card-hover group rounded-[24px] p-6 [--hover-scale:1.015] sm:p-7",
                    e.current ? "card-elevated shadow-[0_0_0_1px_rgb(252_85_8/0.35),0_24px_60px_-30px_rgb(252_85_8/0.35)]" : "ring-1 ring-line",
                  )}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white ring-1 ring-line">
                        {e.brand ? (
                          <BrandMark slug={e.brand} className="size-6" />
                        ) : (
                          <span className="text-[17px] font-semibold text-neutral-900">{e.company.charAt(0)}</span>
                        )}
                      </span>
                      <div>
                        <h4 className="text-[20px] font-semibold leading-tight tracking-[-0.02em]">{e.role}</h4>
                        <p className="mt-1 flex items-center gap-2 text-[14.5px] text-muted">
                          {e.url ? (
                            <a href={e.url} target="_blank" rel="noopener noreferrer" className="text-ink underline-offset-4 hover:text-accent-text hover:underline">
                              {e.company}
                            </a>
                          ) : (
                            <span className="text-ink">{e.company}</span>
                          )}
                          {e.current && <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-medium text-accent-text">Current</span>}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-surface-2 px-3 py-1 font-mono text-[12px] text-muted-strong">{e.period}</span>
                  </div>

                  <p className="mt-5 max-w-2xl text-[15.5px] leading-relaxed text-muted">{e.body}</p>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {e.tags.map((t) => (
                      <li key={t} className="rounded-full px-3 py-1 text-[12px] font-medium text-muted ring-1 ring-line">
                        {t}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
