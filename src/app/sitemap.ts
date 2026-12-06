import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/metadata";

const routes = ["/", "/about", "/contact", "/privacy", "/terms", "/disclaimer", "/delete-account"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: new URL(path, siteUrl).toString(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.6,
  }));
}
