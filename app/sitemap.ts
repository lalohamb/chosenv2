import type { MetadataRoute } from "next";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://definitely-chosen.com";

const routes: { url: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { url: "/",          priority: 1.0, changeFrequency: "weekly" },
  { url: "/about",     priority: 0.8, changeFrequency: "monthly" },
  { url: "/ministry",  priority: 0.9, changeFrequency: "monthly" },
  { url: "/events",    priority: 0.9, changeFrequency: "weekly" },
  { url: "/shop",      priority: 0.9, changeFrequency: "weekly" },
  { url: "/resources", priority: 0.8, changeFrequency: "monthly" },
  { url: "/contact",   priority: 0.7, changeFrequency: "yearly" },
  { url: "/teaching",  priority: 0.6, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map(({ url, priority, changeFrequency }) => ({
    url: `${base}${url}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
