"use client";

import Image from "next/image";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { useEffect, useEffectEvent, useRef } from "react";
import type { shots } from "@/content/site";
import { ease } from "@/lib/utils";
import { useLenis } from "@/components/providers/smooth-scroll";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from "@/components/ui/icons";

type Shot = (typeof shots)[number];

/** Full-screen preview: ← → / swipe to navigate, Esc to close, scroll locked, focus restored. */
export function Lightbox({
  items,
  index,
  onClose,
  onChange,
}: {
  /** The list currently shown (respects the active filter). */
  items: readonly Shot[];
  index: number | null;
  onClose: () => void;
  onChange: (i: number) => void;
}) {
  const lenis = useLenis();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null;
  const total = items.length;
  const go = (d: number) => index !== null && onChange((index + d + total) % total);

  // Focus moves to Close on open, Tab cycles inside the dialog, focus returns to the opener on close.
  useFocusTrap(dialogRef, open, { initialFocus: closeRef });

  // Keys always see the latest index/callbacks without re-running the open/close effect.
  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (e.key === "Escape") onClose();
    else if (e.key === "ArrowRight") go(1);
    else if (e.key === "ArrowLeft") go(-1);
  });

  // Open/close only: lock scroll + listen for keys once per open, not on every next/prev.
  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const handler = (e: KeyboardEvent) => onKey(e);
    window.addEventListener("keydown", handler);
    return () => {
      window.removeEventListener("keydown", handler);
      lenis?.start();
      document.body.style.overflow = "";
    };
  }, [open, lenis]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -80 || info.velocity.x < -500) go(1);
    else if (info.offset.x > 80 || info.velocity.x > 500) go(-1);
  };

  const s = index !== null ? items[index] : null;

  return (
    <AnimatePresence>
      {s && (
        <motion.div
          key="lightbox"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${s.title} preview`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[90] flex flex-col bg-black/85 backdrop-blur-xl"
          onClick={onClose}
        >
          {/* Top bar */}
          <div className="flex items-center justify-between gap-4 px-4 py-4 text-white sm:px-8" onClick={(e) => e.stopPropagation()}>
            <div className="min-w-0">
              <p className="truncate text-[15px] font-semibold">{s.title}</p>
              <p className="truncate text-[13px] text-white/60">
                {s.subtitle} · {s.category}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="mr-2 hidden font-mono text-[12px] text-white/60 sm:block">
                {String(index! + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden h-10 items-center gap-2 rounded-full bg-white/10 px-4 text-[13px] font-medium ring-1 ring-white/15 transition-colors hover:bg-white/20 sm:flex"
              >
                View on Dribbble <ArrowUpRight className="size-3.5" />
              </a>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close preview"
                className="grid size-10 place-items-center rounded-full bg-white text-neutral-900 transition-transform active:scale-90"
              >
                <Plus className="size-5 rotate-45" />
              </button>
            </div>
          </div>

          {/* Stage */}
          <div className="relative flex flex-1 items-center justify-center px-4 pb-6 sm:px-20">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={s.slug}
                initial={{ opacity: 0, scale: 0.96, filter: "blur(8px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.98, filter: "blur(6px)" }}
                transition={{ duration: 0.45, ease: ease.outExpo }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={onDragEnd}
                onClick={(e) => e.stopPropagation()}
                className="relative h-full max-h-[78vh] w-full max-w-6xl cursor-grab active:cursor-grabbing"
              >
                <Image src={s.image} alt={`${s.title} — ${s.subtitle}`} fill sizes="90vw" className="rounded-2xl object-contain" draggable={false} />
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              aria-label="Previous design"
              className="absolute left-3 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/15 transition-colors hover:bg-white/20 sm:grid"
            >
              <ArrowLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              aria-label="Next design"
              className="absolute right-3 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/15 transition-colors hover:bg-white/20 sm:grid"
            >
              <ArrowRight className="size-5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
