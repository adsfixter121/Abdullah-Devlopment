import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { profile, siteUrl } from "@/content/site";
import { articles, formatArticleDate, getArticle, readingMinutes, type Article, type ArticleBlock } from "@/content/insights";
import { serif } from "@/components/ui/section-header";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { ArrowLeft, ArrowUpRight, Check } from "@/components/ui/icons";
import { insightTones } from "@/components/sections/insights";
import { Footer } from "@/components/sections/footer";
import { ArticleHeader } from "../_components/article-header";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  const url = `/insights/${article.slug}`;
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: article.title,
      description: article.description,
      siteName: profile.name,
      locale: "en_US",
      publishedTime: article.publishedAt,
      authors: [siteUrl],
      section: article.category,
    },
    twitter: { card: "summary_large_image", title: article.title, description: article.description },
  };
}

export default function InsightPage({ params }: PageProps<"/insights/[slug]">) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-inverse focus:px-5 focus:py-3 focus:text-on-inverse"
      >
        Skip to content
      </a>
      <ArticleHeader />
      <main id="main" className="pb-12 pt-32 sm:pt-40">
        {/* Params are read inside Suspense so the shell (header/footer) stays static for any slug. */}
        <Suspense fallback={<ArticleSkeleton />}>
          <ArticleView params={params} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

