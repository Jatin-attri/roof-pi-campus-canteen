import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/menu", "/order", "/about", "/qr"];
  return routes.map((route) => ({
    url: `${siteConfig.baseUrl}${route}`,
    lastModified: "2026-12-06",
    changeFrequency: route === "/menu" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/menu" ? 0.9 : 0.7,
  }));
}
