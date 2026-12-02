import { profile } from "@/content/site";
import { ogContentType, ogSize, renderOgCard } from "@/components/ui/og-card";

export const alt = `${profile.name} — ${profile.role}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({
    eyebrow: `${profile.role} · ${profile.location}`,
    title: profile.name,
    accent: "designs calm, useful products.",
    footer: "Product design · Design systems · Prototyping & motion",
  });
}
