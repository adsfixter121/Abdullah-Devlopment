import { experience, profile, stats } from "@/content/site";
import { Counter } from "@/components/ui/counter";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow, serif } from "@/components/ui/section-header";
import { SplitText } from "@/components/ui/split-text";
import { ButtonLink } from "@/components/ui/button";

export function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Reveal blur={false} y={12}>
              <Eyebrow index="01">About me</Eyebrow>
            </Reveal>
          </div>
          <div className="lg:col-span-9">
            <SplitText
              stagger={0.025}
              segments={[
                "I help ambitious teams turn",
                { text: "complex ideas", className: `${serif} text-accent` },
                "into products that feel effortless — balancing user needs, business goals and engineering reality.",
              ]}
              className="text-[clamp(1.75rem,3.6vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.035em]"
            />

            <div className="mt-14 grid gap-10 md:grid-cols-2">
              {profile.bio.map((p, i) => (
                <Reveal key={i} delay={i * 0.1}>
                  <p className="text-[17px] leading-relaxed text-muted">{p}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2} className="mt-10">
              <ButtonLink href="#contact" variant="secondary">
                Work with me
              </ButtonLink>
            </Reveal>
          </div>
        </div>

        {/* Stats */}
        <dl className="mt-24 grid grid-cols-2 border-t border-line lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.08}
              className="border-b border-line py-8 pr-4 odd:border-r lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0"
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-[clamp(3rem,6vw,5rem)] font-medium leading-none tracking-[-0.05em]">
                <Counter value={s.value} suffix={s.suffix} />
              </dd>
              <dd className="mt-3 text-[14px] text-muted">{s.label}</dd>
            </Reveal>
          ))}
        </dl>

        {/* Experience timeline */}
        <div className="mt-24 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Reveal blur={false} y={12}>
              <Eyebrow>Experience</Eyebrow>
            </Reveal>
          </div>
          <ol className="lg:col-span-9">
            {experience.map((e, i) => (
              <Reveal as="li" key={e.company} delay={i * 0.08} className="group grid gap-3 border-t border-line py-8 transition-colors last:border-b sm:grid-cols-12 sm:gap-6">
                  <span className="font-mono text-[13px] text-muted sm:col-span-3 sm:pt-1.5">{e.period}</span>
                  <div className="sm:col-span-5">
                    <h3 className="text-[22px] font-medium tracking-[-0.025em] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-2">
                      {e.role}
                    </h3>
                    {"url" in e ? (
                      <a
                        href={e.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1 text-[15px] text-accent underline-offset-4 hover:underline"
                      >
                        {e.company}
                        <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-medium no-underline">Current</span>
                      </a>
                    ) : (
                      <p className="mt-1 text-[15px] text-accent">{e.company}</p>
                    )}
                  </div>
                  <p className="text-[15px] leading-relaxed text-muted sm:col-span-4">{e.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
