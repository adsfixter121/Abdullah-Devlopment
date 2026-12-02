"use client";

import { useEffect, type RefObject } from "react";

const TABBABLE = [
  "a[href]",
  "area[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([type='hidden'])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "iframe",
  "[contenteditable]:not([contenteditable='false'])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

/** Tabbable descendants in DOM order, skipping hidden (display:none / visibility:hidden) ones. */
export function getTabbable(root: HTMLElement): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(TABBABLE)).filter(
    (el) => !el.closest("[inert]") && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden",
  );
}

type Options = {
  /** Element to focus on activation; defaults to the first tabbable element (or the container). */
  initialFocus?: RefObject<HTMLElement | null>;
  /** Element to return focus to on deactivation; defaults to whatever was focused on activation. */
  returnFocus?: RefObject<HTMLElement | null>;
};

/**
 * While `active`, keeps Tab / Shift+Tab cycling inside `container`, moves focus into it on
 * activation and restores focus to the opener on deactivation. Deps are only `active`, so
 * re-renders of the trapped content never bounce focus around.
 */
export function useFocusTrap(
  container: RefObject<HTMLElement | null>,
  active: boolean,
  { initialFocus, returnFocus }: Options = {},
) {
  useEffect(() => {
    if (!active) return;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const back = returnFocus?.current ?? opener;

    const root = container.current;
    if (root) {
      const target = initialFocus?.current ?? getTabbable(root)[0] ?? root;
      if (target === root && !root.hasAttribute("tabindex")) root.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const el = container.current;
      if (!el) return;
      const items = getTabbable(el);
      if (!items.length) {
        e.preventDefault();
        el.focus({ preventScroll: true });
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement;
      const outside = !current || !el.contains(current);
      if (e.shiftKey && (current === first || outside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (current === last || outside)) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (back?.isConnected) back.focus({ preventScroll: true });
    };
  }, [active, container, initialFocus, returnFocus]);
}
