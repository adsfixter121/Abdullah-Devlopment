import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** GPU-only infinite marquee. Content is duplicated once; the copy is hidden from AT. */
export function Marquee({
  children,
  duration = 40,
  reverse = false,
  pauseOnHover = true,
  fade = true,
  className,
}: {
  children: ReactNode;
  duration?: number;
  reverse?: boolean;
  pauseOnHover?: boolean;
  fade?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("group/marquee flex overflow-hidden", fade && "mask-fade-x", className)}>
      <div
        className={cn(
          "flex w-max shrink-0 animate-marquee",
          reverse && "[animation-direction:reverse]",
          pauseOnHover && "group-hover/marquee:[animation-play-state:paused]",
        )}
        style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
