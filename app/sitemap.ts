import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";
import { getPublicCatalog } from "@/lib/public-catalog";
import { occasionPackagesUrl } from "@/lib/occasion-url";
import { areaPath, cateringAreas } from "@/lib/catering-areas";
export const revalidate = 60;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const catalog = await getPublicCatalog();
  return [
    "",
    "/nikah",
    "/walima",
    "/aqiqah",
    "/corporate-events",
    "/packages",
    "/best-catering-services-in-bangalore",
    "/catering-areas",
    ...cateringAreas.map(areaPath),
    ...catalog.occasions.map(occasionPackagesUrl),
    "/about",
    "/contact",
    "/blog",
    "/blog/muslim-wedding-catering-bangalore-menu-guide",
    "/privacy",
    "/terms",
  ].map((path) => ({
    url: `${siteUrl}${path}`,
  }));
}
