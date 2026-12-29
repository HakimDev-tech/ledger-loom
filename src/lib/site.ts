export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://ledger-loom.vercel.app";
export const SITE_HOSTNAME = new URL(SITE_URL).hostname;
export const SITE_NAME = "Ledger & Loom";
export const SITE_DESCRIPTION =
  "Calm, structured bookkeeping, monthly reporting, payroll support, and tax-readiness coordination for founders and small businesses.";

export function buildCanonicalUrl(path = ""): string {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
