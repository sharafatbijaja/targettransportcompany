import type { MetadataRoute } from "next";
import { pageKeys, locales } from "@/lib/content";
import { fleetDetailKeys } from "@/lib/seo";
import { industryServiceSlugs } from "@/lib/industry-services";
import { serviceCities } from "@/lib/service-areas";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    ...pageKeys.map((page) => `/${page}`),
    ...fleetDetailKeys.map((vehicle) => `/fleet/${vehicle}`),
    ...industryServiceSlugs.map((slug) => `/services/${slug}`),
    "/service-areas",
    ...serviceCities.map((city) => `/service-areas/${city.slug}`),
  ];
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      alternates: {
        languages: {
          en: `${siteUrl}/en${path}`,
          ar: `${siteUrl}/ar${path}`,
          "x-default": `${siteUrl}/en${path}`,
        },
      },
    })),
  );
}
