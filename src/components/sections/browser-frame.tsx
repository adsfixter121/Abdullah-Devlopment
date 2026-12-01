"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "@/components/ui/icons";

type BrowserFrameProps = {
  url: string;
  domain: string;
  name: string;
  /** Full-page capture, 1440 × 4200. */
  src: string;
  onHoverChange?: (hovering: boolean) => void;
  className?: string;
};

const Lock = () => (
  <svg viewBox="0 0 24 24" className="size-3" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden>
    <rect x="5" y="11" width="14" height="10" rx="2.5" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);

/**
 * Live-product browser mock. The full-page capture "scrolls" inside the
 * viewport: on hover for mouse users, and automatically when in view on touch
 * devices (no hover there). Scroll down is slow and cinematic; return is quick.
 */
export function BrowserFrame({ url, domain, name, src, onHoverChange, className }: BrowserFrameProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [active, setActive] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);

  // Exact travel distance = rendered capture height − viewport height (kept in sync on resize).
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect;
      setDist(Math.max(0, Math.round(width * (4200 / 1440) - height)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Touch devices: auto-play while the frame sits in the middle of the screen.
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: none)").matches) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { threshold: 0.75 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const setHover = (v: boolean) => {
    setActive(v);
    onHoverChange?.(v);
  };

  return (
    <a
      ref={ref}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${name} live site (opens in a new tab)`}
      data-active={active}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHover(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
      className={cn(
        "group/frame relative isolate block overflow-hidden rounded-[22px] bg-surface-2 ring-1 ring-line transition-shadow duration-700",
        "shadow-[0_30px_80px_-40px_rgb(0_0_0/0.35)] data-[active=true]:shadow-[0_40px_100px_-40px_rgb(252_85_8/0.35)]",
        className,
      )}
    >
      {/* Window chrome */}
      <div className="flex h-11 items-center gap-3 rounded-t-[inherit] border-b border-line bg-surface px-4">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="mx-auto flex h-7 w-full max-w-xs items-center justify-center gap-1.5 rounded-lg bg-bg px-3 text-[12px] text-muted ring-1 ring-line">
          <Lock />
          <span className="truncate">{domain}</span>
          <span className="relative ml-1 flex size-1.5" aria-hidden>
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500 opacity-70" />
            <span className="relative size-1.5 rounded-full bg-emerald-500" />
          </span>
        </div>
        <ArrowUpRight className="size-4 text-muted transition-transform duration-500 group-hover/frame:rotate-45 group-hover/frame:text-accent" />
      </div>

      {/* Viewport */}
      <div ref={viewportRef} className="relative aspect-[16/10] overflow-hidden rounded-b-[21px] bg-white [clip-path:inset(0_round_0_0_21px_21px)]">
        {/* Skeleton shimmer until the capture decodes */}
        <div
          aria-hidden
          className={cn(
            "absolute inset-0 bg-[linear-gradient(110deg,var(--surface-2)_30%,var(--surface)_50%,var(--surface-2)_70%)] bg-[length:200%_100%] transition-opacity duration-700 motion-safe:animate-[shimmer_1.6s_linear_infinite]",
            loaded && "opacity-0",
          )}
        />
        <div
          className={cn(
            "absolute inset-x-0 top-0 transform-gpu will-change-transform",
            // Transform-only (GPU) scroll. Return: quick. Explore: slow & eased.
            // Transition timing is taken from the destination state.
            "transition-transform duration-[1100ms] ease-[cubic-bezier(0.65,0,0.35,1)]",
            "group-data-[active=true]/frame:[transform:translate3d(0,calc(var(--scroll-dist,0px)*-1),0)] group-data-[active=true]/frame:duration-[9000ms] group-data-[active=true]/frame:ease-[cubic-bezier(0.45,0.05,0.25,1)]",
          )}
          style={{ "--scroll-dist": `${dist}px` } as CSSProperties}
        >
          <Image
            src={src}
            alt={`${name} website — full page`}
            width={1440}
            height={4200}
            sizes="(min-width: 1280px) 760px, (min-width: 1024px) 58vw, 100vw"
            onLoad={() => setLoaded(true)}
            className={cn("h-auto w-full transition-opacity duration-700", loaded ? "opacity-100" : "opacity-0")}
          />
        </div>

        {/* Bottom fade + hint */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/25 to-transparent transition-opacity duration-500 group-data-[active=true]/frame:opacity-0" />
        <span className="pointer-events-none absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/70 px-3.5 py-2 text-[12px] font-medium text-white backdrop-blur-md transition-all duration-500 group-data-[active=true]/frame:translate-y-3 group-data-[active=true]/frame:opacity-0">
          <span className="hidden md:inline">Hover to explore</span>
          <span className="md:hidden">Tap to visit</span>
          <span className="inline-block animate-bounce">↓</span>
        </span>
      </div>
    </a>
  );
}
