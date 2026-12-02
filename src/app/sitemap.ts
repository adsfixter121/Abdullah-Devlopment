import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site";
import { articles } from "@/content/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const latest = articles.map((a) => a.publishedAt).sort().at(-1);
  return [
    {
      url: siteUrl,
      lastModified: latest,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...articles.map((a) => ({
      url: `${siteUrl}/insights/${a.slug}`,
      lastModified: a.publishedAt,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
