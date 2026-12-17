import type { MetadataRoute } from "next";
import { categories } from "@/data/services";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/request", "/how-it-works", "/for-business", "/shop", "/our-engineers", "/join", "/about", "/faq", "/contact", "/terms", "/privacy"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, priority: p === "" ? 1 : 0.7 })),
    ...categories.map((c) => ({ url: `${site.url}/services/${c.slug}`, priority: 0.8 })),
    ...categories.flatMap((c) => c.services.map((s) => ({ url: `${site.url}/services/${c.slug}/${s.slug}`, priority: 0.8 }))),
  ];
}
