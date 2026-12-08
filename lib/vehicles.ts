import type { Locale } from "@/lib/content";
import type { FleetDetailKey } from "@/lib/seo";

type FleetVehicle = {
  name: string;
  eyebrow: string;
  heading: string;
  intro: string;
  description: string;
  image: string;
  imageAlt: string;
  coverageImageAlt: string;
  coverageDescription: string;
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
      description: "The 22-seat Coaster suits staff shuttles and group travel. The listed rate is 15,000 SAR per month or 700 SAR per day, with a professional company driver and fuel included. VAT is excluded and self-drive is unavailable.",
      image: "/images/toyota-coaster-2026.webp",
      imageAlt: "22-seat Toyota Coaster available for corporate bus rental in Riyadh with driver",
      coverageImageAlt: "Saudi Arabia transport coverage for 22-seat Toyota Coaster rental",
      coverageDescription: "Request a route-specific Coaster quote for business transport in Riyadh and other Saudi cities. The company confirms the operating route, schedule and final terms before travel.",
      monthlyPrice: 15000,
      dailyPrice: 700,
    },
    "toyota-coaster-30-seater": {
      name: "Toyota Coaster 30-Seater",
      eyebrow: "30-Seater Coaster Rental Riyadh",
      heading: "30-Seater Toyota Coaster Rental",
      intro: "Request a 30-seat Toyota Coaster for company groups and staff transport, with a custom contract based on your route and schedule.",
      description: "A 30-seat Toyota Coaster can be arranged for corporate groups and staff transport. Pricing is quoted by custom contract according to route, duration and operating requirements; no fixed rate is published. Driver and fuel are included, VAT is excluded, and self-drive is unavailable.",
      image: "/images/toyota-coaster-2026.webp",
      imageAlt: "Toyota Coaster arranged for 30-seat corporate transport rental in Riyadh",
      coverageImageAlt: "Saudi Arabia route coverage for 30-seat Toyota Coaster rental",
      coverageDescription: "Share your company route, passenger count, schedule and contract duration to receive a tailored proposal. Capacity and vehicle configuration are confirmed with the company before booking.",
    },
    "higer-51-seater-bus": {
      name: "Higer 51-Seater Bus",
      eyebrow: "Higer 51-Seater Bus Rental",
      heading: "51-Seater Higer Bus Rental",
      intro: "Plan high-capacity employee shuttles, project transport and group routes with a 51-seat Higer bus.",
      description: "The Higer bus is suited to staff transport, project teams and group routes. The listed monthly rate is 17,000 SAR, including a professional company driver and fuel. VAT is excluded and self-drive is unavailable.",
      image: "/images/higer-bus-51seats.webp",
      imageAlt: "51-seat Higer bus for monthly staff transport rental in Riyadh with company driver",
      coverageImageAlt: "Saudi Arabia transport coverage for 51-seat Higer bus rental",
      coverageDescription: "Request a corporate Higer bus proposal for your operating route and required duration. Confirm route coverage, vehicle availability and booking terms with the company before travel.",
      monthlyPrice: 17000,
    },
  },
  ar: {
    "toyota-coaster-22-seater": {
      name: "تويوتا كوستر 22 راكباً",
      eyebrow: "ايجار باص كوستر الرياض",
      heading: "تأجير تويوتا كوستر 22 راكباً",
      intro: "رتب استئجار باص كوستر لنقل الموظفين ومجموعات الشركات والمسارات المجدولة في الرياض وجميع مناطق السعودية.",
      description: "تناسب كوستر 22 راكباً تنقلات الموظفين والمجموعات. السعر المعلن 15,000 ريال شهرياً أو 700 ريال يومياً، مع سائق محترف ووقود مشمولين. لا يشمل السعر الضريبة ولا تتوفر القيادة الذاتية.",
      image: "/images/toyota-coaster-2026.webp",
      imageAlt: "باص تويوتا كوستر 22 راكباً لتأجير الشركات في الرياض مع سائق",
      coverageImageAlt: "نطاق خدمات تأجير باص كوستر 22 راكباً في مدن السعودية",
      coverageDescription: "اطلب عرض سعر لمسار كوستر لنقل الشركات في الرياض ومدن سعودية أخرى. تؤكد الشركة خط التشغيل والجدول والشروط النهائية قبل السفر.",
      monthlyPrice: 15000,
      dailyPrice: 700,
    },
    "toyota-coaster-30-seater": {
      name: "تويوتا كوستر 30 راكباً",
      eyebrow: "باص كوستر 30 راكب للإيجار",
      heading: "تأجير تويوتا كوستر 30 راكباً",
      intro: "اطلب باص تويوتا كوستر 30 راكباً للمجموعات ونقل الموظفين بعقد مخصص وفق المسار والجدول.",
      description: "يمكن ترتيب كوستر 30 راكباً لنقل مجموعات الشركات والموظفين. يحدد السعر بعقد مخصص حسب المسار والمدة ومتطلبات التشغيل، ولا يوجد سعر ثابت منشور. يشمل العقد السائق والوقود، ولا يشمل الضريبة، والقيادة الذاتية غير متاحة.",
      image: "/images/toyota-coaster-2026.webp",
      imageAlt: "باص تويوتا كوستر لترتيب نقل الشركات بسعة 30 راكباً في الرياض",
      coverageImageAlt: "نطاق المسارات السعودية لتأجير باص كوستر 30 راكباً",
      coverageDescription: "شارك مسار الشركة وعدد الركاب والجدول ومدة العقد للحصول على عرض مخصص. تؤكد الشركة السعة وتجهيز المركبة قبل الحجز.",
    },
    "higer-51-seater-bus": {
      name: "حافلة هايجر 51 راكباً",
      eyebrow: "تأجير باصات 50 راكب",
      heading: "تأجير حافلة هايجر 51 راكباً",
      intro: "نظم نقل الموظفين وفرق المشاريع والمجموعات بحافلة هايجر واسعة بسعة 51 راكباً.",
      description: "تناسب حافلة هايجر نقل الموظفين وفرق المشاريع والمجموعات. السعر الشهري المعلن 17,000 ريال، ويشمل سائقاً محترفاً ووقوداً. لا يشمل السعر الضريبة ولا تتوفر القيادة الذاتية.",
      image: "/images/higer-bus-51seats.webp",
      imageAlt: "حافلة هايجر 51 راكباً لتأجير نقل الموظفين شهرياً في الرياض مع سائق",
      coverageImageAlt: "نطاق خدمات تأجير حافلة هايجر 51 راكباً في مدن السعودية",
      coverageDescription: "اطلب عرضاً لحافلة هايجر لنقل الشركات وفق مسارات التشغيل والمدة المطلوبة. تحقق من نطاق الخدمة والتوفر وشروط الحجز مع الشركة قبل السفر.",
      monthlyPrice: 17000,
    },
  },
};

export function getFleetVehicle(locale: Locale, key: FleetDetailKey) {
  return vehicleCopy[locale][key];
}
