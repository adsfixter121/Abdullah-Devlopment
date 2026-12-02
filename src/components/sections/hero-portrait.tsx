"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useState, type PointerEvent, type ReactNode } from "react";
import { profile, works } from "@/content/site";
import { cn, ease } from "@/lib/utils";
import { entranceDelay } from "@/lib/motion-css";
import { Sparkle } from "@/components/ui/icons";
import { BrandMark } from "@/components/ui/brand";

/** Floating glass chip: entrance on mount, then a slow perpetual drift. */
function FloatChip({
  children,
  className,
  delay,
  from,
  drift = 8,
  period = 6,
}: {
  children: ReactNode;
  className?: string;
  delay: number;
  from: "left" | "right";
  drift?: number;
  period?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, x: from === "left" ? -24 : 24, filter: "blur(8px)" }}
      animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
      transition={{ delay, duration: 1, ease: ease.outExpo }}
      className={cn("absolute z-20", className)}
    >
      <motion.div
        animate={reduce ? undefined : { y: [0, -drift, 0] }}
        transition={{ duration: period, repeat: Infinity, ease: "easeInOut", delay: delay + 1 }}
        className="rounded-2xl bg-surface/80 shadow-[0_24px_60px_-24px_rgb(0_0_0/0.35)] ring-1 ring-line backdrop-blur-xl backdrop-saturate-150"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/** Cycles through the products currently being designed. */
function NowDesigning() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((v) => (v + 1) % works.length), 2600);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-white/12 py-1 pl-2.5 pr-1.5 text-[12px] font-medium text-white ring-1 ring-white/15 backdrop-blur-md">
      <span className="relative flex size-2">
        <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-70" />
        <span className="relative size-2 rounded-full bg-emerald-400" />
      </span>
      <span className="text-white/60">Now designing</span>
      {/* Ticker: logo + name slide together; fixed box so the chip never jumps */}
      <span className="relative inline-flex h-5 w-[92px] overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={works[i].slug}
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "-110%", opacity: 0 }}
            transition={{ duration: 0.55, ease: ease.outExpo }}
            className="absolute inset-0 flex items-center gap-2 whitespace-nowrap"
          >
            <span className="grid size-5 shrink-0 place-items-center rounded-md bg-white p-[3px] shadow-sm">
              <BrandMark slug={works[i].slug} className="size-full" />
            </span>
            <span className="leading-none">{works[i].name}</span>
          </motion.span>
        </AnimatePresence>
      </span>
    </div>
  );
}

export function HeroPortrait({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  // Style-bound values ignore MotionConfig reducedMotion — gate zoom + tilt explicitly.
  const reduce = useReducedMotion();
  // Scroll: gentle zoom anchored to the top edge — the head is never cropped.
  const imgScale = useTransform(scrollProgress, [0, 1], [1, 1.08]);

  // Pointer: subtle 3D tilt + a soft spotlight that follows the cursor.
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotY = useSpring(useTransform(px, [0, 1], [-5, 5]), { stiffness: 150, damping: 20 });
  const rotX = useSpring(useTransform(py, [0, 1], [5, -5]), { stiffness: 150, damping: 20 });
  const lightX = useTransform(px, (v) => `${v * 100}%`);
  const lightY = useTransform(py, (v) => `${v * 100}%`);
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${lightX} ${lightY}, rgb(255 255 255 / 0.16), transparent 60%)`;
  const [hover, setHover] = useState(false);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
    setHover(false);
  };

  return (
    <div className="relative mx-auto w-full max-w-[440px] [perspective:1400px] lg:ml-auto lg:mr-0 min-[1800px]:max-w-[540px]">
      {/* Layered backplates — crisp editorial depth instead of a muddy glow */}
      <motion.div
        aria-hidden
        initial={{ rotate: 0, opacity: 0 }}
        animate={{ rotate: 3.5, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1.4, ease: ease.outExpo }}
        className="absolute inset-0 rounded-[34px] bg-surface/60 ring-1 ring-line-strong"
      />
      <motion.div
        aria-hidden
        initial={{ rotate: 0, opacity: 0 }}
        animate={{ rotate: -2.5, opacity: 1 }}
        transition={{ delay: 0.65, duration: 1.4, ease: ease.outExpo }}
        className="absolute inset-0 rounded-[34px] border border-dashed border-line-strong"
      />
      <motion.span
        aria-hidden
        initial={{ scale: 0, rotate: -90 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 200, damping: 14 }}
        className="absolute -right-3 -top-4 z-30 text-accent"
      >
        <Sparkle className="size-8 motion-safe:animate-[spin_12s_linear_infinite]" />
      </motion.span>

      {/* Card — entrance is CSS (lift on the wrapper, reveal on the card) so the
          preloaded portrait paints from first frame without waiting for hydration.
          The wrapper carries the perspective for the card's pointer tilt. */}
      <div className="me-lift relative z-10 [perspective:1400px]" style={entranceDelay(0.2)}>
      <motion.div
        onPointerMove={onMove}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
        onPointerLeave={onLeave}
        style={reduce ? { transformStyle: "preserve-3d", ...entranceDelay(0.2) } : { rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d", ...entranceDelay(0.2) }}
        className="me-card relative z-10 aspect-[4/5] overflow-hidden rounded-[32px] bg-surface-2 shadow-[0_40px_100px_-40px_rgb(0_0_0/0.45)] ring-1 ring-line"
      >
        <motion.div style={reduce ? { transformOrigin: "50% 0%" } : { scale: imgScale, transformOrigin: "50% 0%" }} className="absolute inset-0">
          <Image
            src={profile.portrait}
            alt={`Portrait of ${profile.name}`}
            fill
            preload
            sizes="(min-width: 1800px) 540px, (min-width: 1024px) 440px, 90vw"
            className="object-cover object-[50%_0%]"
          />
        </motion.div>

        {/* Cursor spotlight */}
        <motion.div
          aria-hidden
          style={{ backgroundImage: spotlight }}
          className={cn("pointer-events-none absolute inset-0 mix-blend-soft-light transition-opacity duration-500", hover ? "opacity-100" : "opacity-0")}
        />
        {/* Legibility gradient */}
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

        <div className="absolute inset-x-5 bottom-5 text-white sm:inset-x-6 sm:bottom-6">
          <NowDesigning />
          <p className="mt-4 text-[22px] font-semibold leading-none tracking-[-0.02em]">{profile.name}</p>
          <p className="mt-1.5 text-[14px] text-white/70">
            {profile.role} · {profile.company.name}
          </p>
        </div>
      </motion.div>
      </div>

      {/* Floating chips */}
      <FloatChip from="left" delay={1.05} className="left-3 top-[14%] sm:-left-12" drift={7} period={6}>
        <div className="p-4">
          <p className="text-[34px] font-semibold leading-none tracking-[-0.045em]">
            {profile.experienceYears}
            <span className="text-accent">+</span>
          </p>
          <p className="mt-1.5 text-[12px] font-medium leading-snug text-muted">
            Years of
            <br />
            experience
          </p>
        </div>
      </FloatChip>

      <FloatChip from="right" delay={1.2} className="right-3 top-[48%] sm:-right-10" drift={9} period={7}>
        <div className="flex items-center gap-3 py-3 pl-3 pr-4">
          <span className="grid size-10 place-items-center rounded-xl bg-accent text-on-accent">
            <Sparkle className="size-5" />
          </span>
          <div>
            <p className="text-[15px] font-semibold leading-tight">{works.length} SaaS products</p>
            <p className="text-[12px] text-muted">live in production</p>
          </div>
        </div>
      </FloatChip>
    </div>
  );
}
