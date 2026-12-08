import { JsonLd } from "@/components/JsonLd";
import { ServiceAreasHubPage } from "@/components/ServiceAreasPages";
import { isLocale, locales } from "@/lib/content";
import { serviceCities } from "@/lib/service-areas";
import { createServiceAreasHubMetadata } from "@/lib/seo";
import { siteUrl } from "@/lib/site";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return createServiceAreasHubMetadata(locale);
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const pageUrl = new URL(`/${locale}/service-areas`, siteUrl).toString();
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: locale === "ar" ? "خدمات النقل في مناطق المملكة" : "Bus and staff transport across Saudi Arabia",
    serviceType: locale === "ar" ? "تأجير حافلات ونقل موظفين" : "Bus rental and staff transportation",
    url: pageUrl,
    description: locale === "ar"
      ? "تغطية نقل الشركات والمجموعات في مناطق المملكة الخمس، مع تنسيق الإرسال من الرياض والدمام."
      : "Corporate and group transport across five Saudi regions, coordinated from Riyadh and Dammam dispatch hubs.",
    areaServed: serviceCities.map((city) => ({
      "@type": "City",
      name: city.name.en,
      containedInPlace: { "@type": "Country", name: "Saudi Arabia" },
    })),
    provider: { "@id": `${siteUrl}/#location` },
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: locale === "ar" ? "الرئيسية" : "Home",
        item: new URL(`/${locale}`, siteUrl).toString(),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: locale === "ar" ? "مناطق الخدمة" : "Service areas",
        item: pageUrl,
      },
    ],
  };
  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />
      <ServiceAreasHubPage locale={locale} />
    </>
  );
}
