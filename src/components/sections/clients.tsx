import { clients } from "@/content/site";
import { Marquee } from "@/components/ui/marquee";
import { Sparkle } from "@/components/ui/icons";
import { BrandLogo } from "@/components/ui/brand";

export function Clients() {
  return (
    <section aria-label="Products" className="border-y border-line py-8">
      <div className="container-x flex flex-col items-center gap-6 md:flex-row md:gap-10">
        <p className="shrink-0 text-center text-[13px] font-medium leading-snug text-muted md:w-40 md:text-left">
          Products I design at AdsFixter
        </p>
        <Marquee duration={36} className="w-full">
          {/* Repeat the short list so the loop never shows a gap on wide screens. */}
          {[...clients, ...clients].map((c, i) => (
            <span key={`${c}-${i}`} className="flex items-center gap-12 px-6">
              {/* Muted by default, full brand colour on hover */}
              <BrandLogo
                slug={c}
                decorative={i >= clients.length}
                className="h-7 opacity-55 grayscale transition-[filter,opacity] duration-500 hover:opacity-100 hover:grayscale-0"
              />
              <Sparkle className="size-3 text-accent/50" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
