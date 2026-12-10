import { notFound } from "next/navigation";
import { Suspense } from "react";
import { IndustryServicePage } from "@/components/IndustryServicePage";
import { industryServiceSlugs, isIndustryServiceSlug } from "@/lib/industry-services";
import { isLocale, locales } from "@/lib/content";
import { createIndustryServiceMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    industryServiceSlugs.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isIndustryServiceSlug(slug)) return {};
  return createIndustryServiceMetadata(locale, slug);
}

export default function Page({ params }: Props) {
  return (
    <Suspense fallback={null}>
      <IndustryServiceDetails params={params} />
    </Suspense>
  );
}

async function IndustryServiceDetails({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isIndustryServiceSlug(slug)) notFound();
  return <IndustryServicePage locale={locale} slug={slug} />;
}
