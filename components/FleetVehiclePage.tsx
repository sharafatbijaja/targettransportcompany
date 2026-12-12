import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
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
          <div className="fleet-detail-layout">
            <div className="fleet-detail-image-column">
              <Image
                className="fleet-detail-image"
                src={vehicle.image}
                alt={vehicle.imageAlt}
                width={1567}
                height={1207}
                sizes="(max-width: 820px) calc(100vw - 72px), (max-width: 1200px) 50vw, 560px"
                unoptimized
              />
            </div>
            <div className="fleet-detail-copy">
              <span className="section-eyebrow">{vehicle.name}</span>
              <h2 className="vehicle-pricing-title">{vehicle.heading}</h2>
              <p>{vehicle.description}</p>
              <ul className="fleet-detail-features">
                {vehicle.features.map((feature) => (
                  <li key={feature}>
                    <BadgeCheck size={18} aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Link className="button button-primary" href={`/${locale}/booking`}>
                {locale === "ar" ? "اطلب عرض سعر" : "Request a quote"}
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <FleetComparisonTable locale={locale} activeVehicle={vehicleKey} />
    </main>
  );
}
