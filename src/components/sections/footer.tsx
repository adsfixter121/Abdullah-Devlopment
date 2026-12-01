"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { navItems, profile } from "@/content/site";
import { useLenis } from "@/components/providers/smooth-scroll";
import { Magnetic } from "@/components/ui/magnetic";
import { LocalTime } from "@/components/ui/local-time";
import { ArrowUpRight } from "@/components/ui/icons";
import { Logo } from "@/components/ui/logo";

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const lenis = useLenis();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const nameY = useTransform(scrollYProgress, [0, 1], ["40%", "0%"]);

  const toTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-line pt-20">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#top" aria-label={`${profile.name} — back to top`} className="inline-block">
              <Logo className="h-10" />
            </a>
            <p className="mt-8 max-w-sm text-[clamp(1.5rem,2.6vw,2rem)] font-medium leading-tight tracking-[-0.03em]">
              Let&apos;s build something people{" "}
              <span className="font-serif italic font-normal text-accent">genuinely</span> love.
            </p>
            <div className="mt-8">
              <Magnetic>
                <a
                  href="#contact"
                  className="group grid size-32 place-items-center rounded-full bg-accent text-center text-[14px] font-semibold text-on-accent transition-transform active:scale-95"
                >
                  <span className="flex flex-col items-center gap-1">
                    <ArrowUpRight className="size-6 transition-transform duration-500 group-hover:rotate-45" />
                    Start a project
                  </span>
                </a>
              </Magnetic>
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-muted">Navigate</p>
              <ul className="mt-5 space-y-3">
                {navItems.map((n) => (
                  <li key={n.id}>
                    <a href={`#${n.id}`} className="text-[15px] transition-colors hover:text-accent">
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-muted">Socials</p>
              <ul className="mt-5 space-y-3">
                {profile.socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1 text-[15px] transition-colors hover:text-accent">
                      {s.label}
                      <ArrowUpRight className="size-3.5 opacity-0 transition-all duration-300 group-hover:opacity-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-muted">Contact</p>
              <ul className="mt-5 space-y-3 text-[15px]">
                <li>
                  <a href={`mailto:${profile.email}`} className="break-all transition-colors hover:text-accent">
                    {profile.email}
                  </a>
                </li>
                <li className="text-muted">{profile.location}</li>
                <li className="flex items-center gap-2 text-muted">
                  <span className="relative flex size-2">
                    <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500 opacity-60" />
                    <span className="relative size-2 rounded-full bg-emerald-500" />
                  </span>
                  <LocalTime timeZone={profile.timezone} className="font-mono" />
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-16 flex flex-col-reverse items-start justify-between gap-4 border-t border-line py-6 text-[13px] text-muted sm:flex-row sm:items-center">
          <p>
            © {profile.copyrightYear} {profile.name}. Designed &amp; built with care.
          </p>
          <button type="button" onClick={toTop} className="group inline-flex items-center gap-2 font-medium text-ink">
            Back to top
            <span className="grid size-8 place-items-center rounded-full ring-1 ring-line transition-all duration-500 group-hover:-translate-y-1 group-hover:bg-inverse group-hover:text-on-inverse">
              ↑
            </span>
          </button>
        </div>
      </div>

      {/* Oversized signature */}
      <div aria-hidden className="pointer-events-none select-none overflow-hidden">
        <motion.p
          style={{ y: nameY }}
          className="whitespace-nowrap text-center text-[19vw] font-semibold leading-[0.78] tracking-[-0.07em] text-ink/[0.06]"
        >
          Abdullah<span className="font-serif italic font-normal">.</span>
        </motion.p>
      </div>
    </footer>
  );
}
