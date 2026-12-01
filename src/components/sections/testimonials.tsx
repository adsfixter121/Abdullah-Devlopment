import Image from "next/image";
import { testimonials } from "@/content/site";
import { serif } from "@/components/ui/section-header";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitText } from "@/components/ui/split-text";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Star } from "@/components/ui/icons";
import { TestimonialWall } from "./testimonial-wall";

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-24">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Intro */}
        <div className="lg:col-span-5">
          <Eyebrow className="mb-5">
            Testimonials
          </Eyebrow>
          <SplitText
            segments={["Kind words from", { text: "great people.", className: `${serif} text-accent` }]}
            className="text-[clamp(2.25rem,4.6vw,4rem)] font-medium leading-[1.02] tracking-[-0.04em]"
          />
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-muted">
              Founders, product leads and engineers on what it&apos;s like to build with me.
            </p>

            <div className="card-elevated card-hover mt-10 inline-flex items-center gap-5 rounded-[22px] p-5 pr-6">
              <div>
                <p className="text-[44px] font-medium leading-none tracking-[-0.05em]">4.9</p>
                <div className="mt-2 flex gap-0.5 text-accent" aria-hidden>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-3.5" />
                  ))}
                </div>
              </div>
              <span className="h-12 w-px bg-line" aria-hidden />
              <div>
                <div className="flex -space-x-2.5">
                  {testimonials.map((t) => (
                    <span key={t.name} className="relative size-9 overflow-hidden rounded-full ring-[3px] ring-[var(--card-from)]">
                      <Image src={t.avatar} alt="" fill sizes="36px" className="object-cover" />
                    </span>
                  ))}
                </div>
                <p className="mt-2 text-[13px] text-muted">Average rating from 35+ clients</p>
              </div>
            </div>

            <div className="mt-8">
              <ButtonLink href="#contact">Work with me</ButtonLink>
            </div>
          </Reveal>
        </div>

        {/* Wall of love — two columns drifting in opposite directions */}
        <Reveal delay={0.1} className="lg:col-span-7">
          <TestimonialWall />
        </Reveal>
      </div>
    </section>
  );
}
