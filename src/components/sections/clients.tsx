import { clients } from "@/content/site";
import { Marquee } from "@/components/ui/marquee";
import { Sparkle } from "@/components/ui/icons";

export function Clients() {
  return (
    <section aria-label="Clients" className="border-y border-line py-8">
      <div className="container-x flex flex-col items-center gap-6 md:flex-row md:gap-10">
        <p className="shrink-0 text-center text-[13px] font-medium leading-snug text-muted md:w-40 md:text-left">
          Trusted by founders &amp; product teams worldwide
        </p>
        <Marquee duration={36} className="w-full">
          {clients.map((c) => (
            <span key={c} className="flex items-center gap-10 px-5 text-[26px] font-semibold tracking-[-0.04em] text-ink/35 transition-colors hover:text-ink">
              {c}
              <Sparkle className="size-3 text-accent/60" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
