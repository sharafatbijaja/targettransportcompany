import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { FleetComparisonTable } from "@/components/FleetComparisonTable";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { QuickAnswer } from "@/components/QuickAnswer";
import { getIndustryService, industryServiceSlugs, type IndustryServiceSlug } from "@/lib/industry-services";
import { serviceCities } from "@/lib/service-areas";
import { siteUrl } from "@/lib/site";
import type { Locale } from "@/lib/content";

const guarantees: Record<Locale, { title: string; description: string }[]> = {
  en: [
    { title: "2019–2026 fleet", description: "Modern vehicle models are planned against route, passenger capacity and operating requirements." },
    { title: "TGA compliance", description: "Transport is arranged in line with applicable Transport General Authority requirements." },
    { title: "GPS tracking", description: "GPS tracking supports operational visibility for scheduled service." },
    { title: "Driver and fuel", description: "A professional company driver and fuel are included in the service." },
    { title: "Backup vehicle SLA", description: "Backup vehicle response and service-level terms are confirmed in the contract." },
    { title: "24/7 dispatch", description: "Dispatch support operates around the clock from Riyadh and KSA operational hubs." },
  ],
  ar: [
    { title: "أسطول موديلات 2019–2026", description: "تتم مواءمة المركبات الحديثة مع المسار وسعة الركاب ومتطلبات التشغيل." },
    { title: "الامتثال لمتطلبات هيئة النقل", description: "يتم ترتيب النقل بما يتوافق مع متطلبات الهيئة العامة للنقل المطبقة." },
    { title: "تتبع GPS", description: "يدعم تتبع GPS وضوح العمليات للخدمة المجدولة." },
    { title: "السائق والوقود", description: "يشمل التشغيل سائقاً محترفاً من الشركة والوقود." },
    { title: "اتفاقية مستوى خدمة للمركبة الاحتياطية", description: "يتم تأكيد زمن استجابة المركبة الاحتياطية وشروط مستوى الخدمة في العقد." },
    { title: "إرسال على مدار الساعة", description: "يتوفر دعم الإرسال على مدار الساعة من الرياض ومراكز التشغيل في المملكة." },
  ],
};

const labels = {
  en: {
    challenges: "Sector challenges & operational guarantees",
    challengeIntro: "The service plan is scoped to the operating conditions of this sector.",
    images: "Transport in operation",
    related: "Related industries",
    quote: "Get a Quote",
    faq: "Frequently asked questions",
  },
  ar: {
    challenges: "تحديات القطاع وضمانات التشغيل",
    challengeIntro: "تُحدد خطة الخدمة بما يلائم ظروف التشغيل الخاصة بهذا القطاع.",
    images: "النقل أثناء التشغيل",
    related: "قطاعات ذات صلة",
    quote: "اطلب عرض سعر",
    faq: "الأسئلة الشائعة",
  },
} satisfies Record<Locale, Record<string, string>>;

export function IndustryServicePage({
  locale,
  slug,
}: {
  locale: Locale;
  slug: IndustryServiceSlug;
}) {
  const service = getIndustryService(slug);
  const copy = service;
  const currentIndex = industryServiceSlugs.indexOf(slug);
  const relatedSlugs = [
    industryServiceSlugs[(currentIndex + 1) % industryServiceSlugs.length],
    industryServiceSlugs[(currentIndex + 2) % industryServiceSlugs.length],
    industryServiceSlugs[(currentIndex + 3) % industryServiceSlugs.length],
  ];
  const pageUrl = new URL(`/${locale}/services/${slug}`, siteUrl).toString();
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs[locale].map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: service.name[locale],
    serviceType: service.name[locale],
    description: service.summary[locale],
    url: pageUrl,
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
        name: locale === "ar" ? "الخدمات" : "Services",
        item: new URL(`/${locale}/services`, siteUrl).toString(),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.name[locale],
        item: pageUrl,
      },
    ],
  };

  return (
    <main>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />
      <PageIntro
        locale={locale}
        pageKey="services"
        eyebrow={service.name[locale]}
        heading={service.heading[locale]}
        intro={service.challenge[locale]}
      />
      <QuickAnswer locale={locale} answer={service.summary[locale]} />

      <section className="content-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">{copy.name[locale]}</span>
              <h2>{labels[locale].images}</h2>
            </div>
          </div>
          <div className="vehicle-pricing-grid">
            {service.images.map((imageNumber, index) => (
              <figure className="vehicle-pricing-card" key={imageNumber}>
                <Image
                  className="vehicle-pricing-image"
                  src={`/images/placeholder-image-${imageNumber}.webp`}
                  alt={service.imageAlts[index][locale]}
                  width={1140}
                  height={878}
                  sizes="(max-width: 840px) calc(100vw - 80px), 520px"
                />
                <figcaption className="vehicle-pricing-title">
                  {service.imageAlts[index][locale]}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section section-muted">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">{service.name[locale]}</span>
              <h2>{labels[locale].challenges}</h2>
            </div>
            <p>{service.challenge[locale]} {labels[locale].challengeIntro}</p>
          </div>
          <div className="card-grid card-grid-three">
            {guarantees[locale].map((guarantee) => (
              <article className="info-card" key={guarantee.title}>
                <h3>{guarantee.title}</h3>
                <p>{guarantee.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FleetComparisonTable locale={locale} />

      <section className="content-section">
        <div className="container faq-container">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">{service.name[locale]}</span>
              <h2>{labels[locale].faq}</h2>
            </div>
          </div>
          <div className="faq-list">
            {service.faqs[locale].map((faq) => (
              <details className="faq-item" key={faq.question}>
                <summary>{faq.question}<ChevronDown size={18} aria-hidden="true" /></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section section-muted">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">{service.name[locale]}</span>
              <h2>{labels[locale].related}</h2>
            </div>
          </div>
          <div className="card-grid card-grid-three">
            {relatedSlugs.map((relatedSlug) => (
              <article className="info-card" key={relatedSlug}>
                <h3>{getIndustryService(relatedSlug).name[locale]}</h3>
                <Link className="text-link" href={`/${locale}/services/${relatedSlug}`}>
                  {locale === "ar" ? "تفاصيل الخدمة" : "View Service Details"}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
          <div className="vehicle-booking-cta">
            <Link className="button button-primary" href={`/${locale}/booking?service=${slug}`}>
              {labels[locale].quote}
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
