import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ContentPage } from "@/components/ContentPage";
import { JsonLd } from "@/components/JsonLd";
import {
  getCopy,
  getPageFaqs,
  isLocale,
  isPageKey,
  locales,
  pageKeys,
} from "@/lib/content";
import { serviceCities } from "@/lib/service-areas";
import { siteUrl } from "@/lib/site";
import { createBreadcrumbSchema, createPageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    pageKeys.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isPageKey(slug)) return {};
  return createPageMetadata(locale, slug);
}

export default function Page({ params }: Props) {
  return (
    <Suspense fallback={null}>
      <PageContent params={params} />
    </Suspense>
  );
}

async function PageContent({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isPageKey(slug)) notFound();

  const page = getCopy(locale).pages[slug];
  const areaServed = serviceCities.map((city) => ({
    "@type": "City",
    name: city.name.en,
    containedInPlace: { "@type": "Country", name: "Saudi Arabia" },
  }));
  const serviceSchema =
    slug === "services"
      ? page.sections.slice(0, 2).flatMap((section) =>
          (section.cards ?? []).flatMap((card) => {
            const name = card.title.trim();
            const description = card.description?.trim();
            const serviceType = section.title.trim();
            if (!name || !description || !serviceType) return [];

            return [{
              "@context": "https://schema.org",
              "@type": "Service",
              name,
              description,
              url: new URL(`/${locale}/services`, siteUrl).toString(),
              areaServed,
              serviceType,
              provider: { "@id": `${siteUrl}/#location` },
            }];
          }),
        )
      : [];
  const fleetSchema = slug === "fleet"
    ? {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: locale === "ar" ? "مركبات أسطول تارجت للنقل" : "Target Transport Fleet Vehicles",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            item: {
              "@type": "Service",
              name: locale === "ar" ? "حافلة هايجر (51 راكب)" : "Higer Bus (51-Seater)",
              description: locale === "ar"
                ? "حافلة هايجر كبيرة بسعة 51 راكباً، مع سائق ووقود."
                : "Full-size 51-seat Higer bus rental with driver and fuel.",
              serviceType: locale === "ar" ? "تأجير حافلات" : "Bus rental",
              provider: { "@id": `${siteUrl}/#location` },
              areaServed: "Saudi Arabia",
              url: new URL(`/${locale}/fleet/higer-51-seater-bus`, siteUrl).toString(),
              image: new URL("/images/higer-bus-51seats.webp", siteUrl).toString(),
              offers: {
                "@type": "Offer",
                price: 17000,
                priceCurrency: "SAR",
                description: locale === "ar" ? "إيجار شهري" : "Monthly rental",
              },
            },
          },
          {
            "@type": "ListItem",
            position: 2,
            item: {
              "@type": "Service",
              name: locale === "ar" ? "تويوتا كوستر (22 راكب)" : "Toyota Coaster (22-Seater)",
              description: locale === "ar"
                ? "تويوتا كوستر بسعة 22 راكباً، مع سائق ووقود."
                : "22-seat Toyota Coaster rental with driver and fuel.",
              serviceType: locale === "ar" ? "تأجير حافلات" : "Bus rental",
              provider: { "@id": `${siteUrl}/#location` },
              areaServed: "Saudi Arabia",
              url: new URL(`/${locale}/fleet/toyota-coaster-22-seater`, siteUrl).toString(),
              image: new URL("/images/toyota-coaster-2026.webp", siteUrl).toString(),
              offers: [
                {
                  "@type": "Offer",
                  price: 15000,
                  priceCurrency: "SAR",
                  description: locale === "ar" ? "إيجار شهري" : "Monthly rental",
                },
                {
                  "@type": "Offer",
                  price: 700,
                  priceCurrency: "SAR",
                  description: locale === "ar" ? "إيجار يومي" : "Daily rental",
                },
              ],
            },
          },
          {
            "@type": "ListItem",
            position: 3,
            item: {
              "@type": "Service",
              name: locale === "ar" ? "تويوتا كوستر (30 راكباً)" : "Toyota Coaster (30-Seater)",
              description: locale === "ar"
                ? "باص كوستر بسعة 30 راكباً بعقد مخصص، مع سائق ووقود."
                : "30-seat Toyota Coaster available on a custom contract with driver and fuel.",
              serviceType: locale === "ar" ? "تأجير حافلات" : "Bus rental",
              provider: { "@id": `${siteUrl}/#location` },
              areaServed: "Saudi Arabia",
              url: new URL(`/${locale}/fleet/toyota-coaster-30-seater`, siteUrl).toString(),
              image: new URL("/images/toyota-coaster-2026.webp", siteUrl).toString(),
              offers: {
                "@type": "Offer",
                description: locale === "ar" ? "السعر يحدد بعقد مخصص" : "Price set by custom contract",
              },
            },
          },
        ],
      }
    : null;
  const faqEntities = getPageFaqs(locale, slug)
    .filter((faq) => faq.question.trim() && faq.answer.trim())
    .map((faq) => ({
      "@type": "Question",
      name: faq.question.trim(),
      acceptedAnswer: { "@type": "Answer", text: faq.answer.trim() },
    }));
  const faqSchema = faqEntities?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqEntities,
      }
    : null;
  const breadcrumbSchema = createBreadcrumbSchema(
    locale,
    page.heading,
    `/${locale}/${slug}`,
  );
  const aboutSchema = slug === "about" ? {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: page.title,
    description: page.description,
    inLanguage: locale,
    ...(siteUrl ? { url: new URL(`/${locale}/about`, siteUrl).toString() } : {}),
    mainEntity: { "@id": `${siteUrl}/#organization` },
  } : null;
  const contactSchema = slug === "contact"
    ? {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      name: page.title,
      description: page.description,
      inLanguage: locale,
      ...(siteUrl ? { url: new URL(`/${locale}/contact`, siteUrl).toString() } : {}),
      mainEntity: { "@id": `${siteUrl}/#location` },
    }
    : null;

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      {aboutSchema && <JsonLd data={aboutSchema} />}
      {contactSchema && <JsonLd data={contactSchema} />}
      {serviceSchema.map((schema) => <JsonLd key={schema.name} data={schema} />)}
      {fleetSchema && <JsonLd data={fleetSchema} />}
      {faqSchema && <JsonLd data={faqSchema} />}
      <ContentPage locale={locale} pageKey={slug} />
    </>
  );
}
