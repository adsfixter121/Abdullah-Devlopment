"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/content/site";
import { cn } from "@/lib/utils";
import { Check, Copy } from "./icons";

/** Copy-to-clipboard state with a self-clearing timer (cleared on unmount). */
function useCopy(text: string, resetAfter: number) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), resetAfter);
    } catch {
      window.location.href = `mailto:${text}`;
    }
  };

  return { copied, copy };
}

function SwapIcon({ copied, duration, children }: { copied: boolean; duration: number; children: React.ReactNode }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={copied ? "ok" : "copy"}
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.4, opacity: 0 }}
        transition={{ duration }}
        className="grid place-items-center"
      >
        {children}
      </motion.span>
    </AnimatePresence>
  );
}

/**
 * Copies the email with inline confirmation; falls back to mailto if the clipboard is unavailable.
 * - `card`: large tile for the dark contact panel.
 * - `pill`: compact outlined pill (footer).
 */
export function CopyEmail({ variant = "pill", className }: { variant?: "card" | "pill"; className?: string }) {
  const { copied, copy } = useCopy(profile.email, variant === "card" ? 2000 : 1800);
  const status = (
    <span role="status" className="sr-only">
      {copied ? "Email copied to clipboard" : ""}
    </span>
  );

  if (variant === "card") {
    return (
      <button
        type="button"
        onClick={copy}
        className={cn(
          "card-hover group flex w-full items-center justify-between gap-4 rounded-2xl bg-on-inverse/[0.06] p-5 text-left ring-1 ring-on-inverse/10 [--hover-scale:1.02] hover:bg-on-inverse/10",
          className,
        )}
      >
        <span>
          <span className="block text-[12px] uppercase tracking-[0.14em] text-on-inverse/50">Email</span>
          <span className="mt-1 block text-[17px] font-medium sm:text-[19px]">{profile.email}</span>
        </span>
        <span className="relative grid size-10 shrink-0 place-items-center rounded-full bg-on-inverse/10">
          <SwapIcon copied={copied} duration={0.25}>
            {copied ? <Check className="size-4 text-accent" /> : <Copy className="size-4" />}
          </SwapIcon>
        </span>
        {status}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "group inline-flex h-12 items-center gap-2.5 rounded-full px-5 text-[15px] font-medium ring-1 ring-line transition-[box-shadow,background-color] duration-300 hover:bg-surface-2/60 hover:ring-line-strong",
        className,
      )}
    >
      <span className="relative grid size-4 place-items-center">
        <SwapIcon copied={copied} duration={0.2}>
          {copied ? <Check className="size-4 text-emerald-500" /> : <Copy className="size-4 text-muted transition-colors group-hover:text-ink" />}
        </SwapIcon>
      </span>
      {copied ? "Copied" : "Copy email"}
      {status}
    </button>
  );
}
