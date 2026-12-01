import Image from "next/image";
import { brands, type BrandSlug } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Official product logos. SVGs are served as-is (unoptimized) so they stay
 * vector-sharp; light/dark variants swap purely in CSS — no theme flash.
 */
export function BrandLogo({ slug, className, decorative }: { slug: BrandSlug; className?: string; decorative?: boolean }) {
  const b = brands[slug];
  const alt = decorative ? "" : `${b.name} logo`;
  return (
    // Default height only when the caller doesn't size it — two competing h-* classes resolve by CSS order, not intent.
    <span className={cn("relative inline-block shrink-0", /\bh-/.test(className ?? "") ? undefined : "h-7", className)} style={{ aspectRatio: b.ratio }}>
      <Image src={b.logo} alt={alt} fill unoptimized sizes="200px" className="object-contain object-left dark:hidden" />
      <Image src={b.logoDark} alt={alt} fill unoptimized sizes="200px" className="hidden object-contain object-left dark:block" />
    </span>
  );
}

export function BrandMark({ slug, className, decorative = true }: { slug: BrandSlug; className?: string; decorative?: boolean }) {
  const b = brands[slug];
  return (
    <span className={cn("relative inline-block shrink-0", /\bsize-/.test(className ?? "") ? undefined : "size-6", className)}>
      <Image src={b.mark} alt={decorative ? "" : b.name} fill unoptimized sizes="48px" className="object-contain" />
    </span>
  );
}
