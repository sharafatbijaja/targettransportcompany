import { HomePage } from "@/components/HomePage";
import { getCopy, locales, type Locale } from "@/lib/content";
import { JsonLd } from "@/components/JsonLd";
import { createBreadcrumbSchema, createPageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const safeLocale: Locale = locale === "ar" ? "ar" : "en";
  return createPageMetadata(safeLocale, "home");
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Page({ params }: Props) {
  const { locale: value } = await params;
  const locale: Locale = value === "ar" ? "ar" : "en";
  const copy = getCopy(locale);
  const faqEntities = copy.home.faqs
    .filter((faq) => faq.question.trim() && faq.answer.trim())
    .map((faq) => ({
      "@type": "Question",
      name: faq.question.trim(),
      acceptedAnswer: { "@type": "Answer", text: faq.answer.trim() },
    }));
  const faqSchema = faqEntities.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqEntities,
      }
    : null;
  const breadcrumbSchema = createBreadcrumbSchema(
    locale,
    locale === "ar" ? "الرئيسية" : "Home",
    `/${locale}`,
  );

  return (
    <>
      {faqSchema && <JsonLd data={faqSchema} />}
      <JsonLd data={breadcrumbSchema} />
      <HomePage locale={locale} />
    </>
  );
}
