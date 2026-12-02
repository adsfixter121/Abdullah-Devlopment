"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { navItems, profile } from "@/content/site";
import { cn, ease } from "@/lib/utils";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Logo } from "@/components/ui/logo";
import { useLenis } from "@/components/providers/smooth-scroll";
import { ArrowUpRight } from "@/components/ui/icons";
import { useFocusTrap } from "@/hooks/use-focus-trap";

type NavId = (typeof navItems)[number]["id"];

const NAV_IDS: ReadonlySet<string> = new Set(navItems.map((n) => n.id));

/** Sections without their own nav item borrow a parent's highlight (or none). */
const SECTION_ALIAS: Readonly<Record<string, NavId | null>> = {
  top: null,
  showcase: "work",
  faq: null,
  insights: null,
};

const toNavId = (sectionId: string): NavId | null =>
  sectionId in SECTION_ALIAS ? SECTION_ALIAS[sectionId] : NAV_IDS.has(sectionId) ? (sectionId as NavId) : null;

/** Viewport fraction used as the "reading line": the section whose top has passed it is current. */
const READING_LINE = 0.4;

/**
 * Tracks which nav item matches the section in view. Every `main section[id]` is observed (not
 * just nav targets) so sections without a nav item (FAQ, Insights…) don't leave a stale highlight.
 * The IntersectionObserver only fires when a section edge crosses the reading line; the current
 * section is then resolved from live geometry, so simultaneous/out-of-order entries can't pick the
 * wrong one. A scroll-end check covers a short last section that can never reach the line.
 */
function useActiveSection() {
  const [active, setActive] = useState<NavId | null>(null);
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    if (!sections.length) return;

    let raf = 0;
    const resolve = () => {
      raf = 0;
      const line = window.innerHeight * READING_LINE;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let current: HTMLElement | null = atBottom ? sections[sections.length - 1] : null;
      if (!current) {
        for (const el of sections) {
          if (el.getBoundingClientRect().top <= line) current = el;
          else break;
        }
      }
      setActive(current ? toNavId(current.id) : null);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(resolve);
    };

    const obs = new IntersectionObserver(schedule, {
      // Zero-height band at the reading line: fires exactly when a section boundary crosses it.
      rootMargin: `-${READING_LINE * 100}% 0px -${100 - READING_LINE * 100}% 0px`,
      threshold: 0,
    });
    sections.forEach((el) => obs.observe(el));
    window.addEventListener("scrollend", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    schedule();

    return () => {
      obs.disconnect();
      window.removeEventListener("scrollend", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(raf);
    };
  }, []);
  return active;
}

/** Marks everything outside `keep` (siblings up the tree to <body>) inert; returns an undo. */
function inertOutside(keep: HTMLElement) {
  const touched: HTMLElement[] = [];
  for (let node: HTMLElement | null = keep; node && node !== document.body; node = node.parentElement) {
    const parent: HTMLElement | null = node.parentElement;
    if (!parent) break;
    for (const sib of Array.from<Element>(parent.children)) {
      if (sib === node || !(sib instanceof HTMLElement) || sib.inert) continue;
      if (sib instanceof HTMLScriptElement || sib instanceof HTMLStyleElement) continue;
      sib.inert = true;
      touched.push(sib);
    }
  }
  return () => touched.forEach((el) => (el.inert = false));
}

export function Navbar() {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const lenis = useLenis();
  const active = useActiveSection();
  const shellRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  // Mobile menu: focus first link, trap Tab within header + menu, return focus to the toggle.
  useFocusTrap(shellRef, open, { initialFocus: firstLinkRef, returnFocus: toggleRef });

  // Navbar stays pinned; only its glass intensifies once the page scrolls.
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  // Lock scroll, make the page behind inert + close on Escape while mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const restoreInert = shellRef.current ? inertOutside(shellRef.current) : undefined;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      restoreInert?.();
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

      <div ref={shellRef}>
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
                "relative flex h-16 items-center justify-between rounded-full px-2.5 ring-1 backdrop-blur-xl backdrop-saturate-150 transition-[background-color,box-shadow,--tw-ring-color] duration-500",
                "shadow-[inset_0_1px_0_0_rgb(255_255_255/0.45),0_10px_40px_-16px_rgb(0_0_0/0.18)] dark:shadow-[inset_0_1px_0_0_rgb(255_255_255/0.06),0_10px_40px_-16px_rgb(0_0_0/0.6)]",
                scrolled || open
                  ? "bg-surface/70 ring-line-strong dark:bg-surface/60"
                  : "bg-surface/30 ring-line dark:bg-surface/25",
              )}
            >
              <a
                href="#top"
                aria-label={`${profile.name} — back to top`}
                className="flex items-center rounded-full transition-[transform,translate,scale,opacity] duration-500 ease-[var(--ease-out-expo)] hover:opacity-80 active:scale-[0.97]"
              >
                <Logo variant="full" preload className="h-11" />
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
                  ref={toggleRef}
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
                      ref={i === 0 ? firstLinkRef : undefined}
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
      </div>
    </>
  );
}
