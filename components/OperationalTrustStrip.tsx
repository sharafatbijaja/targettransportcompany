import {
  BusFront,
  Building2,
  Fuel,
  LocateFixed,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import type { Locale } from "@/lib/content";

const trustItems: Record<
  Locale,
  { title: string; description: string; icon: LucideIcon }[]
> = {
  en: [
    {
      title: "500+ modern vehicles",
      description:
        "Fleet includes 2019–2026 model years; the assigned vehicle is confirmed with each booking.",
      icon: BusFront,
    },
    {
      title: "Two dispatch hubs",
      description:
        "Riyadh and Dammam hubs coordinate service across 20 Saudi city areas.",
      icon: Building2,
    },
    {
      title: "TGA, driver & passenger safeguards",
      description:
        "Operations follow applicable TGA requirements, with licensed drivers and comprehensive passenger insurance.",
      icon: ShieldCheck,
    },
    {
      title: "GPS and backup arrangements",
      description:
        "24/7 GPS fleet tracking; backup vehicle replacement response and SLA terms are confirmed in the contract.",
      icon: LocateFixed,
    },
    {
      title: "Clear B2B contract pricing",
      description:
        "A company driver and fuel are included. VAT is excluded, and invoicing terms are confirmed in the written quote.",
      icon: Fuel,
    },
  ],
  ar: [
    {
      title: "أكثر من 500 مركبة حديثة",
      description:
        "يشمل الأسطول موديلات 2019–2026، ويتم تأكيد المركبة المخصصة مع كل حجز.",
      icon: BusFront,
    },
    {
      title: "مركزا إرسال",
      description:
        "ينسق مركزا الرياض والدمام الخدمة في 20 مدينة سعودية.",
      icon: Building2,
    },
    {
      title: "متطلبات هيئة النقل وسلامة الركاب",
      description:
        "تُرتب العمليات وفق متطلبات هيئة النقل المطبقة، مع سائقين مرخصين وتأمين شامل للركاب.",
      icon: ShieldCheck,
    },
    {
      title: "تتبع GPS والترتيبات الاحتياطية",
      description:
        "تتبع الأسطول عبر GPS على مدار الساعة؛ وتؤكد استجابة استبدال الحافلة الاحتياطية وشروط مستوى الخدمة في العقد.",
      icon: LocateFixed,
    },
    {
      title: "أسعار واضحة لعقود الشركات",
      description:
        "يشمل العقد سائقاً من الشركة والوقود. لا تشمل الأسعار الضريبة، وتؤكد شروط الفوترة في العرض المكتوب.",
      icon: Fuel,
    },
  ],
};

export function OperationalTrustStrip({ locale }: { locale: Locale }) {
  const isArabic = locale === "ar";

  return (
    <section className="content-section operational-trust-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">
              {isArabic ? "الثقة والامتثال" : "Operations & compliance"}
            </span>
            <h2>
              {isArabic
                ? "ضمانات تشغيلية واضحة لعقود النقل"
                : "Operational guarantees for transport contracts"}
            </h2>
          </div>
        </div>
        <div className="card-grid card-grid-three">
          {trustItems[locale].map(({ title, description, icon: Icon }) => (
            <article className="info-card" key={title}>
              <span className="card-icon" aria-hidden="true">
                <Icon size={21} />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
