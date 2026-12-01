import { services, toolkit } from "@/content/site";
import { Marquee } from "@/components/ui/marquee";
import { Sparkle } from "@/components/ui/icons";

/** Two counter-scrolling bands: craft disciplines + daily tools. */
export function Toolkit() {
  const skills = [...services.map((s) => s.title), "Interaction Design", "Information Architecture", "Usability Testing"];
  return (
    <section aria-label="Skills and tools" className="overflow-hidden py-14">
      <div className="relative z-10 -ml-[5%] w-[110%] -rotate-2 bg-accent py-5 text-on-accent">
        <Marquee duration={32} pauseOnHover={false} fade={false}>
          {skills.map((s) => (
            <span key={s} className="flex items-center gap-8 px-4 text-[clamp(1.75rem,3.5vw,2.75rem)] font-medium tracking-[-0.04em]">
              {s}
              <Sparkle className="size-6" />
            </span>
          ))}
        </Marquee>
      </div>
      <div className="-ml-[5%] w-[110%] -rotate-2 bg-inverse py-4 text-on-inverse">
        <Marquee duration={28} reverse pauseOnHover={false} fade={false}>
          {toolkit.map((t) => (
            <span key={t} className="flex items-center gap-6 px-4 font-mono text-[15px] uppercase tracking-[0.12em] text-on-inverse/80">
              {t}
              <span className="size-1.5 rounded-full bg-accent" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
