import type { Metadata } from "next";
import type { Locale, PageKey } from "@/lib/content";
import {
  getIndustryService,
  type IndustryServiceSlug,
} from "@/lib/industry-services";
import { serviceCities, type ServiceCity } from "@/lib/service-areas";
import { businessNap, siteImageUrl, siteUrl } from "@/lib/site";

export function createBusinessEntityGraph(locale: Locale): Record<string, unknown> {
  const organizationId = `${siteUrl}/#organization`;
  const locationId = `${siteUrl}/#location`;
  const serviceId = `${siteUrl}/#transport-service`;
  const fleetServiceIds = {
    coaster22: `${siteUrl}/#toyota-coaster-22-seater-rental`,
    coaster30: `${siteUrl}/#toyota-coaster-30-seater-rental`,
    higer51: `${siteUrl}/#higer-51-seater-bus-rental`,
  };
  const areaServed = [
    { "@type": "Country", name: "Saudi Arabia" },
    ...serviceCities.map((city) => ({
      "@type": "City",
      name: city.name.en,
      containedInPlace: { "@type": "Country", name: "Saudi Arabia" },
    })),
  ];
  const contactPoint = businessNap.contacts.map((contact) => ({
    "@type": "ContactPoint",
    telephone: `+966${contact.number.slice(1)}`,
    contactType: contact.contactType,
    availableLanguage: ["English", "Arabic"],
  }));
  const knowsAbout = [
    "Employee shuttle services",
    "Toyota Coaster rental",
    "MODON industrial transport",
    "Giga-project logistics",
    "Umrah group charter",
    "Hajj group transport",
    "Corporate bus rental",
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: businessNap.name,
        alternateName: [
          "Target Transport Company Riyadh KSA",
          "شركة تارغت ترانسبورت - المملكة العربية السعودية",
        ],
        url: siteUrl,
        logo: siteImageUrl,
        knowsAbout,
        areaServed,
        contactPoint,
      },
      {
        "@type": "LocalBusiness",
        "@id": locationId,
        name: businessNap.name,
        url: siteUrl,
        image: siteImageUrl,
        telephone: businessNap.phone,
        email: businessNap.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: businessNap.streetAddress,
          addressLocality: businessNap.locality,
          addressRegion: businessNap.region,
          addressCountry: businessNap.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 24.6134368,
          longitude: 46.7071281,
        },
        areaServed,
        parentOrganization: { "@id": organizationId },
        contactPoint,
      },
      {
        "@type": "TransportService",
        "@id": serviceId,
        name: "Bus and fleet transport across Saudi Arabia",
        url: siteUrl,
        provider: { "@id": locationId },
        areaServed,
        knowsAbout,
        serviceType: [
          "Corporate staff transport",
          "Bus and Toyota Coaster rental with driver",
          "Industrial and MODON transport",
          "Hajj and Umrah group transport",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Bus and Toyota Coaster rental",
          itemListElement: [
            {
              "@type": "Offer",
              name: "Toyota Coaster 22-seater — monthly",
              price: 15000,
              priceCurrency: "SAR",
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                price: 15000,
                priceCurrency: "SAR",
                unitText: "MONTH",
              },
              description: "Driver and fuel included; VAT excluded.",
              itemOffered: { "@type": "Service", "@id": fleetServiceIds.coaster22 },
            },
            {
              "@type": "Offer",
              name: "Toyota Coaster 22-seater — daily",
              price: 700,
              priceCurrency: "SAR",
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                price: 700,
                priceCurrency: "SAR",
                unitText: "DAY",
              },
              description: "Driver and fuel included; VAT excluded.",
              itemOffered: { "@type": "Service", "@id": fleetServiceIds.coaster22 },
            },
            {
              "@type": "Offer",
              name: "Higer 51-seater — monthly",
              price: 17000,
              priceCurrency: "SAR",
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                price: 17000,
                priceCurrency: "SAR",
                unitText: "MONTH",
              },
              description: "Driver and fuel included; VAT excluded.",
              itemOffered: { "@type": "Service", "@id": fleetServiceIds.higer51 },
            },
            {
              "@type": "Offer",
              name: "Toyota Coaster 30-seater",
              description:
                "Driver and fuel included; VAT excluded. Price set by custom contract.",
              itemOffered: { "@type": "Service", "@id": fleetServiceIds.coaster30 },
            },
          ],
        },
      },
      {
        "@type": "Service",
        "@id": fleetServiceIds.coaster22,
        name: locale === "ar" ? "تويوتا كوستر 22 راكباً" : "Toyota Coaster 22-Seater",
        description: locale === "ar"
          ? "تأجير كوستر 22 راكباً لنقل الموظفين والمجموعات."
          : "22-seat Toyota Coaster rental for staff transport and groups.",
        serviceType: locale === "ar" ? "تأجير حافلات" : "Bus rental",
        provider: { "@id": locationId },
        areaServed: "Saudi Arabia",
      },
      {
        "@type": "Service",
        "@id": fleetServiceIds.coaster30,
        name: locale === "ar" ? "تويوتا كوستر 30 راكباً" : "Toyota Coaster 30-Seater",
        description: locale === "ar"
          ? "تأجير كوستر 30 راكباً بعقد مخصص لنقل الموظفين والمجموعات."
          : "Custom-contract 30-seat Toyota Coaster rental for staff transport and groups.",
        serviceType: locale === "ar" ? "تأجير حافلات" : "Bus rental",
        provider: { "@id": locationId },
        areaServed: "Saudi Arabia",
      },
      {
        "@type": "Service",
        "@id": fleetServiceIds.higer51,
        name: locale === "ar" ? "حافلة هايجر 51 راكباً" : "Higer 51-Seater Bus",
        description: locale === "ar"
          ? "تأجير حافلة هايجر 51 راكباً لنقل الموظفين والمجموعات."
          : "51-seat Higer bus rental for staff transport and groups.",
        serviceType: locale === "ar" ? "تأجير حافلات" : "Bus rental",
        provider: { "@id": locationId },
        areaServed: "Saudi Arabia",
      },
    ],
  };
}

