import type { MetadataRoute } from "next";
import { profile } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.name} — ${profile.role}`,
    short_name: profile.firstName, // "Abdullah" — ≤ 12 chars so it isn't truncated under the home-screen icon
    description: profile.intro,
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    // Manifest colours can't follow prefers-color-scheme; the dark theme tokens suit
    // the splash screen in both modes. The per-scheme browser UI colour comes from
    // the `viewport.themeColor` media queries in layout.tsx.
    background_color: "#0d0d0c",
    theme_color: "#0d0d0c",
    icons: [
      { src: "/brand/icon-dark-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/brand/icon-dark-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/brand/apple-touch-icon.png", sizes: "180x180", type: "image/png", purpose: "any" },
    ],
  };
}
