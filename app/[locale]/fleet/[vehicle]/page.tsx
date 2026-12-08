import { notFound } from "next/navigation";
import { Suspense } from "react";
import { FleetVehiclePage } from "@/components/FleetVehiclePage";
import { JsonLd } from "@/components/JsonLd";
import { isLocale, locales } from "@/lib/content";
import {
  createBreadcrumbSchema,
  createPageMetadata,
  createProductOfferSchema,
  fleetDetailKeys,
  isFleetDetailKey,
} from "@/lib/seo";
import { siteUrl } from "@/lib/site";
import { getFleetVehicle } from "@/lib/vehicles";

type Props = { params: Promise<{ locale: string; vehicle: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    fleetDetailKeys.map((vehicle) => ({ locale, vehicle })),
  );
}

export async function generateMetadata({ params }: Props) {
  const { locale, vehicle } = await params;
  if (!isLocale(locale) || !isFleetDetailKey(vehicle)) {
    return {};
  }
  return createPageMetadata(locale, vehicle);
}

export default function Page({ params }: Props) {
  return (
    <Suspense fallback={null}>
      <VehicleDetails params={params} />
    </Suspense>
  );
}

async function VehicleDetails({ params }: Props) {
  const { locale, vehicle } = await params;
  if (!isLocale(locale) || !isFleetDetailKey(vehicle)) {
    notFound();
  }

  const vehicleKey = vehicle;
  const details = getFleetVehicle(locale, vehicleKey);
  const path = `/${locale}/fleet/${vehicleKey}`;
  const product = createProductOfferSchema({
    locale,
    name: details.name,
    description: details.description,
    image: new URL(details.image, siteUrl).toString(),
    url: new URL(path, siteUrl).toString(),
    monthlyPrice: details.monthlyPrice,
    dailyPrice: details.dailyPrice,
  });
  const breadcrumb = createBreadcrumbSchema(
    locale,
    details.name,
    path,
  );

  return (
    <>
      <JsonLd data={product} />
      <JsonLd data={breadcrumb} />
      <FleetVehiclePage locale={locale} vehicleKey={vehicleKey} />
    </>
  );
}
