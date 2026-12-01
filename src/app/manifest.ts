import type { MetadataRoute } from "next";
import { profile } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.name} — ${profile.role}`,
    short_name: profile.name,
    description: profile.intro,
    start_url: "/",
    display: "standalone",
    background_color: "#f3f1ec",
    theme_color: "#f3f1ec",
    icons: [
      { src: "/brand/icon-light-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-light-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
