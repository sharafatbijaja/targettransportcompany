import { businessNap } from "@/lib/site";
import type { Locale } from "@/lib/content";

export function BusinessDetails({
  locale,
  className = "",
}: {
  locale: Locale;
  className?: string;
}) {
  return (
    <address
      className={`business-details ${className}`.trim()}
      dir="ltr"
      aria-label={locale === "ar" ? "بيانات الشركة" : "Company NAP details"}
    >
      <strong>{businessNap.name}</strong>
      <p>
        <span>{locale === "ar" ? "العنوان:" : "Address:"}</span>{" "}
        {businessNap.address}
      </p>
      <p>
        <span>{locale === "ar" ? "الهاتف:" : "Phone:"}</span>{" "}
        <a href={`tel:${businessNap.phone}`}>{businessNap.phone}</a>
      </p>
      <p>
        <span>{locale === "ar" ? "البريد:" : "Email:"}</span>{" "}
        <a href={`mailto:${businessNap.email}`}>{businessNap.email}</a>
      </p>
    </address>
  );
}
