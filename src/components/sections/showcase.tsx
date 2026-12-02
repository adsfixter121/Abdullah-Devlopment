"use client";

import Image from "next/image";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type AnimationPlaybackControls,
} from "motion/react";
import { useEffect, useMemo, useRef, useState, type FocusEvent, type MouseEvent, type PointerEvent, type WheelEvent } from "react";
import { dribbbleUrl, shotCategories, shots, type ShotCategory } from "@/content/site";
import { cn, ease } from "@/lib/utils";
import { useFrameLoop } from "@/hooks/use-frame-loop";
import { SectionHeader, serif } from "@/components/ui/section-header";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/ui/icons";
import { Lightbox } from "./lightbox";

const SPEED = 42; // px per second, right → left

/**
 * Compact design showcase.
 * An infinite, transform-driven rail that drifts right → left on its own and
 * hands control to the visitor on drag / swipe / trackpad / arrows, then
 * resumes. Pauses on hover, focus, lightbox, off-screen and reduced motion.
 */
export function Showcase() {
  const [filter, setFilter] = useState<ShotCategory>("All");
  const [open, setOpen] = useState<number | null>(null);
  const [hover, setHover] = useState(false);
  const [focused, setFocused] = useState(false); // keyboard focus inside the rail
  const [held, setHeld] = useState(false); // user is dragging / just interacted
  const reduce = useReducedMotion();

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const inView = useInView(viewportRef, { margin: "-10% 0px" });

  const list = useMemo(() => (filter === "All" ? shots : shots.filter((s) => s.category === filter)), [filter]);
  const counts = useMemo(() => {
    const c = Object.fromEntries(shotCategories.map((k) => [k, 0])) as Record<ShotCategory, number>;
    c.All = shots.length;
    shots.forEach((s) => c[s.category]++);
    return c;
  }, []);

  // ── Infinite loop geometry ────────────────────────────────────────────────
  // Each tile carries its own right padding (no flex gap), so the track is
  // exactly two identical copies and wrapping by one copy width is seamless.
  const x = useMotionValue(0);
  const loopW = useRef(1);
  const wrap = (v: number) => {
    const w = loopW.current;
    let r = v % w;
    if (r > 0) r -= w;
    return r; // (-w, 0]
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => (loopW.current = Math.max(1, track.scrollWidth / 2));
    measure();
    x.set(0);
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    return () => ro.disconnect();
  }, [list, x]);

  const progress = useTransform(x, (v) => Math.min(1, Math.max(0, -v / loopW.current)));

  // ── Autoplay ──────────────────────────────────────────────────────────────
  // The frame loop is only scheduled while playing (and the tab is visible).
  const paused = reduce || !inView || hover || focused || held || open !== null;
  useFrameLoop((delta) => {
    x.set(wrap(x.get() - (SPEED * Math.min(delta, 64)) / 1000));
  }, !paused);

  // Relative glides: spring for arrows, inertia for flings — wrapped every frame.
  const glide = useRef<AnimationPlaybackControls | null>(null);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const holdThenResume = (ms: number) => {
    setHeld(true);
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setHeld(false), ms);
  };
  const nudge = (opts: { by?: number; velocity?: number }) => {
    glide.current?.stop();
    let prev = 0;
    const onUpdate = (v: number) => {
      x.set(wrap(x.get() + (v - prev)));
      prev = v;
    };
    glide.current =
      opts.velocity !== undefined
        ? animate(0, 0, { type: "inertia", velocity: opts.velocity, power: 0.35, timeConstant: 320, onUpdate })
        : animate(0, opts.by ?? 0, { type: "spring", stiffness: 160, damping: 26, onUpdate });
  };
  const step = (dir: 1 | -1) => {
    const tile = trackRef.current?.querySelector("li");
    nudge({ by: -dir * (tile?.clientWidth ?? 400) });
    holdThenResume(2200);
  };

  // Keyboard: bring a focused tile fully inside the feathered edges.
  const onTileFocus = (e: FocusEvent<HTMLButtonElement>) => {
    const vp = viewportRef.current;
    const li = e.currentTarget.parentElement;
    // Only for keyboard focus — a mouse click shouldn't move the tile under the cursor.
    if (!vp || !li || !e.currentTarget.matches(":focus-visible")) return;
    const v = vp.getBoundingClientRect();
    const t = li.getBoundingClientRect();
    const edge = v.width * 0.03 + 8; // mask feather + breathing room
    const tileW = t.width - 16; // minus the tile's pr-4 gutter
    if (t.left >= v.left + edge && t.left + tileW <= v.right - edge) return;
    glide.current?.stop();
    // Originals sit in the first copy (offsetLeft < loop width), so this target
    // is already in the wrapped (-w, 0] range — no wrap jump mid-animation.
    const target = Math.min(0, Math.max(-loopW.current + 1, edge - li.offsetLeft));
    glide.current = animate(x, target, { duration: 0.6, ease: ease.outExpo });
  };

  // ── Drag / swipe (mouse + touch via pointer events; vertical page scroll stays native) ──
  const drag = useRef({ down: false, moved: false, last: 0, t: 0, v: 0, id: -1 });
  // A drag suppresses the click that ends it — but only a pointer click. Keyboard
  // activation (detail === 0) always opens, and the flag is consumed either way.
  const onTileClick = (e: MouseEvent<HTMLButtonElement>, i: number) => {
    const dragged = drag.current.moved && e.detail !== 0;
    drag.current.moved = false;
    if (!dragged) setOpen(i);
  };
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    glide.current?.stop();
    drag.current = { down: true, moved: false, last: e.clientX, t: performance.now(), v: 0, id: e.pointerId };
    setHeld(true);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.down || e.pointerId !== d.id) return;
    const dx = e.clientX - d.last;
    if (!d.moved && Math.abs(dx) > 3) {
      d.moved = true;
      viewportRef.current?.setPointerCapture(e.pointerId);
    }
    if (!d.moved) return;
    const now = performance.now();
    d.v = (dx / Math.max(1, now - d.t)) * 1000; // px/s
    d.t = now;
    d.last = e.clientX;
    x.set(wrap(x.get() + dx));
  };
  const onUp = () => {
    const d = drag.current;
    if (!d.down) return;
    d.down = false;
    if (d.moved) nudge({ velocity: d.v });
    holdThenResume(d.moved ? 1600 : 400);
  };

  // Horizontal trackpad / shift + wheel.
  const onWheel = (e: WheelEvent<HTMLDivElement>) => {
    const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
    if (!dx) return;
    glide.current?.stop();
    x.set(wrap(x.get() - dx));
    holdThenResume(1400);
  };

  useEffect(
    () => () => {
      glide.current?.stop();
      if (resumeTimer.current) clearTimeout(resumeTimer.current);
    },
    [],
  );

  const loop = [...list, ...list];

  return (
    <section id="showcase" className="py-20 sm:py-24">
      <div className="container-x">
        <SectionHeader
          eyebrow="Design showcase"
          title={["Explorations across", { text: "every screen.", className: `${serif} text-accent` }]}
          description="Dashboards, mobile apps and websites — a few favourites from my Dribbble."
          action={
            <ButtonLink href={dribbbleUrl} target="_blank" rel="noopener noreferrer" variant="secondary">
              View all on Dribbble
            </ButtonLink>
          }
        />

        <Reveal delay={0.1} blur={false} className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div role="group" aria-label="Filter designs" className="flex flex-wrap gap-2">
            {shotCategories.map((c) => {
              const on = filter === c;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(c)}
                  className={cn(
                    "relative flex h-10 items-center gap-2 rounded-full px-4 text-[14px] font-medium transition-colors",
                    on ? "text-on-inverse" : "text-ink ring-1 ring-line hover:ring-line-strong",
                  )}
                >
                  {on && (
                    <motion.span
                      layoutId="shot-filter"
                      className="absolute inset-0 rounded-full bg-inverse"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative">{c}</span>
                  <span className={cn("relative font-mono text-[11px]", on ? "text-on-inverse/60" : "text-muted")}>{counts[c]}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden h-[3px] w-28 overflow-hidden rounded-full bg-line-strong sm:block" aria-hidden>
              <motion.div style={{ scaleX: progress }} className="h-full origin-left rounded-full bg-accent" />
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous designs"
                className="grid size-11 place-items-center rounded-full ring-1 ring-line transition-all hover:bg-inverse hover:text-on-inverse active:scale-90"
              >
                <ArrowLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next designs"
                className="grid size-11 place-items-center rounded-full bg-inverse text-on-inverse transition-all hover:bg-accent hover:text-on-accent active:scale-90"
              >
                <ArrowRight className="size-4" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Rail — contained to the grid like every other section, edges feathered.
            The track's pt-4 / pb-14 is headroom for the card-hover lift (-4px + 1.03 scale)
            and its drop shadow, which overflow-clip would otherwise cut off; the
            viewport's -mt-4 / -mb-12 cancels that padding so the layout doesn't move. */}
        <Reveal delay={0.15} y={20} className="mt-8">
          <div
            ref={viewportRef}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onWheel={onWheel}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            onFocusCapture={() => setFocused(true)}
            onBlurCapture={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
            }}
            role="region"
            aria-roledescription="carousel"
            aria-label="Design gallery — drag or swipe to browse"
            className="relative -mt-4 -mb-12 select-none overflow-clip [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)] [touch-action:pan-y] md:cursor-grab md:active:cursor-grabbing"
          >
            <motion.ul ref={trackRef} style={{ x }} className="flex w-max pt-4 pb-14 will-change-transform">
              {loop.map((s, k) => {
                const clone = k >= list.length;
                const i = k % list.length;
                return (
                  <li
                    key={`${s.slug}-${clone ? "b" : "a"}`}
                    aria-hidden={clone || undefined}
                    className="w-[calc(78vw+16px)] max-w-[436px] shrink-0 pr-4 sm:w-[calc(44vw+16px)] lg:w-[calc(29vw+16px)]"
                  >
                    <button
                      type="button"
                      tabIndex={clone ? -1 : 0}
                      onClick={(e) => onTileClick(e, i)}
                      onFocus={clone ? undefined : onTileFocus}
                      className="group card-elevated card-hover block w-full overflow-hidden rounded-[22px] p-2 text-left"
                      aria-label={`Open ${s.title} — ${s.subtitle}`}
                    >
                      <span className="relative block aspect-[4/3] overflow-hidden rounded-[16px] bg-surface-2">
                        <Image
                          src={s.image}
                          alt={clone ? "" : `${s.title} — ${s.subtitle}`}
                          fill
                          draggable={false}
                          sizes="(min-width: 1024px) 29vw, (min-width: 640px) 44vw, 78vw"
                          className="pointer-events-none object-cover transition-transform duration-[900ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
                        />
                        <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                        <span className="absolute right-3 top-3 grid size-9 translate-y-2 place-items-center rounded-full bg-white text-neutral-900 opacity-0 transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0 group-hover:opacity-100">
                          <ArrowUpRight className="size-4" />
                        </span>
                        <span className="absolute inset-x-4 bottom-3 translate-y-3 text-[13px] font-medium text-white/85 opacity-0 transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0 group-hover:opacity-100">
                          Click to preview
                        </span>
                      </span>
                      <span className="flex items-center justify-between gap-3 px-2 pb-1 pt-3.5">
                        <span className="min-w-0">
                          <span className="block truncate text-[15px] font-semibold tracking-[-0.01em]">{s.title}</span>
                          <span className="block truncate text-[13px] text-muted">{s.subtitle}</span>
                        </span>
                        <span className="shrink-0 rounded-full px-2.5 py-1 text-[11.5px] font-medium text-muted ring-1 ring-line">
                          {s.category}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </motion.ul>
          </div>
        </Reveal>

        <p className="mt-4 text-center text-[12.5px] text-muted md:hidden">Swipe to browse · tap to preview</p>
      </div>

      <Lightbox items={list} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
    </section>
  );
}
