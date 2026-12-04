import type { MetadataRoute } from "next";
import { site, nav } from "@/lib/site";
import { rooms } from "@/lib/rooms";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = nav.map((item) => ({
    url: `${site.domain}${item.href}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: item.href === "/" ? 1 : 0.8,
  }));

  staticPages.push({
    url: `${site.domain}/book`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  });

  const roomPages = rooms.map((room) => ({
    url: `${site.domain}/rooms/${room.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...roomPages];
}