export const fleetDetailKeys = [
  "toyota-coaster-22-seater",
  "toyota-coaster-30-seater",
  "higer-51-seater-bus",
] as const;

export type FleetDetailKey = (typeof fleetDetailKeys)[number];
export type SeoPageKey = "home" | PageKey | FleetDetailKey;

type SeoCopy = { title: string; description: string; keywords: string[] };

export function isFleetDetailKey(value: string): value is FleetDetailKey {
  return fleetDetailKeys.some((key) => key === value);
}

const englishTitles: Record<SeoPageKey, string> = {
  home: "Bus Rental Riyadh & KSA | Target Transport Company",
  about: "Corporate Bus Rental Riyadh | Target Transport Company",
  services: "Bus Services Riyadh & KSA | Target Transport Company",
  fleet: "Bus Fleet Rental Riyadh & KSA | Target Transport Company",
  "toyota-coaster-22-seater": "Toyota Coaster Rental Riyadh | Target Transport Company",
  "toyota-coaster-30-seater": "30-Seater Coaster Rental Riyadh | Target Transport Company",
  "higer-51-seater-bus": "Higer 51-Seater Bus Rental | Target Transport Company",
  booking: "Bus Booking & Quote Riyadh | Target Transport Company",
  "special-offers": "Monthly Bus Contracts Riyadh | Target Transport Company",
  partners: "Corporate Fleet Partners KSA | Target Transport Company",
  faqs: "Bus Rental FAQs & Answers | Target Transport Company",
  contact: "Bus Rental Contact Riyadh | Target Transport Company",
  terms: "Bus Rental Terms & Policies | Target Transport Company",
};

