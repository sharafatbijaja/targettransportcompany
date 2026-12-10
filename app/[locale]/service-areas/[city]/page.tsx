import { JsonLd } from "@/components/JsonLd";
import { ServiceAreaCityPage } from "@/components/ServiceAreasPages";
import { isLocale, locales } from "@/lib/content";
import { getCityFAQs, getServiceCity, serviceCities } from "@/lib/service-areas";
import { createServiceCityMetadata } from "@/lib/seo";
import { siteUrl } from "@/lib/site";
import { notFound } from "next/navigation";
import { Suspense } from "react";

type Props = { params: Promise<{ locale: string; city: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    serviceCities.map((city) => ({ locale, city: city.slug })),
  );
}

export async function generateMetadata({ params }: Props) {
  const { locale, city: slug } = await params;
  if (!isLocale(locale)) return {};
  const city = getServiceCity(slug);
  if (!city) return {};
  return createServiceCityMetadata(locale, city);
}

export default function Page({ params }: Props) {
  return (
    <Suspense fallback={null}>
      <ServiceAreaCityDetails params={params} />
    </Suspense>
  );
}

async function ServiceAreaCityDetails({ params }: Props) {
  const { locale, city: slug } = await params;
  if (!isLocale(locale)) notFound();
  const city = getServiceCity(slug);
  if (!city) notFound();

  const pageUrl = new URL(`/${locale}/service-areas/${city.slug}`, siteUrl).toString();
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: locale === "ar"
      ? `تأجير حافلات ونقل موظفين في ${city.name.ar}`
      : `Bus rental and staff transportation in ${city.name.en}`,
    serviceType: locale === "ar" ? "تأجير حافلات ونقل موظفين" : "Bus rental and staff transportation",
    description: locale === "ar"
      ? `خدمات نقل محلية إلى ${city.industrialHubs.ar[0]} ومسارات ${city.corridors.ar[0]}.`
      : `Local transport for ${city.industrialHubs.en[0]} and routes via ${city.corridors.en[0]}.`,
    url: pageUrl,
    areaServed: {
      "@type": "City",
      name: city.name.en,
      containedInPlace: { "@type": "Country", name: "Saudi Arabia" },
    },
    provider: { "@id": `${siteUrl}/#location` },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: getCityFAQs(city, locale).map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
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
        item: new URL(`/${locale}/service-areas`, siteUrl).toString(),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: city.name[locale],
        item: pageUrl,
      },
    ],
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />
      <ServiceAreaCityPage city={city} locale={locale} />
    </>
  );
}
