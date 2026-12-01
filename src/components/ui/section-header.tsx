import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SplitText } from "./split-text";
import { Reveal } from "./reveal";

type Segment = string | { text: string; className?: string };

export function Eyebrow({ index, children, className }: { index?: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.14em] text-muted", className)}>
      <span className="relative flex size-2">
        <span className="absolute inset-0 rounded-full bg-accent" />
      </span>
      <span>{children}</span>
      {index && <span className="font-mono text-[12px] tracking-normal text-muted/70">/ {index}</span>}
    </div>
  );
}

export const serif = "font-serif italic font-normal tracking-[-0.01em]";

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  action,
  className,
}: {
  index?: string;
  eyebrow: string;
  title: Segment[];
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-8 lg:grid-cols-12 lg:items-end", className)}>
      <div className="lg:col-span-8">
        <Reveal blur={false} y={12}>
          <Eyebrow index={index}>{eyebrow}</Eyebrow>
        </Reveal>
        <SplitText
          segments={title}
          className="mt-6 text-[clamp(2.25rem,5.2vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.04em] text-balance-pretty"
        />
      </div>
      {(description || action) && (
        <Reveal delay={0.15} className="flex flex-col items-start gap-6 lg:col-span-4 lg:items-end lg:text-right">
          {description && <p className="max-w-sm text-[17px] leading-relaxed text-muted">{description}</p>}
          {action}
        </Reveal>
      )}
    </div>
  );
}