const arabicTitles: Record<SeoPageKey, string> = {
  home: "تأجير باصات الرياض للشركات في المملكة | تارجت ترانسبورت",
  about: "شركة باصات الرياض الموثوقة للنقل المؤسسي | تارجت ترانسبورت",
  services: "خدمات تأجير باصات الرياض للشركات والنقل | تارجت ترانسبورت",
  fleet: "أسطول باصات الرياض وحافلات النقل بالسعودية | تارجت ترانسبورت",
  "toyota-coaster-22-seater": "ايجار باص كوستر الرياض 22 راكب مع سائق | تارجت ترانسبورت",
  "toyota-coaster-30-seater": "باص كوستر 30 راكب للإيجار الشهري بالرياض | تارجت ترانسبورت",
  "higer-51-seater-bus": "تأجير باصات 50 راكب مع سائق بالرياض | تارجت ترانسبورت",
  booking: "حجز باصات الرياض وطلب عرض سعر للشركات | تارجت ترانسبورت",
  "special-offers": "باص للايجار الشهري وعقود الشركات في الرياض | تارجت ترانسبورت",
  partners: "شركة نقل موظفين الرياض وشركاء الشركات | تارجت ترانسبورت",
  faqs: "أسئلة تأجير باصات الرياض وإجاباتها | تارجت ترانسبورت",
  contact: "تواصل مع شركة باصات الرياض والسعودية | تارجت ترانسبورت",
  terms: "شروط تأجير باصات الرياض والعقود للشركات | تارجت ترانسبورت",
};

const englishSubjects: Record<SeoPageKey, string> = {
  home: "Bus rental in Riyadh for business",
  about: "Riyadh staff transport services",
  services: "Corporate bus services in Riyadh",
  fleet: "Riyadh fleet rental for businesses",
  "toyota-coaster-22-seater": "22-seat Coaster rental in Riyadh",
  "toyota-coaster-30-seater": "30-seat Coaster custom contracts",
  "higer-51-seater-bus": "Higer 51-seat bus rental in Riyadh",
  booking: "Bus booking and quotes in Riyadh",
  "special-offers": "Monthly bus contracts for companies",
  partners: "Corporate fleet partnerships in KSA",
  faqs: "Bus rental questions and answers",
  contact: "Riyadh bus rental contact team",
  terms: "Bus rental terms for businesses",
};

const arabicSubjects: Record<SeoPageKey, string> = {
  home: "تأجير باصات الرياض لنقل فرق الشركات",
  about: "شركة نقل موظفين بالرياض وخدمات الأساطيل",
  services: "خدمات الحافلات ونقل الموظفين للشركات",
  fleet: "تأجير أسطول حافلات الرياض للشركات",
  "toyota-coaster-22-seater": "ايجار باص كوستر 22 راكب في الرياض",
  "toyota-coaster-30-seater": "باص كوستر 30 راكب بعقود مخصصة",
  "higer-51-seater-bus": "تأجير باصات 50 راكب لمشاريع الرياض",
  booking: "حجز باصات الرياض وطلب عرض سعر للشركات",
  "special-offers": "باص للايجار الشهري وعقود الشركات",
  partners: "شراكات أساطيل نقل الموظفين في السعودية",
  faqs: "إجابات تأجير الباصات ونقل الشركات",
  contact: "تواصل مع فريق تأجير الحافلات بالرياض",
  terms: "شروط حجز الحافلات لعملاء الشركات",
};

function description(locale: Locale, key: SeoPageKey) {
  return locale === "en"
    ? `${englishSubjects[key]}: 500+ fleet, 2019–2026 models, driver & fuel included in Riyadh & KSA. Request a B2B quote from Target Transport today.`
    : `${arabicSubjects[key]}: أسطول يتجاوز 500 مركبة، موديلات 2019–2026، مع سائق ووقود في الرياض وأنحاء المملكة. اطلب عرض سعر مخصص من فريقنا اليوم.`;
}

