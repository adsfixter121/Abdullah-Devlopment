"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import Lenis from "lenis";
import { MotionConfig } from "motion/react";

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

/**
 * Inertial smooth scrolling (Lenis) + global motion config.
 * Fully disabled for users who prefer reduced motion.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const instance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      // In-page anchors are handled below (not via Lenis `anchors`): Lenis' handler doesn't
      // preventDefault, so the browser jumps instantly before the smooth scroll starts.
    });

    let raf = requestAnimationFrame(function loop(time) {
      instance.raf(time);
      raf = requestAnimationFrame(loop);
    });
    setLenis(instance);

    /**
     * Smooth-scroll same-page hash links. The only offset is the target's CSS
     * `scroll-margin-top` (globals.css), which Lenis subtracts itself — no extra JS offset.
     */
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement) || (link.target && link.target !== "_self")) return;
      const url = new URL(link.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
      const id = decodeURIComponent(url.hash.slice(1));
      const target = document.getElementById(id);
      if (!target && id !== "top") return;

      e.preventDefault();
      if (location.hash !== url.hash) history.pushState(history.state, "", url.hash);

      const go = () => {
        // Keep keyboard/AT position in sync (what native hash navigation does), without a jump.
        if (target) {
          if (!target.matches("a[href], button, input, select, textarea, [tabindex]")) {
            target.setAttribute("tabindex", "-1");
            target.style.outline = "none";
          }
          target.focus({ preventScroll: true });
        }
        instance.scrollTo(target ?? 0, { force: true });
      };
      // A click that also closes a scroll-locking overlay (mobile menu) restarts Lenis, lifts
      // `inert` and restores focus on commit; wait a frame so none of that undoes this.
      if (instance.isStopped) requestAnimationFrame(go);
      else go();
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(raf);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return (
    <LenisContext.Provider value={lenis}>
      <MotionConfig reducedMotion="user" transition={{ ease: [0.16, 1, 0.3, 1] }}>
        {children}
      </MotionConfig>
    </LenisContext.Provider>
  );
}
