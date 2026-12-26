import type { MetadataRoute } from "next";
import { profile, projects } from "@/lib/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!profile.siteUrl) return [];
  const base = profile.siteUrl.replace(/\/$/, "");
  return ["", "/resume", ...projects.map(({ slug }) => `/work/${slug}`)].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