const englishKeywords: Record<SeoPageKey, string[]> = {
  home: ["bus rental riyadh", "bus rental saudi arabia", "bus rental with driver riyadh", "staff transport company riyadh"],
  about: ["staff transport company riyadh", "corporate bus lease ksa", "bus rental saudi arabia"],
  services: ["bus rental with driver riyadh", "corporate bus lease ksa", "charter bus riyadh", "vip gmc transfer riyadh"],
  fleet: ["bus rental riyadh", "higer 51 seater bus rental", "22 seater coaster rental", "30 seater coaster rental"],
  "toyota-coaster-22-seater": ["toyota coaster rental riyadh", "22 seater coaster rental", "bus rental with driver riyadh"],
  "toyota-coaster-30-seater": ["30 seater coaster rental", "toyota coaster rental riyadh", "corporate bus lease ksa"],
  "higer-51-seater-bus": ["higer 51 seater bus rental", "bus rental saudi arabia", "monthly bus rental riyadh"],
  booking: ["bus rental riyadh", "bus rental with driver riyadh", "charter bus riyadh"],
  "special-offers": ["monthly bus rental riyadh", "corporate bus lease ksa", "bus rental saudi arabia"],
  partners: ["corporate bus lease ksa", "staff transport company riyadh", "monthly bus rental riyadh"],
  faqs: ["bus rental riyadh", "toyota coaster rental riyadh", "higer 51 seater bus rental"],
  contact: ["bus rental riyadh", "toyota coaster rental riyadh", "vip gmc transfer riyadh"],
  terms: ["bus rental saudi arabia", "monthly bus rental riyadh", "corporate bus lease ksa"],
};

const arabicKeywords: Record<SeoPageKey, string[]> = {
  home: ["تأجير باصات الرياض", "ايجار باص مع سائق", "شركة باصات الرياض", "نقل جماعي خاص للشركات"],
  about: ["شركة نقل موظفين الرياض", "شركة باصات الرياض", "حافلات الرياض"],
  services: ["تأجير باصات الرياض", "نقل جماعي خاص للشركات", "تأجير باصات vip أسعار"],
  fleet: ["باصات للايجار", "باص كوستر 22 راكب", "باص كوستر 30 راكب", "تأجير باصات 50 راكب"],
  "toyota-coaster-22-seater": ["ايجار باص كوستر الرياض", "باص كوستر 22 راكب", "ايجار باص مع سائق"],
  "toyota-coaster-30-seater": ["باص كوستر 30 راكب", "باص للايجار الشهري", "ايجار باص مع سائق"],
  "higer-51-seater-bus": ["تأجير باصات 50 راكب", "باص للايجار الشهري", "شركة باصات الرياض"],
  booking: ["تأجير باصات الرياض", "ايجار باص مع سائق", "باصات للايجار"],
  "special-offers": ["باص للايجار الشهري", "نقل جماعي خاص للشركات", "تأجير باصات الرياض"],
  partners: ["شركة نقل موظفين الرياض", "نقل جماعي خاص للشركات", "شركة باصات الرياض"],
  faqs: ["تأجير باصات الرياض", "ايجار باص كوستر الرياض", "باص كوستر 22 راكب"],
  contact: ["شركة باصات الرياض", "تأجير باصات الرياض", "تأجير باصات vip أسعار"],
  terms: ["باصات للايجار", "باص للايجار الشهري", "ايجار باص مع سائق"],
};

export function getSeoCopy(locale: Locale, key: SeoPageKey): SeoCopy {
  return {
    title: locale === "en" ? englishTitles[key] : arabicTitles[key],
    description: description(locale, key),
    keywords: locale === "en" ? englishKeywords[key] : arabicKeywords[key],
  };
}

function localizedPath(locale: Locale, key: SeoPageKey) {
  if (key === "home") return `/${locale}`;
  if (isFleetDetailKey(key)) {
    return `/${locale}/fleet/${key}`;
  }
  return `/${locale}/${key}`;
}

export function createPageMetadata(locale: Locale, key: SeoPageKey): Metadata {
  const copy = getSeoCopy(locale, key);
  const path = localizedPath(locale, key);
  const canonical = new URL(path, siteUrl).toString();
  const languages = {
    en: new URL(localizedPath("en", key), siteUrl).toString(),
    ar: new URL(localizedPath("ar", key), siteUrl).toString(),
    "x-default": new URL(localizedPath("en", key), siteUrl).toString(),
  };

  return {
    title: copy.title,
    description: copy.description,
    keywords: copy.keywords,
    alternates: { canonical, languages },
    openGraph: {
      title: copy.title,
      description: copy.description,
      url: canonical,
      siteName: locale === "ar" ? "تارجت ترانسبورت" : "Target Transport Company",
      locale: locale === "ar" ? "ar_SA" : "en_US",
      type: "website",
      images: [siteImageUrl],
    },
    twitter: { card: "summary", title: copy.title, description: copy.description },
  };
}

