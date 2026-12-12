import type { Locale } from "@/lib/content";
import type { FleetDetailKey } from "@/lib/seo";

type FleetVehicle = {
  name: string;
  eyebrow: string;
  heading: string;
  intro: string;
  description: string;
  features: string[];
  image: string;
  imageAlt: string;
  monthlyPrice?: number;
  dailyPrice?: number;
};

const vehicleCopy: Record<Locale, Record<FleetDetailKey, FleetVehicle>> = {
  en: {
    "toyota-coaster-22-seater": {
      name: "Toyota Coaster 22-Seater",
      eyebrow: "Toyota Coaster Rental Riyadh",
      heading: "22-Seater Toyota Coaster Rental",
      intro: "Arrange a Toyota Coaster for staff transport, company groups and scheduled routes in Riyadh or across Saudi Arabia.",
      description: "The 22-seat Coaster suits staff shuttles and group travel. It includes a company driver, fuel, dual air conditioning and a heater. Rates are SAR 15,000 per month or SAR 700 per day; VAT is excluded and self-drive is unavailable.",
      features: ["22 seats", "Dual air conditioning", "Heater", "Company driver included", "Fuel included", "SAR 15,000/month or SAR 700/day; VAT excluded"],
      image: "/images/Toyota Coaster 22 Seats.webp",
      imageAlt: "22-seat Toyota Coaster bus rental in Riyadh for staff transport with driver and fuel",
      monthlyPrice: 15000,
      dailyPrice: 700,
    },
    "toyota-coaster-30-seater": {
      name: "Toyota Coaster 30-Seater",
      eyebrow: "30-Seater Coaster Rental Riyadh",
      heading: "30-Seater Toyota Coaster Rental",
      intro: "Request a 30-seat Toyota Coaster for company groups and staff transport, with a custom contract based on your route and schedule.",
      description: "A 30-seat Toyota Coaster can be arranged for corporate groups and staff transport. Company driver and fuel are included. Pricing is quoted by custom contract according to route, duration and operating requirements; VAT is excluded and self-drive is unavailable.",
      features: ["30 seats", "Company driver included", "Fuel included", "Custom contract pricing; VAT excluded"],
      image: "/images/Toyota Coaster 30 Seats.webp",
      imageAlt: "30-seat Toyota Coaster for company staff transport in Saudi Arabia with driver and fuel",
    },
    "higer-51-seater-bus": {
      name: "Higer 51-Seater Bus",
      eyebrow: "Higer 51-Seater Bus Rental",
      heading: "51-Seater Higer Bus Rental",
      intro: "Plan high-capacity employee shuttles, project transport and group routes with a 51-seat Higer bus.",
      description: "The Higer bus is suited to staff transport, project teams and group routes. It includes heavy-duty air conditioning, a heater, a professional company driver and fuel. The listed monthly rate is SAR 17,000; VAT is excluded and self-drive is unavailable.",
      features: ["51 seats", "Heavy-duty air conditioning", "Heater", "Company driver included", "Fuel included", "SAR 17,000/month; VAT excluded"],
      image: "/images/Higer Bus - 51 Seats.webp",
      imageAlt: "51-seat Higer bus rental in Saudi Arabia for monthly staff transport with driver",
      monthlyPrice: 17000,
    },
  },
  ar: {
    "toyota-coaster-22-seater": {
      name: "تويوتا كوستر 22 راكباً",
      eyebrow: "ايجار باص كوستر الرياض",
      heading: "تأجير تويوتا كوستر 22 راكباً",
      intro: "رتب استئجار باص كوستر لنقل الموظفين ومجموعات الشركات والمسارات المجدولة في الرياض وجميع مناطق السعودية.",
      description: "تناسب كوستر 22 راكباً تنقلات الموظفين والمجموعات. تشمل سائقاً من الشركة ووقوداً وتكييفاً مزدوجاً ومدفأة. السعر 15,000 ريال شهرياً أو 700 ريال يومياً؛ لا يشمل الضريبة ولا تتوفر القيادة الذاتية.",
      features: ["22 راكباً", "تكييف مزدوج", "مدفأة", "سائق الشركة مشمول", "الوقود مشمول", "15,000 ريال شهرياً أو 700 ريال يومياً؛ الضريبة غير مشمولة"],
      image: "/images/Toyota Coaster 22 Seats.webp",
      imageAlt: "تأجير حافلة تويوتا كوستر 22 راكباً لنقل الموظفين في الرياض مع سائق ووقود",
      monthlyPrice: 15000,
      dailyPrice: 700,
    },
    "toyota-coaster-30-seater": {
      name: "تويوتا كوستر 30 راكباً",
      eyebrow: "باص كوستر 30 راكب للإيجار",
      heading: "تأجير تويوتا كوستر 30 راكباً",
      intro: "اطلب باص تويوتا كوستر 30 راكباً للمجموعات ونقل الموظفين بعقد مخصص وفق المسار والجدول.",
      description: "يمكن ترتيب كوستر 30 راكباً لنقل مجموعات الشركات والموظفين. يشمل التشغيل سائق الشركة والوقود. يحدد السعر بعقد مخصص حسب المسار والمدة ومتطلبات التشغيل؛ لا يشمل الضريبة والقيادة الذاتية غير متاحة.",
      features: ["30 راكباً", "سائق الشركة مشمول", "الوقود مشمول", "السعر وفق عقد مخصص؛ الضريبة غير مشمولة"],
      image: "/images/Toyota Coaster 30 Seats.webp",
      imageAlt: "تويوتا كوستر 30 راكباً لنقل موظفي الشركات في السعودية مع سائق ووقود",
    },
    "higer-51-seater-bus": {
      name: "حافلة هايجر 51 راكباً",
      eyebrow: "تأجير باصات 50 راكب",
      heading: "تأجير حافلة هايجر 51 راكباً",
      intro: "نظم نقل الموظفين وفرق المشاريع والمجموعات بحافلة هايجر واسعة بسعة 51 راكباً.",
      description: "تناسب حافلة هايجر نقل الموظفين وفرق المشاريع والمجموعات. تشمل تكييفاً قوياً ومدفأة وسائقاً محترفاً ووقوداً. السعر الشهري 17,000 ريال؛ لا يشمل الضريبة ولا تتوفر القيادة الذاتية.",
      features: ["51 راكباً", "تكييف قوي", "مدفأة", "سائق محترف من الشركة", "الوقود مشمول", "17,000 ريال شهرياً؛ الضريبة غير مشمولة"],
      image: "/images/Higer Bus - 51 Seats.webp",
      imageAlt: "تأجير حافلة هايجر 51 راكباً في السعودية لنقل الموظفين شهرياً مع سائق",
      monthlyPrice: 17000,
    },
  },
};

export function getFleetVehicle(locale: Locale, key: FleetDetailKey) {
  return vehicleCopy[locale][key];
}
