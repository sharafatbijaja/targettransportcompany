import Link from "next/link";
import type { Locale } from "@/lib/content";
import type { FleetDetailKey } from "@/lib/seo";

const vehicles: {
  key: FleetDetailKey;
  name: Record<Locale, string>;
  capacity: Record<Locale, string>;
  monthly: Record<Locale, string>;
  daily: Record<Locale, string>;
}[] = [
  {
    key: "toyota-coaster-22-seater",
    name: { en: "Toyota Coaster", ar: "تويوتا كوستر" },
    capacity: { en: "22 seats", ar: "22 راكباً" },
    monthly: { en: "15,000 SAR", ar: "15,000 ريال" },
    daily: { en: "700 SAR", ar: "700 ريال" },
  },
  {
    key: "toyota-coaster-30-seater",
    name: { en: "Toyota Coaster", ar: "تويوتا كوستر" },
    capacity: { en: "30 seats", ar: "30 راكباً" },
    monthly: { en: "Custom contract", ar: "عقد مخصص" },
    daily: { en: "Custom quote", ar: "عرض سعر مخصص" },
  },
  {
    key: "higer-51-seater-bus",
    name: { en: "Higer Bus", ar: "حافلة هايجر" },
    capacity: { en: "51 seats", ar: "51 راكباً" },
    monthly: { en: "17,000 SAR", ar: "17,000 ريال" },
    daily: { en: "Custom quote", ar: "عرض سعر مخصص" },
  },
];

export function FleetComparisonTable({
  locale,
  activeVehicle,
  heading,
}: {
  locale: Locale;
  activeVehicle?: FleetDetailKey;
  heading?: string;
}) {
  const isArabic = locale === "ar";
  const rows = [
    {
      label: isArabic ? "السعة" : "Capacity",
      values: vehicles.map((vehicle) => vehicle.capacity[locale]),
    },
    {
      label: isArabic ? "السعر الشهري" : "Monthly price",
      values: vehicles.map((vehicle) => vehicle.monthly[locale]),
    },
    {
      label: isArabic ? "السعر اليومي" : "Daily price",
      values: vehicles.map((vehicle) => vehicle.daily[locale]),
    },
    {
      label: isArabic ? "السائق والوقود" : "Driver & fuel",
      values: vehicles.map(() => isArabic ? "مشمولان" : "Included"),
    },
    {
      label: isArabic ? "ضريبة القيمة المضافة" : "VAT",
      values: vehicles.map(() => isArabic ? "غير مشمولة" : "Excluded"),
    },
    {
      label: isArabic ? "القيادة الذاتية" : "Self-drive",
      values: vehicles.map(() => isArabic ? "غير متاحة" : "Not available"),
    },
  ];

  return (
    <section className="content-section fleet-comparison-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">
              {isArabic ? "مقارنة المواصفات والأسعار" : "Specs & pricing"}
            </span>
            <h2>
              {heading ??
                (isArabic
                  ? "قارن خيارات الحافلات والأسعار"
                  : "Compare bus specifications and prices")}
            </h2>
          </div>
        </div>
        <div className="info-card fleet-comparison-card">
          <div className="table-scroll">
            <table
              className="fleet-comparison-table"
              aria-label={
                heading ??
                (isArabic
                  ? "مقارنة الأسطول والأسعار"
                  : "Fleet and pricing comparison")
              }
            >
              <thead>
                <tr>
                  <th scope="col">{isArabic ? "المركبة" : "Vehicle"}</th>
                  {vehicles.map((vehicle) => (
                    <th
                      scope="col"
                      key={vehicle.key}
                      aria-current={vehicle.key === activeVehicle ? "true" : undefined}
                    >
                      <Link href={`/${locale}/fleet/${vehicle.key}`}>
                        {vehicle.name[locale]} — {vehicle.capacity[locale]}
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    {row.values.map((value, index) => (
                      <td key={`${row.label}-${vehicles[index].key}`}>{value}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            {isArabic
              ? "الأسعار بالريال السعودي، والضريبة غير مشمولة. يؤكد السعر النهائي والتوفر قبل الحجز."
              : "Prices are in SAR, VAT is excluded, and final availability and pricing are confirmed before booking."}
          </p>
        </div>
      </div>
    </section>
  );
}
