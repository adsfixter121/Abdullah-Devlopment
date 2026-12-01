"use client";

import Image from "next/image";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, type PointerEvent } from "react";
import { profile } from "@/content/site";
import { ease } from "@/lib/utils";
import { SplitText } from "@/components/ui/split-text";
import { ButtonLink } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/magnetic";
import { serif } from "@/components/ui/section-header";
import { Star, Sparkle } from "@/components/ui/icons";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24, filter: "blur(10px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 1, delay, ease: ease.outExpo },
});

// Placeholder client portraits (randomuser.me) — swap for real client photos before launch.
const avatars = ["women-44", "men-32", "women-68", "men-75"].map((n) => `/images/avatars/${n}.jpg`);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  // Subtle 3D tilt on the portrait card.
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 150, damping: 20 });
  const sry = useSpring(ry, { stiffness: 150, damping: 20 });
  const onTilt = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 8);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 8);
  };
  const resetTilt = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <section ref={sectionRef} id="top" className="relative overflow-hidden pb-20 pt-32 sm:pt-40 lg:pb-28">
      {/* Ambient glow */}
      <div aria-hidden className="pointer-events-none absolute -right-40 top-10 size-[620px] rounded-full bg-accent/20 blur-[140px] dark:bg-accent/15" />
      <div aria-hidden className="pointer-events-none absolute inset-0 [background-image:linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_30%_20%,black,transparent_70%)] opacity-60" />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <motion.div style={{ y: copyY }} className="lg:col-span-7">
          <motion.div {...fadeUp(0.1)} className="inline-flex items-center gap-2.5 rounded-full bg-surface py-1.5 pl-1.5 pr-4 text-[13px] font-medium ring-1 ring-line">
            <span className="relative flex size-6 items-center justify-center rounded-full bg-accent-soft">
              <span className="absolute size-2 animate-pulse-ring rounded-full bg-accent" />
              <span className="relative size-2 rounded-full bg-accent" />
            </span>
            {profile.availability}
          </motion.div>

          <SplitText
            as="h1"
            immediate
            delay={0.2}
            stagger={0.06}
            segments={[
              "Designing products",
              { text: "people love", className: `${serif} text-accent` },
              "to use.",
            ]}
            className="mt-7 text-[clamp(2.9rem,8vw,6.75rem)] font-medium leading-[0.95] tracking-[-0.055em]"
          />

          <motion.p {...fadeUp(0.7)} className="mt-7 max-w-xl text-[18px] leading-relaxed text-muted sm:text-[19px]">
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
          </motion.p>

          <motion.div {...fadeUp(0.85)} className="mt-10 flex flex-wrap items-center gap-3">
            <Magnetic strength={0.2}>
              <ButtonLink href="#work">View selected work</ButtonLink>
            </Magnetic>
            <Magnetic strength={0.2}>
              <ButtonLink href="#contact" variant="secondary">
                Book a call
              </ButtonLink>
            </Magnetic>
          </motion.div>

          <motion.div {...fadeUp(1)} className="mt-12 flex items-center gap-4">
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
          </motion.div>
        </motion.div>

        {/* Portrait */}
        <div className="relative lg:col-span-5 [perspective:1200px]">
          <motion.div
            onPointerMove={onTilt}
            onPointerLeave={resetTilt}
            style={{ rotateX: srx, rotateY: sry, transformStyle: "preserve-3d" }}
            className="relative mx-auto aspect-[4/5] w-full max-w-[480px]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, clipPath: "inset(12% 12% 12% 12% round 40px)" }}
              animate={{ opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0% round 32px)" }}
              transition={{ duration: 1.4, delay: 0.2, ease: ease.outExpo }}
              className="absolute inset-0 overflow-hidden rounded-[32px] bg-surface-2 ring-1 ring-line"
            >
              <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0 -top-[10%] h-[120%]">
                <Image
                  src={profile.portrait}
                  alt={`Portrait of ${profile.name}`}
                  fill
                  preload
                  sizes="(min-width: 1024px) 480px, 90vw"
                  className="object-cover object-[50%_20%]"
                />
              </motion.div>
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between text-white">
                <div>
                  <p className="text-[20px] font-semibold tracking-tight">{profile.name}</p>
                  <p className="text-[14px] text-white/70">{profile.role}</p>
                </div>
                <span className="rounded-full bg-white/15 px-3 py-1.5 text-[12px] font-medium backdrop-blur-md">
                  {profile.location.split(",")[0]}
                </span>
              </div>
            </motion.div>

            {/* Floating stat chips */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1, duration: 1, ease: ease.outExpo }}
              style={{ z: 60 }}
              className="absolute left-2 top-10 rounded-2xl bg-surface/90 p-4 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.25)] ring-1 ring-line backdrop-blur-xl sm:-left-10"
            >
              <p className="text-[34px] font-semibold leading-none tracking-[-0.04em]">
                {profile.experienceYears}<span className="text-accent">+</span>
              </p>
              <p className="mt-1.5 text-[12px] font-medium text-muted">Years of
                <br />experience</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.25, duration: 1, ease: ease.outExpo }}
              style={{ z: 80 }}
              className="absolute right-2 top-1/2 flex items-center gap-3 rounded-2xl bg-surface/90 py-3 pl-3 pr-4 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.25)] ring-1 ring-line backdrop-blur-xl sm:-right-8"
            >
              <span className="grid size-10 place-items-center rounded-xl bg-accent text-on-accent">
                <Sparkle className="size-5" />
              </span>
              <div>
                <p className="text-[15px] font-semibold leading-tight">60+ products</p>
                <p className="text-[12px] text-muted">shipped to market</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Rotating badge */}
          <motion.a
            href="#about"
            aria-label="Scroll to about section"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.4, duration: 1, ease: ease.outExpo }}
            className="group absolute -top-10 right-4 grid size-28 place-items-center rounded-full bg-inverse text-on-inverse ring-[6px] ring-bg sm:-right-4"
          >
            <svg viewBox="0 0 100 100" className="absolute inset-0 size-full animate-[spin_14s_linear_infinite]" aria-hidden>
              <defs>
                <path id="badge-circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
              </defs>
              <text className="fill-current text-[9.5px] font-medium uppercase">
                <textPath href="#badge-circle" textLength="230" lengthAdjust="spacing">Scroll to explore • Scroll to explore •</textPath>
              </text>
            </svg>
            <span className="text-2xl transition-transform duration-500 group-hover:translate-y-1">↓</span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
