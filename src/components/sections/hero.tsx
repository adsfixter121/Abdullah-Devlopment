"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { profile } from "@/content/site";
import { cn } from "@/lib/utils";
import { ENTRANCE_STYLE_HREF, entranceCss, entranceDelay } from "@/lib/motion-css";
import { SplitText } from "@/components/ui/split-text";
import { ButtonLink } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/magnetic";
import { serif } from "@/components/ui/section-header";
import { Star } from "@/components/ui/icons";
import { LocalTime } from "@/components/ui/local-time";
import { HeroPortrait } from "./hero-portrait";

/**
 * Hero entrance runs on CSS keyframes (see lib/motion-css) rather than motion's
 * `initial`, so the copy is in the server HTML and animates from first paint
 * instead of waiting for hydration (LCP).
 */
const fadeUp = (delay: number, className?: string) => ({
  className: cn("me-fade-up", className),
  style: entranceDelay(delay),
});

// Placeholder client portraits (randomuser.me) — swap for real client photos before launch.
const avatars = ["women-44", "men-32", "women-68", "men-75"].map((n) => `/images/avatars/${n}.jpg`);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.2]);
  // MotionConfig's reducedMotion doesn't touch style-bound values — gate them here.
  const copyStyle = reduce ? undefined : { y: copyY, opacity: copyOpacity };

  return (
    <section ref={sectionRef} id="top" className="relative overflow-hidden pt-32 sm:pt-40">
      <style href={ENTRANCE_STYLE_HREF} precedence="default">
        {entranceCss}
      </style>
      {/* Background: fine grid fading out from the top-left + a soft top light. No muddy blobs. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70 [background-image:linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_70%_60%_at_30%_10%,black,transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[min(1000px,100%)] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,var(--accent-soft),transparent_65%)] opacity-70 dark:opacity-35"
      />

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
        <motion.div style={copyStyle} className="lg:col-span-7">
          <div
            {...fadeUp(0.1, "inline-flex items-center gap-2.5 rounded-full bg-surface py-1.5 pl-1.5 pr-4 text-[13px] font-medium ring-1 ring-line")}
          >
            <span className="relative flex size-6 items-center justify-center rounded-full bg-accent-soft">
              <span className="absolute size-2 animate-pulse-ring rounded-full bg-accent" />
              <span className="relative size-2 rounded-full bg-accent" />
            </span>
            {profile.availability}
          </div>

          <SplitText
            as="h1"
            cssEntrance
            delay={0.2}
            stagger={0.06}
            segments={["Designing products", { text: "people love", className: `${serif} text-accent` }, "to use."]}
            className="mt-7 text-[clamp(2.9rem,7.6vw,6.5rem)] font-medium leading-[0.95] tracking-[-0.055em] min-[1800px]:text-[7.75rem]"
          />

          <p {...fadeUp(0.7, "mt-7 max-w-xl text-[18px] leading-relaxed text-muted sm:text-[19px] min-[1800px]:max-w-2xl min-[1800px]:text-[21px]")}>
            Hi, I&apos;m <span className="font-medium text-ink">{profile.name}</span> — {profile.role} at{" "}
            <a
              href={profile.company.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink underline decoration-accent/40 decoration-2 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              {profile.company.name}
            </a>
            , with {profile.experienceYears}+ years of experience. {profile.intro}
          </p>

          <div {...fadeUp(0.85, "mt-10 flex flex-wrap items-center gap-3")}>
            <Magnetic strength={0.2}>
              <ButtonLink href="#work">View selected work</ButtonLink>
            </Magnetic>
            <Magnetic strength={0.2}>
              <ButtonLink href="#contact" variant="secondary">
                Book a call
              </ButtonLink>
            </Magnetic>
          </div>

          <div {...fadeUp(1, "mt-12 flex items-center gap-4")}>
            <div className="flex -space-x-2.5">
              {avatars.map((src, i) => (
                <motion.span
                  key={src}
                  initial={{ opacity: 0, scale: 0.4, x: -12 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  transition={{ delay: 1.05 + i * 0.07, type: "spring", stiffness: 380, damping: 22 }}
                  whileHover={{ y: -4, scale: 1.08, zIndex: 10 }}
                  className="relative size-10 overflow-hidden rounded-full bg-surface-2 ring-[3px] ring-bg"
                >
                  <Image src={src} alt="" fill sizes="40px" className="object-cover" />
                </motion.span>
              ))}
              <motion.span
                initial={{ opacity: 0, scale: 0.4, x: -12 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ delay: 1.05 + avatars.length * 0.07, type: "spring", stiffness: 380, damping: 22 }}
                className="relative grid size-10 place-items-center rounded-full bg-accent text-[11px] font-semibold text-on-accent ring-[3px] ring-bg"
                aria-hidden
              >
                35+
              </motion.span>
            </div>
            <div>
              <div className="flex items-center gap-0.5 text-accent">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5" />
                ))}
                <span className="ml-1.5 text-[14px] font-semibold text-ink">4.9/5</span>
              </div>
              <p className="text-[13px] text-muted">Trusted by 35+ teams worldwide</p>
            </div>
          </div>
        </motion.div>

        <div className="lg:col-span-5">
          <HeroPortrait scrollProgress={scrollYProgress} />
        </div>
      </div>

      {/* Editorial meta bar */}
      <div {...fadeUp(1.3, "container-x relative mt-20 lg:mt-24")}>
        <div className="grid grid-cols-2 items-center gap-4 border-t border-line py-6 text-[13px] text-muted sm:grid-cols-3">
          <p className="flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative size-2 rounded-full bg-emerald-500" />
            </span>
            <span>
              {profile.location.split(",")[0]} · <LocalTime timeZone={profile.timezone} className="font-mono text-ink" />
            </span>
          </p>

          <a
            href="#about"
            aria-label="Scroll to about section"
            className="group hidden items-center justify-center gap-3 justify-self-center sm:flex"
          >
            <span className="relative flex h-9 w-[22px] justify-center rounded-full ring-1 ring-line-strong transition-colors group-hover:ring-accent">
              <motion.span
                animate={reduce ? undefined : { y: [6, 16, 6], opacity: [1, 0.2, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-0 h-1.5 w-1 rounded-full bg-accent"
              />
            </span>
            <span className="uppercase tracking-[0.18em] transition-colors group-hover:text-ink">Scroll</span>
          </a>

          <p className="justify-self-end text-right">
            {profile.role} <span className="text-ink">@ {profile.company.name}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
