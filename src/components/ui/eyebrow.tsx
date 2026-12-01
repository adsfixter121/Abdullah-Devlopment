"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { cn, ease } from "@/lib/utils";

/**
 * Minimal section label: a short, quiet mono caption above the title.
 * `live` prefixes a small status dot (used for the current role).
 */
export function Eyebrow({ live, children, className }: { live?: boolean; children: ReactNode; className?: string }) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.7, ease: ease.outExpo }}
      className={cn("flex items-center gap-2 font-mono text-[13px] font-medium uppercase tracking-[0.08em] text-muted", className)}
    >
      {live && (
        <span className="relative flex size-1.5" aria-hidden>
          <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500 opacity-60" />
          <span className="relative size-1.5 rounded-full bg-emerald-500" />
        </span>
      )}
      {children}
    </motion.p>
  );
}
