import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { QuickAnswer } from "@/components/QuickAnswer";
import { getIndustryService } from "@/lib/industry-services";
import {
  getCityFAQs,
  getCityQuickAnswer,
  serviceAreaRegions,
  serviceCities,
  type ServiceCity,
} from "@/lib/service-areas";
import type { Locale } from "@/lib/content";

const nearbyCitySlugs: Record<string, string[]> = {
  riyadh: ["al-kharj", "buraydah-qassim", "dammam"],
  dammam: ["al-khobar", "jubail", "dhahran", "al-ahsa-hofuf"],
  jeddah: ["makkah", "rabigh-kaec", "madinah"],
  makkah: ["jeddah", "taif", "madinah"],
  madinah: ["makkah", "yanbu", "jeddah"],
  taif: ["makkah", "jeddah", "abha"],
  tabuk: ["neom-sharma", "madinah", "hafar-al-batin"],
  "hafar-al-batin": ["dammam", "jubail", "riyadh"],
  abha: ["khamis-mushait", "jazan", "taif"],
  jubail: ["dammam", "al-khobar", "dhahran"],
  "al-khobar": ["dammam", "dhahran", "jubail"],
  yanbu: ["madinah", "jeddah", "rabigh-kaec"],
  "neom-sharma": ["tabuk", "madinah", "hafar-al-batin"],
  "al-kharj": ["riyadh", "dammam", "buraydah-qassim"],
  "buraydah-qassim": ["riyadh", "al-kharj", "madinah"],
  "al-ahsa-hofuf": ["dammam", "al-khobar", "riyadh"],
  dhahran: ["al-khobar", "dammam", "jubail"],
  "rabigh-kaec": ["jeddah", "makkah", "yanbu"],
  "khamis-mushait": ["abha", "jazan", "taif"],
  jazan: ["abha", "khamis-mushait", "jeddah"],
};

const hubCopy = {
  en: {
    eyebrow: "Nationwide service coverage",
    heading: "Bus rental and staff transport across Saudi Arabia",
    intro: "Explore city-by-city transport coverage, industrial routes and regional connections. Target Transport coordinates nationwide dispatch through its Riyadh and Dammam operational hubs.",
    quickAnswer: "Target Transport Company serves businesses and groups across five Saudi regions through Riyadh and Dammam dispatch hubs. Its fleet includes more than 500 Toyota Coaster and Higer buses, with 22- and 30-seat Coasters and 51-seat Higer coaches. Share your city, route, schedule and passenger count to confirm availability and request a tailored quote.",
    hubsHeading: "Two operational hubs, nationwide dispatch",
    hubRiyadhTitle: "Riyadh hub — Utaiqah",
    hubRiyadhText: "Coordinates central-region operations and intercity deployments, with access to MODON Riyadh, Qiddiya, Diriyah and King Khalid International Airport routes.",
    hubDammamTitle: "Dammam hub — Eastern Province",
    hubDammamText: "Coordinates Eastern Province coverage for industrial sites, ports, airports and staff routes connecting Dammam, Jubail, Al Khobar, Dhahran and Al-Ahsa.",
    fleetNote: "More than 500 buses across Toyota Coaster 22- and 30-seat options and 51-seat Higer coaches are coordinated for service nationwide. Driver, fuel, schedules and city-specific availability are confirmed with each request.",
    coverageHeading: "Coverage by Saudi region",
    region: "Region",
    cities: "Cities served",
    route: "Explore city routes",
    cityLink: "View local coverage",
    areasLabel: "Service areas",
  },
  ar: {
    eyebrow: "تغطية النقل في المملكة",
    heading: "تأجير حافلات ونقل موظفين في أنحاء السعودية",
    intro: "استكشف تغطية النقل حسب المدينة والمناطق الصناعية والروابط الإقليمية. تنسق تارجت ترانسبورت الإرسال إلى أنحاء المملكة عبر مركزي التشغيل في الرياض والدمام.",
    quickAnswer: "تخدم شركة تارجت ترانسبورت الشركات والمجموعات في مناطق المملكة الخمس عبر مركزي الإرسال في الرياض والدمام. يضم الأسطول أكثر من 500 حافلة تويوتا كوستر وهايجر، بخيارات كوستر 22 و30 راكباً وحافلات هايجر 51 راكباً. أرسل المدينة والمسار والجدول وعدد الركاب لتأكيد التوفر وطلب عرض مخصص.",
    hubsHeading: "مركزا تشغيل وإرسال إلى أنحاء المملكة",
    hubRiyadhTitle: "مركز الرياض — العتيقة",
    hubRiyadhText: "ينسق عمليات المنطقة الوسطى والرحلات بين المدن، مع خدمة مسارات مدن الرياض والقدية والدرعية ومطار الملك خالد الدولي.",
    hubDammamTitle: "مركز الدمام — المنطقة الشرقية",
    hubDammamText: "ينسق تغطية المنطقة الشرقية للمواقع الصناعية والموانئ والمطارات ومسارات الموظفين بين الدمام والجبيل والخبر والظهران والأحساء.",
    fleetNote: "يتم تنسيق أكثر من 500 حافلة من خيارات تويوتا كوستر 22 و30 راكباً وحافلات هايجر 51 راكباً للخدمة في المملكة. يتم تأكيد السائق والوقود والجداول والتوفر حسب المدينة مع كل طلب.",
    coverageHeading: "التغطية حسب مناطق المملكة",
    region: "المنطقة",
    cities: "المدن المخدومة",
    route: "استكشف مسارات المدن",
    cityLink: "عرض التغطية المحلية",
    areasLabel: "مناطق الخدمة",
  },
} satisfies Record<Locale, Record<string, string>>;

