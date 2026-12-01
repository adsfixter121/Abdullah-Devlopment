import Image from "next/image";
import { cn } from "@/lib/utils";
import logoLight from "@/assets/brand/logo-light.png";
import logoDark from "@/assets/brand/logo-dark.png";
import markLight from "@/assets/brand/mark-light.png";
import markDark from "@/assets/brand/mark-dark.png";
import { profile } from "@/content/site";

type LogoProps = {
  /** "full" = mark + wordmark, "mark" = AN monogram only, "responsive" = mark on mobile, full from sm. */
  variant?: "full" | "mark" | "responsive";
  className?: string;
  preload?: boolean;
};

/**
 * Theme-aware brand logo. Both variants are rendered and swapped purely with
 * CSS (`[data-theme]`), so there's no hydration flash or layout shift when the
 * theme toggles.
 */
export function Logo({ variant = "full", className, preload }: LogoProps) {
  const full = (
    <span className={cn("relative block h-full", variant === "responsive" && "hidden sm:block")}>
      <Image src={logoLight} alt={`${profile.name} — ${profile.role}`} preload={preload} sizes="240px" className="h-full w-auto dark:hidden" />
      <Image src={logoDark} alt={`${profile.name} — ${profile.role}`} sizes="240px" className="hidden h-full w-auto dark:block" />
    </span>
  );
  const mark = (
    <span className={cn("relative block h-full", variant === "responsive" && "sm:hidden")}>
      <Image src={markLight} alt={profile.name} preload={preload} sizes="64px" className="h-full w-auto dark:hidden" />
      <Image src={markDark} alt={profile.name} preload={preload} sizes="64px" className="hidden h-full w-auto dark:block" />
    </span>
  );

  return (
    <span className={cn("inline-flex items-center", /\bh-/.test(className ?? "") ? undefined : "h-9", className)}>
      {variant !== "mark" && full}
      {variant !== "full" && mark}
    </span>
  );
}
