import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

interface OgImageProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

/** Shared Open Graph card used for the home page and each case study. */
export function renderOgImage({ eyebrow, title, subtitle }: OgImageProps) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#070b14",
        color: "#e8edf5",
        padding: "72px 80px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 14, height: 14, borderRadius: 3, background: "#5fd6ea" }} />
        <div style={{ fontSize: 28, color: "#a7b3c6" }}>{site.name}</div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 24, letterSpacing: 3, textTransform: "uppercase", color: "#5fd6ea" }}>
          {eyebrow}
        </div>
        <div
          style={{
            marginTop: 20,
            fontSize: 66,
            fontWeight: 600,
            lineHeight: 1.08,
            letterSpacing: -2,
            maxWidth: 1000,
          }}
        >
          {title}
        </div>
        {subtitle ? (
          <div style={{ marginTop: 24, fontSize: 28, lineHeight: 1.4, color: "#a7b3c6", maxWidth: 980 }}>
            {subtitle}
          </div>
        ) : null}
      </div>

      <div style={{ display: "flex", height: 2, width: "100%", background: "#1b2640" }} />
    </div>,
    ogSize,
  );
}
