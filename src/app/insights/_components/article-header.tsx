import Link from "next/link";
import { profile } from "@/content/site";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/logo";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { ArrowLeft, ArrowUpRight } from "@/components/ui/icons";

/**
 * Article-page header. Same frosted pill as the home navbar, but with routes
 * instead of in-page section anchors (those only exist on the home page).
 */
export function ArticleHeader() {
  return (
    <header className="fixed inset-x-0 top-3 z-50 sm:top-4">
      <div className="container-x">
        <nav
          aria-label="Primary"
          className={cn(
            "relative flex h-16 items-center justify-between rounded-full px-2.5 ring-1 ring-line-strong backdrop-blur-xl backdrop-saturate-150",
            "bg-surface/70 shadow-[inset_0_1px_0_0_rgb(255_255_255/0.45),0_10px_40px_-16px_rgb(0_0_0/0.18)] dark:bg-surface/60 dark:shadow-[inset_0_1px_0_0_rgb(255_255_255/0.06),0_10px_40px_-16px_rgb(0_0_0/0.6)]",
          )}
        >
          <Link
            href="/"
            aria-label={`${profile.name} — home`}
            className="flex items-center rounded-full transition-[transform,translate,scale,opacity] duration-500 ease-[var(--ease-out-expo)] hover:opacity-80 active:scale-[0.97]"
          >
            <Logo variant="responsive" preload className="h-11" />
          </Link>

          <Link
            href="/#insights"
            className="group hidden items-center gap-2 rounded-full px-4 py-2 text-[14px] font-medium text-muted transition-colors hover:text-ink md:inline-flex"
          >
            <ArrowLeft className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-x-1" />
            All insights
          </Link>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <Link
              href="/#contact"
              className="group inline-flex h-11 items-center gap-2 rounded-full bg-inverse pl-5 pr-4 text-[14px] font-medium text-on-inverse transition-transform active:scale-95"
            >
              Let&apos;s talk
              <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
