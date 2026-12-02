import { articles, getArticle } from "@/content/insights";
import { profile } from "@/content/site";
import { ogContentType, ogSize, renderOgCard } from "@/components/ui/og-card";

export const alt = `Article by ${profile.name}`;
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  return renderOgCard({
    eyebrow: article ? `Insights · ${article.category}` : "Insights",
    title: article?.title ?? `Notes on craft & process`,
    footer: `${profile.name} · ${profile.role}`,
  });
}
