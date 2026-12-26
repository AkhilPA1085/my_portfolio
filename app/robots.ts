import type { MetadataRoute } from "next";
import { profile } from "@/lib/portfolio";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(profile.siteUrl ? { sitemap: `${profile.siteUrl.replace(/\/$/, "")}/sitemap.xml` } : {}),
  };
}
