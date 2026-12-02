"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, useSyncExternalStore } from "react";
import { Moon, Sun } from "./icons";

type Theme = "light" | "dark";

const subscribe = (cb: () => void) => {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => obs.disconnect();
};
const getTheme = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

const SHOWN = { y: 0, opacity: 1, rotate: 0 };
/** `custom` = whether the swap came from a user toggle; hydration/SSR→client swaps are instant. */
const iconVariants = {
  enter: (animate: boolean) => (animate ? { y: 18, opacity: 0, rotate: -60 } : SHOWN),
  shown: SHOWN,
  exit: (animate: boolean) => (animate ? { y: -18, opacity: 0, rotate: 60 } : { opacity: 0, transition: { duration: 0 } }),
};

export function ThemeToggle() {
  const theme = useSyncExternalStore<Theme | null>(subscribe, getTheme, () => null);
  // Only animate the icon swap after an actual click, not when the real theme resolves on load.
  const [userToggled, setUserToggled] = useState(false);

  const toggle = () => {
    setUserToggled(true);
    const next: Theme = theme === "dark" ? "light" : "dark";
    const apply = () => {
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {}
    };
    // Smooth cross-fade via the View Transitions API where supported.
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (doc.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      doc.startViewTransition(apply);
    } else apply();
  };

  // SSR renders the light (Moon) icon, so keying null as "light" avoids a remount for light users.
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      className="relative grid size-10 place-items-center overflow-hidden rounded-full text-ink transition-colors hover:bg-surface-2"
    >
      <AnimatePresence mode="popLayout" initial={false} custom={userToggled}>
        <motion.span
          key={theme ?? "light"}
          custom={userToggled}
          variants={iconVariants}
          initial="enter"
          animate="shown"
          exit="exit"
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid place-items-center"
        >
          {theme === "dark" ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
