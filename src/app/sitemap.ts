import { MetadataRoute } from "next";
import { siteConfig } from "./site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.baseUrl.replace(/\/$/, "");
  const now = new Date();
  return [
    { url: base, lastModified: now, changeFrequency: "weekly" as const, priority: 1 },
    { url: `${base}/watch`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${base}/changelog`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 },
    { url: `${base}/terms`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.4 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.4 },
    { url: `${base}/donate`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${base}/support`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.5 },
  ];
}
