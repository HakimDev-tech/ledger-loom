import type { MetadataRoute } from "next";
import { buildCanonicalUrl } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/services", "/clients", "/process", "/faq", "/about", "/contact"].map((route) => ({
    url: buildCanonicalUrl(route),
    lastModified: new Date(),
    changeFrequency: route === "" ? "monthly" : "yearly",
    priority: route === "" ? 1 : 0.7,
  }));
}