const cityLabels = {
  en: {
    eyebrow: "Local bus and Coaster transport",
    intro: (city: ServiceCity) => `Request ${city.keywords.en[0]} and staff transport for local business districts, industrial sites, airport connections and intercity routes. Routes and vehicle availability are confirmed against your travel dates and passenger numbers.`,
    locationsHeading: "Districts and business areas",
    industrialHeading: "Industrial hubs and project sites",
    corridorsHeading: "Airports, ports and intercity corridors",
    imageHeading: "Transport fleet serving the area",
    fleetHeading: "Fleet options and pricing",
    fleetIntro: "Choose a vehicle by passenger count and schedule. Listed rates are starting references; final route, availability and contract pricing are confirmed before booking. VAT is excluded and self-drive is not offered.",
    coaster22: "Toyota Coaster — 22 seats",
    coaster22Price: "SAR 700 daily or SAR 15,000 monthly",
    coaster30: "Toyota Coaster — 30 seats",
    coaster30Price: "Custom contract pricing",
    higer51: "Higer bus — 51 seats",
    higer51Price: "SAR 17,000 monthly",
    vehicleDetails: "Vehicle details",
    servicesHeading: "Related transport services",
    faqHeading: "Frequently asked questions",
    relatedHeading: "Nearby and regional service areas",
    booking: "Request a quote for this city",
    terms: "Rates exclude VAT. A company driver and fuel are included; trip details, availability and final terms are confirmed before service.",
  },
  ar: {
    eyebrow: "خدمات الحافلات والكوستر محلياً",
    intro: (city: ServiceCity) => `اطلب ${city.keywords.ar[0]} ونقل الموظفين إلى مناطق الأعمال والمواقع الصناعية والمطارات ومسارات المدن القريبة. يتم تأكيد المسار وتوفر المركبة وفق مواعيد الرحلة وعدد الركاب.`,
    locationsHeading: "الأحياء ومناطق الأعمال",
    industrialHeading: "المناطق الصناعية ومواقع المشاريع",
    corridorsHeading: "المطارات والموانئ ومسارات المدن",
    imageHeading: "أسطول النقل لخدمة المنطقة",
    fleetHeading: "خيارات الأسطول والأسعار",
    fleetIntro: "اختر المركبة وفق عدد الركاب والجدول. الأسعار المنشورة مرجعية، ويتم تأكيد المسار والتوفر وسعر العقد قبل الحجز. لا تشمل الأسعار الضريبة ولا تتوفر القيادة الذاتية.",
    coaster22: "تويوتا كوستر — 22 راكباً",
    coaster22Price: "700 ريال يومياً أو 15,000 ريال شهرياً",
    coaster30: "تويوتا كوستر — 30 راكباً",
    coaster30Price: "السعر وفق عقد مخصص",
    higer51: "حافلة هايجر — 51 راكباً",
    higer51Price: "17,000 ريال شهرياً",
    vehicleDetails: "تفاصيل المركبة",
    servicesHeading: "خدمات نقل ذات صلة",
    faqHeading: "الأسئلة الشائعة",
    relatedHeading: "مناطق الخدمة القريبة والإقليمية",
    booking: "اطلب عرض سعر لهذه المدينة",
    terms: "الأسعار لا تشمل الضريبة. يشمل التشغيل سائقاً من الشركة والوقود؛ ويتم تأكيد تفاصيل الرحلة والتوفر والشروط النهائية قبل الخدمة.",
  },
} satisfies Record<Locale, Record<string, string | ((city: ServiceCity) => string)>>;

