export const SITE_URL = "https://ledger-loom-abdelhakimkoumad-5510s-projects.vercel.app";
export const SITE_HOSTNAME = new URL(SITE_URL).hostname;
export const SITE_NAME = "Ledger & Loom";
export const SITE_TAGLINE = "Quiet clarity for your monthly numbers.";
export const SITE_DESCRIPTION =
  "Disciplined bookkeeping, readable financial reporting, and calm month-end rhythms built for independent teams and founders.";

export function buildCanonicalUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return new URL(
    `${SITE_URL}${normalized === "/" ? "/" : normalized}`
  ).toString();
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
