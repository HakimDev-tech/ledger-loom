import { ImageResponse } from "next/og";
import { SITE_HOSTNAME, SITE_NAME } from "@/lib/site";
export const alt = `${SITE_NAME} — Clarity in Every Figure`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#0C121D", color: "#F7F8FA", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "68px 72px", fontFamily: "Georgia, serif" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "Helvetica, Arial, sans-serif", fontSize: 20, letterSpacing: 2 }}>
          <span>LEDGER &amp; LOOM</span>
          <span style={{ color: "#3B82F6", fontSize: 14 }}>BOOKKEEPING CONCEPT</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 70, lineHeight: 1.04 }}>Clarity in every figure, every month.</div>
          <div style={{ fontSize: 24, color: "#94A3B8", fontFamily: "Helvetica, Arial, sans-serif" }}>Bookkeeping, owner reporting, tax-prep coordination &amp; payroll support.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "#64748B", fontFamily: "Helvetica, Arial, sans-serif", borderTop: "1px solid rgba(255,255,255,0.14)", paddingTop: 20 }}>
          <span>{SITE_HOSTNAME.toUpperCase()}</span>
          <span>CONCEPT BY HK LABS</span>
        </div>
      </div>
    ),
    size
  );
}
