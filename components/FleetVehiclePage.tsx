import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FleetComparisonTable } from "@/components/FleetComparisonTable";
import { PageIntro } from "@/components/PageIntro";
import { QuickAnswer } from "@/components/QuickAnswer";
import type { Locale } from "@/lib/content";
import { getQuickAnswer, type FleetDetailKey } from "@/lib/seo";
import { getFleetVehicle } from "@/lib/vehicles";

export function FleetVehiclePage({
  locale,
  vehicleKey,
}: {
  locale: Locale;
  vehicleKey: FleetDetailKey;
}) {
  const vehicle = getFleetVehicle(locale, vehicleKey);

  return (
    <main>
      <PageIntro
        locale={locale}
        pageKey="fleet"
        eyebrow={vehicle.eyebrow}
        heading={vehicle.heading}
        intro={vehicle.intro}
      />
      <QuickAnswer locale={locale} answer={getQuickAnswer(locale, vehicleKey)} />
      <section className="content-section">
        <div className="container">
          <div className="vehicle-pricing-grid">
            <article className="vehicle-pricing-card">
              <Image
                className="vehicle-pricing-image"
                src={vehicle.image}
                alt={vehicle.imageAlt}
                width={1640}
                height={640}
                sizes="(max-width: 840px) calc(100vw - 80px), 520px"
              />
              <h2 className="vehicle-pricing-title">{vehicle.heading}</h2>
              <p>{vehicle.description}</p>
            </article>
            <article className="vehicle-pricing-card">
              <Image
                className="vehicle-pricing-image"
                src="/images/saudi-routes-hero.svg"
                alt={vehicle.coverageImageAlt}
                width={900}
                height={586}
                sizes="(max-width: 840px) calc(100vw - 80px), 520px"
                unoptimized
              />
              <h2 className="vehicle-pricing-title">
                {locale === "ar" ? "تأجير حافلات الشركات في السعودية" : "Corporate bus rental across Saudi Arabia"}
              </h2>
              <p>{vehicle.coverageDescription}</p>
            </article>
          </div>
          <div className="vehicle-booking-cta">
            <Link className="button button-primary" href={`/${locale}/booking`}>
              {locale === "ar" ? "اطلب عرض سعر" : "Request a quote"}
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <FleetComparisonTable locale={locale} activeVehicle={vehicleKey} />
    </main>
  );
}
