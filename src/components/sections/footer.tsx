"use client";

import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from "motion/react";
import { useState, useSyncExternalStore, type PointerEvent } from "react";
import { navItems, profile, works } from "@/content/site";
import { cn, ease } from "@/lib/utils";
import { useLenis } from "@/components/providers/smooth-scroll";
import { Logo } from "@/components/ui/logo";
import { BrandMark } from "@/components/ui/brand";
import { ArrowUpRight } from "@/components/ui/icons";
import { CopyEmail } from "@/components/ui/copy-email";
import { ButtonLink } from "@/components/ui/button";

const WORD = "Abdullah";

function ColumnTitle({ children }: { children: string }) {
  return <p className="font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-muted">{children}</p>;
}

const noopSubscribe = () => () => {};
const currentYear = () => new Date().getFullYear();
const buildYear = () => profile.copyrightYear;

/** Prerendered HTML carries the build-time year; the client swaps in the current year after hydration. */
function useCopyrightYear() {
  return useSyncExternalStore(noopSubscribe, currentYear, buildYear);
}

const linkCls =
  "group inline-flex items-center gap-2 text-[15px] text-ink/80 transition-colors duration-300 hover:text-ink";

export function Footer() {
  const lenis = useLenis();
  const reduce = useReducedMotion();
  const year = useCopyrightYear();

  // Cursor spotlight over the signature word.
  const mx = useMotionValue(-999);
  const my = useMotionValue(-999);
  const spotlight = useMotionTemplate`radial-gradient(240px circle at ${mx}px ${my}px, black 0%, transparent 70%)`;
  const [lit, setLit] = useState(false);
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  const toTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const word = (
    <>
      {WORD}
      <span className="font-serif font-normal italic">.</span>
    </>
  );

  return (
    <footer className="px-2 pb-2 pt-12 sm:px-3 sm:pb-3">
      <div className="card-elevated relative overflow-hidden rounded-[32px] sm:rounded-[40px]">
        <div aria-hidden className="pointer-events-none absolute -left-32 -top-32 size-96 rounded-full bg-accent/10 blur-[120px]" />

        <div className="container-x relative pt-14 sm:pt-16">
          {/* Top: identity + link columns */}
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              {/* Plain anchor on purpose: a same-document hash jump on the home page (smoothed by Lenis), a page load elsewhere. */}
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <a href="/#top" aria-label={`${profile.name} — back to top`} className="inline-block">
                <Logo className="h-11" />
              </a>
              <p className="mt-6 max-w-sm text-[15.5px] leading-relaxed text-muted">
                Senior product designer crafting calm, useful software — currently leading design at{" "}
                <a href={profile.company.url} target="_blank" rel="noopener noreferrer" className="text-ink underline-offset-4 hover:underline">
                  {profile.company.name}
                </a>
                .
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                <ButtonLink href="/#contact">Start a project</ButtonLink>
                <CopyEmail />
              </div>
            </div>

            <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
              <div>
                <ColumnTitle>Navigate</ColumnTitle>
                <ul className="mt-5 space-y-3">
                  {navItems.map((n) => (
                    <li key={n.id}>
                      <a href={`/#${n.id}`} className={linkCls}>
                        <span className="relative">
                          {n.label}
                          <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-x-100" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <ColumnTitle>Products</ColumnTitle>
                <ul className="mt-5 space-y-3">
                  {works.map((w) => (
                    <li key={w.slug}>
                      <a href={w.url} target="_blank" rel="noopener noreferrer" className={linkCls}>
                        <span className="grid size-6 place-items-center rounded-md bg-white ring-1 ring-line transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                          <BrandMark slug={w.slug} className="size-3.5" />
                        </span>
                        {w.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <ColumnTitle>Connect</ColumnTitle>
                <ul className="mt-5 space-y-3">
                  <li>
                    <a href={`mailto:${profile.email}`} className={cn(linkCls, "break-all")}>
                      {profile.email}
                    </a>
                  </li>
                  {profile.socials.map((s) => (
                    <li key={s.label}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkCls}>
                        {s.label}
                        <ArrowUpRight className="size-3.5 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
          </div>

          {/* Meta row */}
          <div className="mt-14 flex flex-col-reverse items-start justify-between gap-5 border-t border-line pt-6 sm:flex-row sm:items-center">
            <p className="text-[13px] text-muted">
              © {year} {profile.name}. All rights reserved.
            </p>
            <button
              type="button"
              onClick={toTop}
              className="group inline-flex items-center gap-3 text-[13px] font-medium text-ink"
            >
              Back to top
              <span className="grid size-10 place-items-center rounded-full ring-1 ring-line transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-1 group-hover:bg-inverse group-hover:text-on-inverse group-hover:ring-inverse">
                <ArrowUpRight className="size-4 -rotate-45" />
              </span>
            </button>
          </div>
        </div>

        {/* Signature word — letters rise in; a cursor spotlight lights it in accent */}
        <div
          aria-hidden
          onPointerMove={onMove}
          onPointerEnter={() => setLit(true)}
          onPointerLeave={() => setLit(false)}
          className="relative mt-6 select-none overflow-hidden"
        >
          {/* Triggered from the parent: the letters start clipped, so they can't observe themselves */}
          <motion.p
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "0px 0px -5% 0px" }}
            transition={{ staggerChildren: 0.05 }}
            className="flex justify-center whitespace-nowrap pb-[0.02em] text-[min(19vw,340px)] font-semibold leading-[0.78] tracking-[-0.07em] text-ink/[0.07]"
          >
            {[...WORD, "."].map((ch, i) => (
              <motion.span
                key={i}
                variants={{ hidden: { y: "70%", opacity: 0 }, show: { y: "0%", opacity: 1, transition: { duration: 1, ease: ease.outExpo } } }}
                className={cn("inline-block", ch === "." && "font-serif font-normal italic text-accent/40")}
              >
                {ch}
              </motion.span>
            ))}
          </motion.p>
          {/* Accent copy revealed only around the cursor */}
          <motion.p
            style={{ WebkitMaskImage: spotlight, maskImage: spotlight }}
            className={cn(
              "pointer-events-none absolute inset-0 flex justify-center whitespace-nowrap pb-[0.02em] text-[min(19vw,340px)] font-semibold leading-[0.78] tracking-[-0.07em] text-accent transition-opacity duration-500",
              lit ? "opacity-100" : "opacity-0",
            )}
          >
            {word}
          </motion.p>
        </div>
      </div>
    </footer>
  );
}