export function createIndustryServiceMetadata(
  locale: Locale,
  slug: IndustryServiceSlug,
): Metadata {
  const service = getIndustryService(slug);
  const path = `/${locale}/services/${slug}`;
  const canonical = new URL(path, siteUrl).toString();
  return {
    title: service.title[locale],
    description: service.description[locale],
    keywords: service.keywords[locale],
    alternates: {
      canonical,
      languages: {
        en: new URL(`/en/services/${slug}`, siteUrl).toString(),
        ar: new URL(`/ar/services/${slug}`, siteUrl).toString(),
        "x-default": new URL(`/en/services/${slug}`, siteUrl).toString(),
      },
    },
    openGraph: {
      title: service.title[locale],
      description: service.description[locale],
      url: canonical,
      siteName: locale === "ar" ? "تارجت ترانسبورت" : "Target Transport Company",
      locale: locale === "ar" ? "ar_SA" : "en_US",
      type: "website",
      images: [siteImageUrl],
    },
    twitter: {
      card: "summary",
      title: service.title[locale],
      description: service.description[locale],
    },
  };
}

export function createServiceAreasHubMetadata(locale: Locale): Metadata {
  const path = `/${locale}/service-areas`;
  const title = locale === "en"
    ? "Saudi Arabia Bus Rental Service Areas | Target Transport"
    : "مناطق تأجير الحافلات في السعودية | تارجت ترانسبورت";
  const description = locale === "en"
    ? "Explore Target Transport bus rental coverage across five Saudi regions, with 500+ Coaster and Higer buses dispatched through Riyadh and Dammam hubs."
    : "تعرّف على تغطية تارجت ترانسبورت لتأجير الحافلات في مناطق المملكة الخمس، مع أكثر من 500 حافلة كوستر وهايجر من مركزي الرياض والدمام.";
  const canonical = new URL(path, siteUrl).toString();

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: new URL("/en/service-areas", siteUrl).toString(),
        ar: new URL("/ar/service-areas", siteUrl).toString(),
        "x-default": new URL("/en/service-areas", siteUrl).toString(),
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: locale === "ar" ? "تارجت ترانسبورت" : "Target Transport Company",
      locale: locale === "ar" ? "ar_SA" : "en_US",
      type: "website",
      images: [siteImageUrl],
    },
  };
}

