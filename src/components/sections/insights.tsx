import { insights } from "@/content/site";
import { SectionHeader, serif } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { ArrowUpRight } from "@/components/ui/icons";

const tones = [
  "from-[#ff5a1f] to-[#ffb38a]",
  "from-[#6d7cff] to-[#c9d6ff]",
  "from-[#2fbf8a] to-[#c8f5e1]",
];

export function Insights() {
  return (
    <section id="insights" className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeader
          eyebrow="Insights"
          title={["Notes on", { text: "craft", className: `${serif} text-accent` }, "& process."]}
          description="Writing about product thinking, systems and the details that make interfaces feel right."
        />
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {insights.map((post, i) => (
            <Reveal as="li" key={post.title} delay={i * 0.08}>
              <article className="group relative flex h-full flex-col rounded-[28px] bg-surface p-3 ring-1 ring-line transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgb(0_0_0/0.25)]">
                <div className={`relative aspect-[16/11] overflow-hidden rounded-[22px] bg-gradient-to-br ${tones[i % tones.length]}`}>
                  <span
                    aria-hidden
                    className={`${serif} absolute -bottom-6 -right-2 text-[9rem] leading-none text-white/25 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-3 group-hover:scale-110`}
                  >
                    0{i + 1}
                  </span>
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[12px] font-medium text-neutral-900">
                    {post.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4 pt-6">
                  <p className="text-[13px] text-muted">
                    <time>{post.date}</time> · {post.readTime}
                  </p>
                  <h3 className="mt-3 text-[21px] font-medium leading-snug tracking-[-0.025em]">
                    <a href="#contact" className="after:absolute after:inset-0">
                      {post.title}
                    </a>
                  </h3>
                  <span className="mt-auto flex items-center gap-2 pt-6 text-[14px] font-medium">
                    Read article
                    <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