async function ArticleView({ params }: Pick<PageProps<"/insights/[slug]">, "params">) {
  const { slug } = await params;
  const index = articles.findIndex((a) => a.slug === slug);
  if (index === -1) notFound();
  const article = articles[index];
  const next = articles[(index + 1) % articles.length];
  const minutes = readingMinutes(article);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    articleSection: article.category,
    url: `${siteUrl}/insights/${article.slug}`,
    mainEntityOfPage: `${siteUrl}/insights/${article.slug}`,
    image: `${siteUrl}/insights/${article.slug}/opengraph-image`,
    author: { "@type": "Person", "@id": `${siteUrl}/#person`, name: profile.name, url: siteUrl },
  };

  return (
    <article className="container-x">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <div className="mx-auto max-w-3xl">
        <Link
          href="/#insights"
          className="group inline-flex items-center gap-2 text-[14px] font-medium text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-x-1" />
          Back to insights
        </Link>

        <Eyebrow className="mb-5 mt-10">{article.category}</Eyebrow>
        <h1 className="text-[clamp(2.25rem,5.2vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.04em] text-balance-pretty">
          {article.title}
        </h1>
        <p className="mt-6 max-w-2xl text-[19px] leading-relaxed text-muted">{article.description}</p>

        <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px] text-muted">
          <span className="font-medium text-ink">{profile.name}</span>
          <span aria-hidden>·</span>
          <time dateTime={article.publishedAt}>{formatArticleDate(article.publishedAt, "long")}</time>
          <span aria-hidden>·</span>
          <span>{minutes} min read</span>
        </div>
      </div>

      <Reveal delay={0.1} className="mx-auto mt-12 max-w-5xl">
        <div
          aria-hidden
          className={`relative aspect-[16/7] overflow-hidden rounded-[28px] bg-gradient-to-br ${insightTones[index % insightTones.length]}`}
        >
          <span className={`${serif} absolute -bottom-8 right-4 text-[clamp(8rem,22vw,16rem)] leading-none text-white/25`}>
            0{index + 1}
          </span>
          <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1.5 text-[12px] font-medium text-neutral-900">
            {article.category}
          </span>
        </div>
      </Reveal>

      <div className="mx-auto mt-14 max-w-2xl">
        {article.body.map((block, i) => (
          <Block key={i} block={block} />
        ))}
      </div>

      <div className="mx-auto mt-16 flex max-w-2xl flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
        <p className="text-[15px] text-muted">Working on something like this?</p>
        <ButtonLink href="/#contact">Start a project</ButtonLink>
      </div>

      <NextArticle article={next} index={(index + 1) % articles.length} />
    </article>
  );
}

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "p":
      return <p className="mt-6 text-[18px] leading-[1.75] text-ink-soft">{block.text}</p>;
    case "h2":
      return <h2 className="mt-14 text-[clamp(1.5rem,2.6vw,2rem)] font-medium leading-tight tracking-[-0.03em]">{block.text}</h2>;
    case "ul":
      return (
        <ul className="mt-6 space-y-3">
          {block.items.map((item) => (
            <li key={item} className="relative pl-6 text-[18px] leading-[1.7] text-ink-soft">
              <span aria-hidden className="absolute left-0 top-[0.7em] size-1.5 rounded-full bg-accent" />
              {item}
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="mt-6 space-y-3">
          {block.items.map((item, i) => (
            <li key={item} className="flex gap-4 text-[18px] leading-[1.7] text-ink-soft">
              <span aria-hidden className="pt-[0.2em] font-mono text-[13px] text-muted">
                0{i + 1}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      );
    case "callout":
      return (
        <aside className="card-elevated mt-12 rounded-[28px] p-7 sm:p-9" aria-label={block.title}>
          <p className="font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-muted">{block.title}</p>
          <ul className="mt-5 space-y-3.5">
            {block.items.map((item) => (
              <li key={item} className="flex gap-3 text-[16px] leading-relaxed">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                  <Check className="size-3" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </aside>
      );
  }
}

function NextArticle({ article, index }: { article: Article; index: number }) {
  return (
    <nav aria-label="Next article" className="mx-auto mt-20 max-w-5xl">
      <p className="font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-muted">Next article</p>
      <div className="group card-elevated card-hover relative mt-5 flex flex-col gap-6 rounded-[28px] p-3 [--hover-scale:1.01] sm:flex-row sm:items-center">
        <div
          aria-hidden
          className={`relative aspect-[16/10] shrink-0 overflow-hidden rounded-[22px] bg-gradient-to-br sm:aspect-square sm:w-44 ${insightTones[index % insightTones.length]}`}
        >
          <span className={`${serif} absolute -bottom-5 -right-1 text-[7rem] leading-none text-white/25 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-2 group-hover:scale-110`}>
            0{index + 1}
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-3 px-3 pb-4 sm:py-4 sm:pr-6">
          <p className="text-[13px] text-muted">
            {article.category} · <time dateTime={article.publishedAt}>{formatArticleDate(article.publishedAt)}</time> ·{" "}
            {readingMinutes(article)} min read
          </p>
          <h2 className="text-[clamp(1.35rem,2.4vw,1.75rem)] font-medium leading-snug tracking-[-0.025em]">
            <Link href={`/insights/${article.slug}`} className="after:absolute after:inset-0 after:rounded-[28px]">
              {article.title}
            </Link>
          </h2>
        </div>
        <span aria-hidden className="mr-6 hidden size-12 shrink-0 place-items-center rounded-full ring-1 ring-line transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:bg-inverse group-hover:text-on-inverse group-hover:ring-inverse sm:grid">
          <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
        </span>
      </div>
    </nav>
  );
}

function ArticleSkeleton() {
  return (
    <div className="container-x" aria-busy="true" aria-label="Loading article">
      <div className="mx-auto max-w-3xl animate-pulse">
        <div className="h-4 w-32 rounded-full bg-surface-2" />
        <div className="mt-12 h-3 w-24 rounded-full bg-surface-2" />
        <div className="mt-6 h-14 w-full rounded-2xl bg-surface-2" />
        <div className="mt-3 h-14 w-2/3 rounded-2xl bg-surface-2" />
        <div className="mt-8 h-5 w-full rounded-full bg-surface-2" />
      </div>
      <div className="mx-auto mt-12 aspect-[16/7] max-w-5xl animate-pulse rounded-[28px] bg-surface-2" />
    </div>
  );
}
