import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "./icons";

type Variant = "primary" | "secondary" | "accent";

const base =
  "group/btn relative inline-flex h-12 items-center gap-3 overflow-hidden rounded-full pl-6 pr-1.5 text-[15px] font-medium tracking-tight transition-[transform,translate,scale,background-color,color,box-shadow] duration-500 ease-[var(--ease-out-expo)] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-inverse text-on-inverse hover:shadow-[0_12px_40px_-12px_var(--line-strong)]",
  secondary: "bg-surface text-ink ring-1 ring-line hover:ring-line-strong",
  accent: "bg-accent text-on-accent hover:shadow-[0_16px_40px_-14px_var(--accent)]",
};

const chip: Record<Variant, string> = {
  primary: "bg-on-inverse/10 text-on-inverse",
  secondary: "bg-inverse text-on-inverse",
  accent: "bg-on-accent/15 text-on-accent",
};

/** Label rolls vertically, arrow slides out/in diagonally on hover. */
function Inner({ children, variant, icon }: { children: ReactNode; variant: Variant; icon?: ReactNode }) {
  return (
    <>
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/btn:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden
          className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/btn:translate-y-0"
        >
          {children}
        </span>
      </span>
      <span className={cn("relative grid size-9 place-items-center overflow-hidden rounded-full", chip[variant])}>
        {icon ?? (
          <>
            <ArrowUpRight className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/btn:translate-x-5 group-hover/btn:-translate-y-5" />
            <ArrowUpRight className="absolute size-4 -translate-x-5 translate-y-5 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/btn:translate-x-0 group-hover/btn:translate-y-0" />
          </>
        )}
      </span>
    </>
  );
}

type Common = { variant?: Variant; icon?: ReactNode; className?: string; children: ReactNode };

export function ButtonLink({
  variant = "primary",
  icon,
  className,
  children,
  ...rest
}: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={cn(base, variants[variant], className)} {...rest}>
      <Inner variant={variant} icon={icon}>
        {children}
      </Inner>
    </a>
  );
}

export function Button({
  variant = "primary",
  icon,
  className,
  children,
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(base, variants[variant], className)} {...rest}>
      <Inner variant={variant} icon={icon}>
        {children}
      </Inner>
    </button>
  );
}