export function createServiceCityMetadata(
  locale: Locale,
  city: ServiceCity,
): Metadata {
  const cityName = city.seoName[locale];
  const seoAreas: Record<string, Record<Locale, string>> = {
    riyadh: { en: "KAFD, Olaya and MODON staff routes", ar: "مركز الملك عبدالله المالي ومدن الرياض" },
    dammam: { en: "MODON industrial and port routes", ar: "مدن الدمام وميناء الملك عبدالعزيز" },
    jeddah: { en: "Obhur and Jeddah Industrial Cities", ar: "أبحر والمدن الصناعية بجدة" },
    makkah: { en: "Aziziyah and Haram hotel zones", ar: "العزيزية ومناطق فنادق الحرم" },
    madinah: { en: "Haram and Quba staff routes", ar: "الحرم النبوي ومسارات قباء" },
    taif: { en: "Al Hada and Taif University routes", ar: "الهدا وجامعة الطائف ومساراتها" },
    tabuk: { en: "TUU Airport and NEOM access routes", ar: "مطار تبوك وممرات الوصول إلى نيوم" },
    "hafar-al-batin": { en: "KKMC contractor staff route", ar: "ممر مقاولي مدينة الملك خالد العسكرية" },
    abha: { en: "King Khalid University and Soudah", ar: "جامعة الملك خالد ومسارات السودة" },
    jubail: { en: "Royal Commission and energy sites", ar: "الهيئة الملكية ومواقع الطاقة بالجبيل" },
    "al-khobar": { en: "Corniche and Thuqbah offices", ar: "الكورنيش ومكاتب منطقة الثقبة" },
    yanbu: { en: "Royal Commission and refinery routes", ar: "الهيئة الملكية ومصافي ينبع" },
    "neom-sharma": { en: "Sharma-NEOM access routes", ar: "شرما ومسارات الوصول إلى نيوم" },
    "al-kharj": { en: "MODON Al Kharj and dairy plants", ar: "مدن الخرج ومصانع الألبان" },
    "buraydah-qassim": { en: "Qassim industrial routes", ar: "المدينة الصناعية ومسارات جامعة القصيم" },
    "al-ahsa-hofuf": { en: "Hofuf and Mubarraz sites", ar: "الهفوف والمبرز ومواقع الطاقة" },
    dhahran: { en: "Dhahran Techno Valley and KFUPM", ar: "وادي التقنية وجامعة الملك فهد" },
    "rabigh-kaec": { en: "KAEC and Petro Rabigh sites", ar: "ميناء الملك عبدالله وبترو رابغ" },
    "khamis-mushait": { en: "Asir and Abha staff routes", ar: "المدينة الصناعية ومسارات أبها" },
    jazan: { en: "Jazan Economic City and Jizan Port", ar: "المدينة الاقتصادية وميناء جازان" },
  };
  const titleBase = locale === "en"
    ? `Bus & Coaster Rental ${cityName} | Target Transport KSA`
    : `تأجير باصات ${cityName} | تارجت ترانسبورت`;
  const titleEndings = locale === "en"
    ? [" | Bus Hire"]
    : [" لخدمة الشركات", " داخل المملكة", " ونقل موظفين", " للشركات", " للنقل", " للشركات في السعودية", " KSA"];
  const title = titleBase.length >= 50
    ? titleBase
    : `${titleBase}${titleEndings.find((ending) =>
        titleBase.length + ending.length >= 50 &&
        titleBase.length + ending.length <= 60,
      ) ?? " KSA"}`;
  const descriptionBase = locale === "en"
    ? `Bus and Coaster rental in ${city.name.en} for ${seoAreas[city.slug].en}. 22/30-seat Coasters and 51-seat Higer buses include driver, fuel and 24/7 dispatch.`
    : `تأجير باصات ${cityName} للموظفين والرحلات إلى ${seoAreas[city.slug].ar}، خيارات كوستر 22/30 وهايجر 51 راكباً مع سائق ووقود ودعم 24/7.`;
  const arabicDescriptionEndings = [
    " اطلب عرض سعر حسب المسار والمدة.",
    " أرسل تفاصيل الرحلة لطلب السعر.",
    " اطلب عرض سعر حسب المسار.",
    " تواصل معنا لتأكيد التوفر.",
    " اطلب عرضاً مخصصاً.",
    " تواصل لطلب السعر.",
    " اطلب عرضاً.",
    " احجز الآن.",
    " تواصل معنا.",
    " للحجز.",
  ];
  const description = locale === "en"
    ? descriptionBase
    : descriptionBase.length >= 145
      ? descriptionBase
      : descriptionBase + (arabicDescriptionEndings.find((ending) =>
          descriptionBase.length + ending.length >= 145 &&
          descriptionBase.length + ending.length <= 158,
        ) ?? " اطلب عرض سعر.");
  const path = `/${locale}/service-areas/${city.slug}`;
  const canonical = new URL(path, siteUrl).toString();

  return {
    title,
    description,
    keywords: city.keywords[locale],
    alternates: {
      canonical,
      languages: {
        en: new URL(`/en/service-areas/${city.slug}`, siteUrl).toString(),
        ar: new URL(`/ar/service-areas/${city.slug}`, siteUrl).toString(),
        "x-default": new URL(`/en/service-areas/${city.slug}`, siteUrl).toString(),
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: locale === "ar" ? "تارجت ترانسبورت" : "Target Transport Company",
      locale: locale === "ar" ? "ar_SA" : "en_US",
      type: "website",
      images: [siteImageUrl],
    },
    twitter: { card: "summary", title, description },
  };
}

const quickAnswers: Partial<Record<SeoPageKey, Record<Locale, string>>> = {
  home: {
    en: "Target Transport Company provides bus rental in Riyadh and across Saudi Arabia for businesses and groups. Its fleet includes more than 500 vehicles, with 2019–2026 models, professional company drivers and fuel included. Request a quote for a route, schedule and passenger capacity before booking.",
    ar: "توفر شركة تارجت ترانسبورت تأجير باصات الرياض وخدمات النقل للشركات والمجموعات في أنحاء السعودية. يضم الأسطول أكثر من 500 مركبة حديثة بموديلات 2019–2026، مع سائقين محترفين ووقود مشمول. أرسل المسار والجدول وعدد الركاب للحصول على عرض سعر قبل تأكيد الحجز.",
  },
  fleet: {
    en: "Target Transport rents 22-seat and 30-seat Toyota Coasters and 51-seat Higer buses for corporate transport in Riyadh and Saudi Arabia. Listed rates include 15,000 SAR monthly or 700 SAR daily for a 22-seat Coaster and 17,000 SAR monthly for a Higer. Driver and fuel are included; VAT is excluded, and self-drive is unavailable.",
    ar: "تؤجر تارجت ترانسبورت حافلات تويوتا كوستر 22 و30 راكباً وحافلات هايجر 51 راكباً لنقل الشركات في الرياض والسعودية. سعر كوستر 22 راكب 15,000 ريال شهرياً أو 700 ريال يومياً، وهايجر 17,000 ريال شهرياً. يشمل السعر السائق والوقود ولا يشمل الضريبة، والقيادة الذاتية غير متاحة.",
  },
  "special-offers": {
    en: "Target Transport offers monthly bus rental and custom fleet contracts for businesses in Riyadh and Saudi Arabia. More than 500 vehicles (2019–2026 models) are available with a company driver and fuel included. No unverified promotion is advertised; request a route-specific quote and confirm any offer, VAT and contract terms before booking.",
    ar: "توفر تارجت ترانسبورت باص للايجار الشهري وعقود أساطيل مخصصة للشركات في الرياض والسعودية. يضم الأسطول أكثر من 500 مركبة بموديلات 2019–2026، مع سائق ووقود. لا ننشر خصومات غير مؤكدة؛ اطلب عرضاً لمسارك وتحقق من العرض والضريبة وشروط العقد قبل الحجز.",
  },
  faqs: {
    en: "Target Transport answers common questions about corporate bus rental in Riyadh, vehicle capacity, rates and booking. Options include 22-seat and 30-seat Toyota Coasters and 51-seat Higer buses. Driver and fuel are included; VAT is excluded, self-drive is not offered, and a request is confirmed only after the company verifies availability, price and terms.",
    ar: "تجيب تارجت ترانسبورت عن أسئلة تأجير باصات الرياض للشركات وسعة المركبات والأسعار والحجز. تشمل الخيارات كوستر 22 و30 راكباً وحافلات هايجر 51 راكباً. يشمل السعر السائق والوقود ولا يشمل الضريبة، ولا تتوفر القيادة الذاتية. لا يتأكد الطلب إلا بعد مراجعة التوفر والسعر والشروط مع الشركة.",
  },
  "toyota-coaster-22-seater": {
    en: "The 22-seat Toyota Coaster is available for corporate transport and group journeys in Riyadh. The listed rate is 700 SAR per day or 15,000 SAR per month, with a professional company driver and fuel included. VAT is excluded and self-drive is unavailable. Share your route and dates to confirm availability and final terms.",
    ar: "يتوفر باص كوستر 22 راكباً من تارجت ترانسبورت لنقل الشركات والمجموعات في الرياض. السعر المعلن 700 ريال يومياً أو 15,000 ريال شهرياً، مع سائق محترف ووقود مشمولين. لا يشمل السعر ضريبة القيمة المضافة ولا تتوفر القيادة الذاتية. أرسل المسار والتواريخ لتأكيد التوفر والشروط النهائية.",
  },
  "toyota-coaster-30-seater": {
    en: "Target Transport arranges 30-seat Toyota Coaster rental for corporate groups and staff transport in Riyadh and Saudi Arabia. Pricing is set by custom contract according to route, duration and operating requirements; no fixed rate is published. A company driver and fuel are included, VAT is excluded, and self-drive is unavailable. Request a tailored quote.",
    ar: "ترتب تارجت ترانسبورت تأجير باص كوستر 30 راكباً للمجموعات ونقل الموظفين في الرياض والسعودية. يحدد السعر بعقد مخصص وفق المسار والمدة ومتطلبات التشغيل، ولا يوجد سعر ثابت منشور. يشمل العقد السائق والوقود ولا يشمل الضريبة، والقيادة الذاتية غير متاحة. أرسل متطلباتك لطلب عرض سعر مخصص.",
  },
  "higer-51-seater-bus": {
    en: "Target Transport provides 51-seat Higer bus rental for company staff, project teams and group routes in Riyadh and Saudi Arabia. The listed monthly rate is 17,000 SAR, including a professional company driver and fuel. VAT is excluded and self-drive is unavailable. Share the route, schedule and contract duration to confirm availability and terms.",
    ar: "توفر تارجت ترانسبورت تأجير حافلات هايجر 51 راكباً لنقل الموظفين وفرق المشاريع والمجموعات في الرياض والسعودية. السعر الشهري المعلن 17,000 ريال، ويشمل سائقاً محترفاً ووقوداً. لا يشمل السعر الضريبة ولا تتوفر القيادة الذاتية. أرسل المسار والجدول ومدة العقد لتأكيد التوفر والشروط.",
  },
};

export function getQuickAnswer(
  locale: Locale,
  key: "home" | "fleet" | "special-offers" | "faqs" | FleetDetailKey,
): string;
export function getQuickAnswer(locale: Locale, key: SeoPageKey): string | undefined;
export function getQuickAnswer(locale: Locale, key: SeoPageKey) {
  return quickAnswers[key]?.[locale];
}

export function createBreadcrumbSchema(
  locale: Locale,
  pageName: string,
  pagePath: string,
) {
  const homeUrl = new URL(`/${locale}`, siteUrl).toString();
  const currentUrl = new URL(pagePath, siteUrl).toString();
  const itemListElement = currentUrl === homeUrl
    ? [
        {
          "@type": "ListItem",
          position: 1,
          name: locale === "ar" ? "الرئيسية" : "Home",
          item: homeUrl,
        },
      ]
    : [
        {
          "@type": "ListItem",
          position: 1,
          name: locale === "ar" ? "الرئيسية" : "Home",
          item: homeUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: pageName,
          item: currentUrl,
        },
      ];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement,
  };
}

