import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SplitText } from "./split-text";
import { Reveal } from "./reveal";
import { Eyebrow } from "./eyebrow";

type Segment = string | { text: string; className?: string };

export const serif = "font-serif italic font-normal tracking-[-0.01em]";

export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  className,
}: {
  eyebrow?: string;
  title: Segment[];
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-8 lg:grid-cols-12 lg:items-end", className)}>
      <div className="lg:col-span-8">
        {eyebrow && (
          <Eyebrow className="mb-5">
            {eyebrow}
          </Eyebrow>
        )}
        <SplitText
          segments={title}
          className="text-[clamp(2.25rem,5.2vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.04em] text-balance-pretty"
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
