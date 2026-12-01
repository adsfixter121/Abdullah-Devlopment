"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { navItems, profile } from "@/content/site";
import { cn, ease } from "@/lib/utils";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useLenis } from "@/components/providers/smooth-scroll";
import { ArrowUpRight } from "@/components/ui/icons";

/** Tracks which section is in the viewport's reading band. */
function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [ids]);
  return active;
}

export function Navbar() {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const lenis = useLenis();
  const active = useActiveSection(navItems.map((n) => n.id));

  // Navbar stays pinned; only its glass intensifies once the page scrolls.
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  // Lock scroll + close on Escape while mobile menu is open.
  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lenis]);

  const indicator = hovered ?? active;

  return (
    <>
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-accent"
        style={{ scaleX: progress }}
      />

      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: ease.outExpo }}
        className="fixed inset-x-0 top-3 z-50 sm:top-4"
      >
        <div className="container-x">
          <nav
            aria-label="Primary"
            className={cn(
              // Frosted glass: translucent fill + blur/saturate + hairline border + inner top highlight
              "relative flex h-16 items-center justify-between rounded-full pl-3 pr-2 ring-1 backdrop-blur-2xl backdrop-saturate-[1.8] transition-[background-color,box-shadow,--tw-ring-color] duration-500 sm:pl-5",
              "shadow-[inset_0_1px_0_0_rgb(255_255_255/0.45),0_10px_40px_-16px_rgb(0_0_0/0.18)] dark:shadow-[inset_0_1px_0_0_rgb(255_255_255/0.06),0_10px_40px_-16px_rgb(0_0_0/0.6)]",
              scrolled || open
                ? "bg-surface/70 ring-line-strong dark:bg-surface/60"
                : "bg-surface/30 ring-line dark:bg-surface/25",
            )}
          >
            <a href="#top" className="group flex items-center gap-2.5" aria-label={`${profile.name} — home`}>
              <span className="grid size-9 place-items-center rounded-full bg-inverse text-[13px] font-semibold text-on-inverse transition-transform duration-500 group-hover:rotate-[-12deg]">
                AN
              </span>
              <span className="hidden text-[15px] font-semibold tracking-tight sm:block">
                {profile.name}
              </span>
            </a>

            <ul className="hidden items-center lg:flex" onMouseLeave={() => setHovered(null)}>
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onMouseEnter={() => setHovered(item.id)}
                    aria-current={active === item.id ? "true" : undefined}
                    className={cn(
                      "relative block px-4 py-2 text-[14px] font-medium transition-colors",
                      indicator === item.id ? "text-ink" : "text-muted hover:text-ink",
                    )}
                  >
                    {indicator === item.id && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-surface-2"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-1">
              <ThemeToggle />
              <a
                href="#contact"
                className="group hidden h-11 items-center gap-2 rounded-full bg-inverse pl-5 pr-4 text-[14px] font-medium text-on-inverse transition-transform active:scale-95 sm:inline-flex"
              >
                Let&apos;s talk
                <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
              </a>
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className="relative grid size-11 place-items-center rounded-full bg-surface-2 lg:hidden"
              >
                <span className="relative block h-3 w-[18px]">
                  <span
                    className={cn(
                      "absolute left-0 h-[1.5px] w-full bg-ink transition-all duration-500 ease-[var(--ease-out-expo)]",
                      open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0",
                    )}
                  />
                  <span
                    className={cn(
                      "absolute left-0 h-[1.5px] w-full bg-ink transition-all duration-500 ease-[var(--ease-out-expo)]",
                      open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0",
                    )}
                  />
                </span>
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 44px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            transition={{ duration: 0.8, ease: ease.inOutQuint }}
            className="fixed inset-0 z-40 flex flex-col bg-bg px-4 pb-10 pt-28 lg:hidden"
          >
            <ul className="flex flex-col">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.25 + i * 0.05, duration: 0.7, ease: ease.outExpo }}
                  className="border-b border-line"
                >
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-4 text-[2.4rem] font-medium tracking-[-0.04em]"
                  >
                    {item.label}
                    <span className="font-mono text-sm text-muted">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-auto flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted"
            >
              {profile.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="hover:text-ink">
                  {s.label}
                </a>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
