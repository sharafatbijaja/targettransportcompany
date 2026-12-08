import type { Locale } from "@/lib/content";
import {
  industryServiceSlugs,
  industryServices,
  type IndustryServiceSlug,
} from "@/lib/industry-services";

const vehicleMatches: Record<IndustryServiceSlug, Record<Locale, string>> = {
  "construction-mega-projects-transport": {
    en: "30-seat Coaster or 51-seat Higer",
    ar: "كوستر 30 أو هايجر 51 راكباً",
  },
  "corporate-staff-transportation": {
    en: "22/30-seat Coaster or 51-seat Higer",
    ar: "كوستر 22/30 أو هايجر 51 راكباً",
  },
  "industrial-factory-transport-modon": {
    en: "30-seat Coaster or 51-seat Higer",
    ar: "كوستر 30 أو هايجر 51 راكباً",
  },
  "school-university-bus-rental": {
    en: "22/30-seat Coaster",
    ar: "كوستر 22 أو 30 راكباً",
  },
  "hospital-healthcare-staff-transport": {
    en: "22/30-seat Coaster or 51-seat Higer",
    ar: "كوستر 22/30 أو هايجر 51 راكباً",
  },
  "hajj-umrah-bus-transport": {
    en: "22/30-seat Coaster or 51-seat Higer",
    ar: "كوستر 22/30 أو هايجر 51 راكباً",
  },
  "events-exhibitions-vip-transport": {
    en: "Coaster/Higer; VIP GMC or van on request",
    ar: "كوستر/هايجر؛ وGMC أو فان لكبار الشخصيات عند الطلب",
  },
  "manpower-agency-bus-leasing": {
    en: "22/30-seat Coaster or 51-seat Higer",
    ar: "كوستر 22/30 أو هايجر 51 راكباً",
  },
  "airport-crew-shuttle-riyadh": {
    en: "22/30-seat Coaster or 51-seat Higer",
    ar: "كوستر 22/30 أو هايجر 51 راكباً",
  },
  "oil-gas-contractors-transport": {
    en: "30-seat Coaster or 51-seat Higer",
    ar: "كوستر 30 أو هايجر 51 راكباً",
  },
};

export function SectorVehicleTable({ locale }: { locale: Locale }) {
  const isArabic = locale === "ar";

  return (
    <section className="content-section sector-vehicle-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">
              {isArabic ? "اختيار المركبة حسب القطاع" : "Vehicle planning"}
            </span>
            <h2>
              {isArabic
                ? "مصفوفة القطاعات والمركبات"
                : "Sector-to-vehicle matrix"}
            </h2>
          </div>
        </div>
        <div className="info-card fleet-comparison-card">
          <div className="table-scroll">
            <table
              className="fleet-comparison-table"
              aria-label={
                isArabic
                  ? "مصفوفة القطاعات والمركبات المقترحة"
                  : "Sector and recommended vehicle matrix"
              }
            >
              <thead>
                <tr>
                  <th scope="col">{isArabic ? "القطاع" : "Sector"}</th>
                  <th scope="col">
                    {isArabic ? "المركبات المناسبة مبدئياً" : "Typical vehicle fit"}
                  </th>
                </tr>
              </thead>
              <tbody>
                {industryServiceSlugs.map((slug) => (
                  <tr key={slug}>
                    <th scope="row">{industryServices[slug].name[locale]}</th>
                    <td>{vehicleMatches[slug][locale]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            {isArabic
              ? "يتم تحديد المركبة والتوفر النهائي وفق عدد الركاب والمسار وجدول التشغيل."
              : "Final vehicle selection and availability depend on passenger count, route and operating schedule."}
          </p>
        </div>
      </div>
    </section>
  );
}
