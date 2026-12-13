import type { MetadataRoute } from "next";

const BASE = "https://free-lavalink.cratehost.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: BASE, lastModified: now, changeFrequency: "hourly", priority: 1.0 },
    { url: `${BASE}/ssl`, lastModified: now, changeFrequency: "hourly", priority: 0.9 },
    { url: `${BASE}/non-ssl`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${BASE}/rest-api`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/faq`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/submit`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
  ];
}
