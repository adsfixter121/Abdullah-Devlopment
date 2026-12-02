import { profile } from "@/content/site";
import { ogContentType, ogSize } from "@/components/ui/og-card";
import Image from "./opengraph-image";

export const alt = `${profile.name} — ${profile.role}`;
export const size = ogSize;
export const contentType = ogContentType;

export default Image;
