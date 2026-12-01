"use client";

import { profile, works } from "@/content/site";
import { Reveal } from "@/components/ui/reveal";
import { Counter } from "@/components/ui/counter";
import { serif } from "@/components/ui/section-header";
import { ArrowUpRight } from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import { ProductEcosystem } from "./product-ecosystem";
import { BrandMark } from "@/components/ui/brand";
import { Eyebrow } from "@/components/ui/eyebrow";

/** Current role, paired with an animated map of the AdsFixter product ecosystem. */
export function ProductSuite() {
  return (
    <div className="relative grid items-center gap-12 py-16 lg:grid-cols-12 lg:gap-16 lg:py-24">
      {/* Full-bleed band: barely-there accent gradient from both edges, feathered top & bottom */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 bg-[linear-gradient(90deg,var(--accent-soft)_0%,transparent_28%,transparent_72%,var(--accent-soft)_100%)] [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)] dark:opacity-60"
      />
      {/* Role */}
      <Reveal className="lg:col-span-5">
        <Eyebrow live className="mb-5">
          Current role
        </Eyebrow>
        <h3 className="text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.04] tracking-[-0.04em]">
          Senior Product Designer at <span className={cn(serif, "text-accent")}>{profile.company.name}</span>
        </h3>
        <p className="mt-5 max-w-md text-[17px] leading-relaxed text-muted">
          I lead design across a connected suite of SaaS products — four platforms sharing one design language, one
          component system and one standard of craft.
        </p>

        <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-line pt-8">
          {[
            { v: works.length, s: "", l: "Live products" },
            { v: 1, s: "", l: "Shared design system" },
            { v: 100, s: "%", l: "Shipped to production" },
          ].map((s) => (
            <div key={s.l}>
              <dt className="sr-only">{s.l}</dt>
              <dd className="text-[clamp(1.9rem,3vw,2.6rem)] font-medium leading-none tracking-[-0.045em]">
                <Counter value={s.v} suffix={s.s} />
              </dd>
              <dd className="mt-2 text-[13px] leading-snug text-muted">{s.l}</dd>
            </div>
          ))}
        </dl>

        <a
          href={profile.company.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-10 inline-flex items-center gap-2.5 text-[15px] font-medium"
        >
          <span className="grid size-8 place-items-center rounded-lg bg-white ring-1 ring-line">
            <BrandMark slug="adsfixter" className="size-4" />
          </span>
          <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-[var(--ease-out-expo)] group-hover:bg-[length:100%_1px]">
            Visit {profile.company.url.replace(/^https?:\/\/|\/$/g, "")}
          </span>
          <ArrowUpRight className="size-4 text-accent transition-transform duration-500 group-hover:rotate-45" />
        </a>
      </Reveal>

      {/* Product ecosystem */}
      <div className="lg:col-span-7">
        <ProductEcosystem />
      </div>
    </div>
  );
}
