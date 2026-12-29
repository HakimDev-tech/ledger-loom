import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0C121D",
          padding: "76px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: "28px", fontWeight: 600, color: "#F7F8FA" }}>
          {SITE_NAME}
        </div>
        <div style={{ fontSize: "62px", fontWeight: 500, color: "#F7F8FA", lineHeight: 1.12, maxWidth: "960px" }}>
          {SITE_TAGLINE}
        </div>
        <div style={{ width: "160px", height: "8px", borderRadius: "999px", background: "#3B82F6" }} />
      </div>
    ),
    size
  );
}