const fleetOptions = [
  {
    slug: "toyota-coaster-22-seater",
    label: { en: "coaster22", ar: "coaster22" },
    price: { en: "coaster22Price", ar: "coaster22Price" },
  },
  {
    slug: "toyota-coaster-30-seater",
    label: { en: "coaster30", ar: "coaster30" },
    price: { en: "coaster30Price", ar: "coaster30Price" },
  },
  {
    slug: "higer-51-seater-bus",
    label: { en: "higer51", ar: "higer51" },
    price: { en: "higer51Price", ar: "higer51Price" },
  },
] as const;

function ListCard({
  heading,
  items,
}: {
  heading: string;
  items: string[];
}) {
  return (
    <article className="info-card">
      <h3>{heading}</h3>
      <ul>
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </article>
  );
}

export function ServiceAreasHubPage({ locale }: { locale: Locale }) {
  const copy = hubCopy[locale];
  const path = `/${locale}/service-areas`;
  const regions = serviceAreaRegions.map((region) => ({
    ...region,
    cities: serviceCities.filter((city) => city.region === region.key),
  }));

  return (
    <main>
      <section className="page-intro">
        <div className="container">
          <nav className="breadcrumbs" aria-label={locale === "ar" ? "مسار التنقل" : "Breadcrumb"}>
            <Link href={`/${locale}`}>{locale === "ar" ? "الرئيسية" : "Home"}</Link>
            <span aria-current="page">{copy.areasLabel}</span>
          </nav>
          <div className="intro-copy">
            <span className="section-eyebrow">{copy.eyebrow}</span>
            <h1>{copy.heading}</h1>
            <p>{copy.intro}</p>
          </div>
        </div>
      </section>

      <QuickAnswer locale={locale} answer={copy.quickAnswer} />

      <section className="content-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">{copy.eyebrow}</span>
              <h2>{copy.hubsHeading}</h2>
            </div>
            <p>{copy.fleetNote}</p>
          </div>
          <div className="card-grid card-grid-three">
            <article className="info-card">
              <h3>{copy.hubRiyadhTitle}</h3>
              <p>{copy.hubRiyadhText}</p>
            </article>
            <article className="info-card">
              <h3>{copy.hubDammamTitle}</h3>
              <p>{copy.hubDammamText}</p>
            </article>
            <article className="info-card">
              <h3>{locale === "ar" ? "أسطول يتجاوز 500 حافلة" : "500+ bus fleet"}</h3>
              <p>{copy.fleetNote}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="content-section section-muted">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">{copy.areasLabel}</span>
              <h2>{copy.coverageHeading}</h2>
            </div>
          </div>
          <div className="info-card fleet-comparison-card">
            <div className="table-scroll">
              <table className="fleet-comparison-table service-area-table">
                <thead>
                  <tr><th scope="col">{copy.region}</th><th scope="col">{copy.cities}</th></tr>
                </thead>
                <tbody>
                  {regions.map((region) => (
                    <tr key={region.key}>
                      <th scope="row">{region.name[locale]}</th>
                      <td>
                        {region.cities.map((city, index) => (
                          <span key={city.slug}>
                            {index > 0 ? ", " : ""}
                            <Link href={`${path}/${city.slug}`}>{city.name[locale]}</Link>
                          </span>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          {regions.map((region) => (
            <section className="content-section service-area-region" key={region.key}>
              <div className="section-heading">
                <div>
                  <span className="section-eyebrow">{copy.route}</span>
                  <h2>{region.name[locale]}</h2>
                </div>
              </div>
              <div className="card-grid card-grid-three">
                {region.cities.map((city) => (
                  <article className="info-card service-area-city-card" key={city.slug}>
                    <Image
                      className="service-area-city-image"
                      src={city.images[0]}
                      alt={locale === "ar"
                        ? `تأجير حافلات ${city.name.ar} ونقل الموظفين في السعودية`
                        : `${city.keywords.en[0]} and staff transport in ${city.name.en}, Saudi Arabia`}
                      width={700}
                      height={450}
                      sizes="(max-width: 840px) calc(100vw - 90px), 350px"
                    />
                    <h3>{city.name[locale]}</h3>
                    <p>{city.districts[locale][0]} · {city.industrialHubs[locale][0]}</p>
                    <Link className="text-link" href={`${path}/${city.slug}`}>
                      {copy.cityLink}<ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
    </main>
  );
}

export function ServiceAreaCityPage({
  city,
  locale,
}: {
  city: ServiceCity;
  locale: Locale;
}) {
  const labels = cityLabels[locale];
  const faqs = getCityFAQs(city, locale);
  const nearbyCities = (nearbyCitySlugs[city.slug] ?? [])
    .map((slug) => serviceCities.find((candidate) => candidate.slug === slug))
    .filter((candidate): candidate is ServiceCity => Boolean(candidate));
  const imageBaseAlt = locale === "ar"
    ? `تأجير باصات ${city.name.ar} ونقل الموظفين بحافلات محلية`
    : `${city.keywords.en[0]} and staff transport routes across ${city.name.en}`;
  const fleetAlt = locale === "ar"
    ? `أسطول كوستر وهايجر لخدمات ${city.keywords.ar[0]} والرحلات الجماعية`
    : `${city.name.en} staff transport fleet with Toyota Coaster and Higer bus options`;
  const imageAlts = city.images.map((_, index) => (
    index === 0
      ? imageBaseAlt
      : index === 1
        ? fleetAlt
        : locale === "ar"
          ? `${city.keywords.ar[1] ?? city.keywords.ar[0]} وخدمات الحافلات في ${city.name.ar}`
          : `${city.keywords.en[2] ?? city.keywords.en[0]} and local bus charter in ${city.name.en}`
  ));
  const description = typeof labels.intro === "function" ? labels.intro(city) : "";

  return (
    <main>
      <section className="page-intro">
        <div className="container">
          <nav className="breadcrumbs" aria-label={locale === "ar" ? "مسار التنقل" : "Breadcrumb"}>
            <Link href={`/${locale}`}>{locale === "ar" ? "الرئيسية" : "Home"}</Link>
            <Link href={`/${locale}/service-areas`}>{locale === "ar" ? "مناطق الخدمة" : "Service areas"}</Link>
            <span aria-current="page">{city.name[locale]}</span>
          </nav>
          <div className="intro-copy">
            <span className="section-eyebrow">{labels.eyebrow} · {serviceAreaRegions.find((region) => region.key === city.region)?.name[locale]}</span>
            <h1>{locale === "ar"
              ? `تأجير باصات ${city.seoName.ar} ونقل الموظفين`
              : `Bus rental in ${city.name.en} and staff transport`}</h1>
            <p>{description}</p>
          </div>
        </div>
      </section>

      <QuickAnswer locale={locale} answer={getCityQuickAnswer(city, locale)} />

      <section className="content-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">{city.keywords[locale][0]}</span>
              <h2>{labels.imageHeading}</h2>
            </div>
          </div>
          <div className={`vehicle-pricing-grid${city.images.length > 2 ? " service-area-three-image-grid" : ""}`}>
            {city.images.map((image, index) => (
              <figure className="vehicle-pricing-card" key={image}>
                <Image
                  className="vehicle-pricing-image"
                  src={image}
                  alt={imageAlts[index]}
                  width={1140}
                  height={878}
                  sizes="(max-width: 840px) calc(100vw - 80px), 520px"
                />
                <figcaption className="vehicle-pricing-title">{imageAlts[index]}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section section-muted">
        <div className="container">
          <div className="section-heading">
            <div><span className="section-eyebrow">{city.name[locale]}</span><h2>{labels.locationsHeading}</h2></div>
          </div>
          <div className="card-grid card-grid-three">
            <ListCard heading={labels.locationsHeading} items={city.districts[locale]} />
            <ListCard heading={labels.industrialHeading} items={city.industrialHubs[locale]} />
            <ListCard heading={labels.corridorsHeading} items={city.corridors[locale]} />
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="section-heading">
            <div><span className="section-eyebrow">{city.name[locale]}</span><h2>{labels.fleetHeading}</h2></div>
            <p>{labels.fleetIntro}</p>
          </div>
          <div className="card-grid card-grid-three">
            {fleetOptions.map((option) => {
              const label = labels[option.label[locale]];
              const price = labels[option.price[locale]];
              return (
                <article className="info-card" key={option.slug}>
                  <h3>{label}</h3>
                  <p>{price}</p>
                  <Link className="text-link" href={`/${locale}/fleet/${option.slug}`}>
                    {labels.vehicleDetails}<ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
          <p className="vehicle-tax-note">{labels.terms}</p>
        </div>
      </section>

      <section className="content-section section-muted">
        <div className="container">
          <div className="section-heading">
            <div><span className="section-eyebrow">{city.name[locale]}</span><h2>{labels.servicesHeading}</h2></div>
          </div>
          <div className="card-grid card-grid-three">
            {city.serviceSlugs.map((slug) => {
              const service = getIndustryService(slug);
              return (
                <article className="info-card" key={slug}>
                  <h3>{service.name[locale]}</h3>
                  <p>{service.summary[locale]}</p>
                  <Link className="text-link" href={`/${locale}/services/${slug}`}>
                    {locale === "ar" ? "تفاصيل الخدمة" : "Service details"}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
          <div className="vehicle-booking-cta">
            <Link className="button button-primary" href={`/${locale}/booking?city=${city.slug}`}>
              {labels.booking}<ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="container faq-container">
          <div className="section-heading">
            <div><span className="section-eyebrow">{city.name[locale]}</span><h2>{labels.faqHeading}</h2></div>
          </div>
          <div className="faq-list">
            {faqs.map((faq) => (
              <details className="faq-item" key={faq.question}>
                <summary>{faq.question}<ChevronDown size={18} aria-hidden="true" /></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section section-muted">
        <div className="container">
          <div className="section-heading">
            <div><span className="section-eyebrow">{city.name[locale]}</span><h2>{labels.relatedHeading}</h2></div>
          </div>
          <div className="card-grid card-grid-three">
            {nearbyCities.map((nearbyCity) => (
              <article className="info-card" key={nearbyCity.slug}>
                <h3>{nearbyCity.name[locale]}</h3>
                <p>{nearbyCity.districts[locale][0]} · {nearbyCity.corridors[locale][0]}</p>
                <Link className="text-link" href={`/${locale}/service-areas/${nearbyCity.slug}`}>
                  {locale === "ar" ? "عرض منطقة الخدمة" : "View service area"}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
