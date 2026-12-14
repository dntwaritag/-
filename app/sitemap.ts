import type { MetadataRoute } from "next";
import { getProjects, profile } from "../lib/content";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = profile.siteUrl.replace(/\/$/, "");
  return ["/", ...getProjects().filter((p) => p.featured).map((p) => `/projects/${p.slug}/`)].map((u) => ({ url: base + u }));
}
