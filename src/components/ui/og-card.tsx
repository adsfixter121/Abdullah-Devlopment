import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile, siteUrl } from "@/content/site";

/**
 * Shared renderer for generated social cards (app/opengraph-image, app/twitter-image,
 * insights/[slug]/opengraph-image). Server-only: reads the circular portrait mark from disk.
 * Mirrors the site's dark theme tokens (bg #0d0d0c, ink #f2f0ea, accent #fc5508).
 */
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

// Read once at module scope — it never changes per request ("predictable value").
const portrait = `data:image/png;base64,${readFileSync(join(process.cwd(), "src/assets/brand/mark-dark.png")).toString("base64")}`;

const c = {
  bg: "#0d0d0c",
  ink: "#f2f0ea",
  muted: "#8f8d86",
  line: "rgba(242,240,234,0.12)",
  accent: "#fc5508",
};

export function renderOgCard({
  eyebrow,
  title,
  accent,
  footer,
}: {
  eyebrow: string;
  /** Main headline. */
  title: string;
  /** Optional trailing words rendered in the accent colour. */
  accent?: string;
  footer?: string;
}) {
  const host = new URL(siteUrl).host;
  const long = title.length + (accent?.length ?? 0) > 48;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: c.bg,
          color: c.ink,
          position: "relative",
        }}
      >
        {/* Accent glow, as in the contact/footer cards */}
        <div
          style={{
            position: "absolute",
            left: -220,
            top: -260,
            width: 720,
            height: 720,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(252,85,8,0.38) 0%, rgba(252,85,8,0) 65%)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 22, letterSpacing: "0.08em", textTransform: "uppercase", color: c.muted }}>
            <div style={{ width: 10, height: 10, borderRadius: 9999, background: c.accent }} />
            {eyebrow}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element -- rendered by Satori, not the browser */}
          <img src={portrait} width={112} height={112} alt="" style={{ borderRadius: 9999 }} />
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", fontSize: long ? 68 : 92, lineHeight: 1.04, letterSpacing: "-0.045em", maxWidth: 1000 }}>
          <span>{title}</span>
          {accent && <span style={{ color: c.accent, marginLeft: 22 }}>{accent}</span>}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: `1px solid ${c.line}`,
            paddingTop: 28,
            fontSize: 24,
            color: c.muted,
          }}
        >
          <span style={{ color: c.ink }}>{footer ?? `${profile.name} · ${profile.role}`}</span>
          <span>{host}</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