export function createFleetServiceSchema({
  locale,
  name,
  description,
  image,
  url,
  monthlyPrice,
  dailyPrice,
}: {
  locale: Locale;
  name: string;
  description: string;
  image: string;
  url: string;
  monthlyPrice?: number;
  dailyPrice?: number;
}) {
  type FleetServiceOffer = {
    "@type": "Offer";
    price?: number;
    priceCurrency?: string;
    priceSpecification?: {
      "@type": "UnitPriceSpecification";
      price: number;
      priceCurrency: string;
      unitText: "MONTH" | "DAY";
    };
    description: string;
  };
  const offer = (price: number, unitText: "MONTH" | "DAY") => ({
    "@type": "Offer",
    price,
    priceCurrency: "SAR",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price,
      priceCurrency: "SAR",
      unitText,
    },
    description: locale === "ar"
      ? "يشمل السائق والوقود؛ ضريبة القيمة المضافة غير مشمولة."
      : "Driver and fuel included; VAT excluded.",
  }) satisfies FleetServiceOffer;
  const offers: FleetServiceOffer[] = [
    ...(monthlyPrice ? [offer(monthlyPrice, "MONTH")] : []),
    ...(dailyPrice ? [offer(dailyPrice, "DAY")] : []),
  ];
  if (!offers.length) {
    offers.push({
      "@type": "Offer",
      description: locale === "ar"
        ? "السعر يحدد بعقد مخصص؛ السائق والوقود مشمولان والضريبة غير مشمولة."
        : "Custom contract pricing; driver and fuel included, VAT excluded.",
    });
  }

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    image,
    url,
    serviceType: locale === "ar" ? "تأجير حافلات" : "Bus rental",
    provider: { "@id": `${siteUrl}/#location` },
    areaServed: "Saudi Arabia",
    offers,
  };
}
