import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, BadgeCheck, CalendarDays, ChevronDown, Fuel, Snowflake, Thermometer, UsersRound } from "lucide-react";
import { IconCard } from "@/components/IconCard";
import { OperationalTrustStrip } from "@/components/OperationalTrustStrip";
import { QuickAnswer } from "@/components/QuickAnswer";
import { getCopy, type Locale } from "@/lib/content";
import { getIndustryService, getIndustryServiceImage } from "@/lib/industry-services";
import { getQuickAnswer } from "@/lib/seo";

function RouteArtwork({ locale }: { locale: Locale }) {
  return (
    <div className="route-artwork">
      <Image
        src="/images/saudi-routes-hero.svg"
        alt={locale === "ar" ? "أسطول شركة تارجت للنقل الحديث من حافلات هايجر وتويوتا كوستر في الرياض السعودية" : "Target Transport Company modern fleet of Toyota Coaster and Higer buses in Riyadh Saudi Arabia"}
        width={900}
        height={586}
        sizes="(max-width: 840px) calc(100vw - 36px), 55vw"
        unoptimized
      />
    </div>
  );
}

export function HomePage({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);
  const home = copy.home;
  const bookUrl = `/${locale}/booking`;
  const servicesUrl = `/${locale}/services`;

  return (
    <main>
      <section className="hero-section">
        <div className="container hero-layout">
          <div className="hero-copy">
            {/* <Breadcrumbs locale={locale} /> */}
            <span className="section-eyebrow animate-pulse">{home.eyebrow}</span>
            <h1>{home.heading}</h1>
            <p>{home.intro}</p>
            <div className="hero-actions">
              <Link className="button button-primary" href={bookUrl}>
                {home.primaryAction}<ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <Link className="button button-quiet" href={servicesUrl}>
                {home.secondaryAction}<ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
            <div className="hero-note">
              <span className="note-dot animate-ping" />
              <span>{locale === "ar" ? "يتم تأكيد تفاصيل الرحلة وتوفر المركبات قبل الحجز" : "Trip details and fleet availability are confirmed before booking"}</span>
            </div>
          </div>
          <RouteArtwork locale={locale} />
        </div>
      </section>

      <QuickAnswer locale={locale} answer={getQuickAnswer(locale, "home")} />
      <OperationalTrustStrip locale={locale} />

      <section className="content-section services-section" id="services" aria-labelledby="services-heading">
        <div className="container">
          <div className="section-heading">
            <div><span className="section-eyebrow">{locale === "ar" ? "خدمات النقل والأساطيل" : "Our Fleet Services"}</span><h2 id="services-heading">{home.servicesTitle}</h2></div>
            <p>{home.servicesIntro}</p>
          </div>
          <div className="card-grid service-card-grid">
            {home.services.map((card) => {
              const service = card.serviceSlug ? getIndustryService(card.serviceSlug) : undefined;
              return (
                <IconCard
                  key={card.title}
                  {...card}
                  artwork={card.serviceSlug && service
                    ? {
                        src: getIndustryServiceImage(card.serviceSlug),
                        alt: service.imageAlts[0][locale],
                      }
                    : undefined}
                  detailsLink={card.serviceSlug
                    ? {
                        href: `${servicesUrl}/${card.serviceSlug}`,
                        label: locale === "ar" ? "تفاصيل الخدمة" : "View Service Details",
                      }
                    : undefined}
                />
              );
            })}
          </div>
        </div>
      </section>

      <section className="city-scene-section">
        <div className="container city-scene-layout">
          <div className="city-scene-copy">
            <span className="section-eyebrow">{home.cityScene.eyebrow}</span>
            <h2>{home.cityScene.title}</h2>
            <p>{home.cityScene.description}</p>
          </div>
          <div className="city-scene-frame rounded-full overflow-hidden shadow-lg shadow-black/70">
            <Image
              src="/images/animated-coaster-new.svg"
              alt={home.cityScene.imageAlt}
              width={900}
              height={450}
              sizes="(max-width: 840px) calc(100vw - 36px), 1120px"
              unoptimized
            />
          </div>
        </div>
      </section>

      <section className="content-section section-muted" aria-labelledby="coverage-heading">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">{home.coverage.eyebrow}</span>
              <h2 id="coverage-heading">{home.coverage.title}</h2>
            </div>
            <p>{home.coverage.description}</p>
          </div>
          <div className="coverage-panel">
            <div className="coverage-map">
              <Image
                src="/images/Target-Transport-Company-About-Us.png"
                alt={home.coverage.imageAlt}
                width={1500}
                height={1125}
                sizes="(max-width: 820px) calc(100vw - 36px), 680px"
              />
            </div>
            <div className="coverage-copy">
              <span className="section-eyebrow">{home.coverage.listLabel}</span>
              <ul>
                {home.coverage.locations.map((location) => (
                  <li key={location}>{location}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="vehicle-booking-cta">
            <Link className="text-link" href={`/${locale}/service-areas`}>
              {locale === "ar" ? "استكشف المدن التي نخدمها" : "Explore the cities we serve"}
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="section-heading vehicle-section-heading">
            <div>
              <span className="section-eyebrow">{locale === "ar" ? "الأسطول" : "Our Fleet"}</span>
              <h3 id="fleet-heading">{locale === "ar" ? "خيارات حافلات وكوستر تناسب احتياجاتك" : "Bus & Coaster options for every need"}</h3>
            </div>
          </div>
          <div className="vehicle-pricing-grid">
            <article className="vehicle-pricing-card">
              <Image
                className="vehicle-pricing-image"
                src="/images/toyota-coaster-2026.webp"
                alt={locale === "ar" ? "باص تويوتا كوستر 22 مقعد للإيجار اليومي والشهري في المملكة العربية السعودية" : "22-seater Toyota Coaster minibus for daily and monthly lease in Saudi Arabia"}
                width={1640}
                height={640}
                sizes="(max-width: 840px) calc(100vw - 80px), 520px"
              />
              <h3 className="vehicle-pricing-title">{locale === "ar" ? "تويوتا كوستر (22 راكب)" : "Toyota Coaster (22-Seater)"}</h3>
              <div className="vehicle-price-options">
                <div className="vehicle-price">
                  <CalendarDays size={18} aria-hidden="true" />
                  <strong>15,000</strong>
                  <span>{locale === "ar" ? "ريال / شهريًا" : "SAR / month"}</span>
                </div>
                <div className="vehicle-price">
                  <CalendarDays size={18} aria-hidden="true" />
                  <strong>700</strong>
                  <span>{locale === "ar" ? "ريال / يوميًا" : "SAR / day"}</span>
                </div>
              </div>
              <ul className="vehicle-inclusions">
                <li><UsersRound size={18} aria-hidden="true" />{locale === "ar" ? "22 مقعدًا" : "22 seats"}</li>
                <li><Snowflake size={18} aria-hidden="true" />{locale === "ar" ? "مكيّف هواء قوي" : "Dual Air conditioning"}</li>
                <li><Thermometer size={18} aria-hidden="true" />{locale === "ar" ? "مدفأة" : "Heater"}</li>
                <li><UsersRound size={18} aria-hidden="true" />{locale === "ar" ? "مع سائق محترف من الشركة — لا تتوفر القيادة الذاتية" : "Professional company driver included — no self-drive"}</li>
                <li><Fuel size={18} aria-hidden="true" />{locale === "ar" ? "الوقود مشمول" : "Fuel included"}</li>
              </ul>
              <Link className="text-link" href={`/${locale}/fleet/toyota-coaster-22-seater`}>
                {locale === "ar" ? "تفاصيل كوستر 22 راكباً" : "View 22-seater Coaster details"}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </article>
            <article className="vehicle-pricing-card">
              <Image
                className="vehicle-pricing-image"
                src="/images/toyota-coaster-30-seats.webp"
                alt={locale === "ar" ? "باص كوستر 30 راكباً لعقود نقل الموظفين والشركات في الرياض" : "30-seat Toyota Coaster for staff transport contracts in Riyadh"}
                width={1640}
                height={640}
                sizes="(max-width: 840px) calc(100vw - 80px), 520px"
              />
              <h3 className="vehicle-pricing-title">{locale === "ar" ? "تويوتا كوستر (30 راكباً)" : "Toyota Coaster (30-Seater)"}</h3>
              <div className="vehicle-price">
                <CalendarDays size={18} aria-hidden="true" />
                <strong>{locale === "ar" ? "عقد مخصص" : "Custom"}</strong>
                <span>{locale === "ar" ? "السعر حسب المتطلبات" : "Contract pricing"}</span>
              </div>
              <ul className="vehicle-inclusions">
                <li><UsersRound size={18} aria-hidden="true" />{locale === "ar" ? "30 مقعداً" : "30 seats"}</li>
                <li><UsersRound size={18} aria-hidden="true" />{locale === "ar" ? "سائق الشركة مشمول — لا تتوفر القيادة الذاتية" : "Company driver included — no self-drive"}</li>
                <li><Fuel size={18} aria-hidden="true" />{locale === "ar" ? "الوقود مشمول" : "Fuel included"}</li>
              </ul>
              <Link className="text-link" href={`/${locale}/fleet/toyota-coaster-30-seater`}>
                {locale === "ar" ? "تفاصيل كوستر 30 راكباً" : "View 30-seater Coaster details"}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </article>
            <article className="vehicle-pricing-card">
              <Image
                className="vehicle-pricing-image"
                src="/images/higer-bus-51seats.webp"
                alt={locale === "ar" ? "حافلة هايجر 51 مقعد للإيجار الشهري للشركات والمشاريع في الرياض مع سائق" : "51-seater Higer bus for monthly corporate and project rental in Riyadh with driver"}
                width={1640}
                height={640}
                sizes="(max-width: 840px) calc(100vw - 80px), 520px"
              />
              <h3 className="vehicle-pricing-title">{locale === "ar" ? "حافلة هايجر (51 راكب)" : "Higer Bus (51-Seater)"}</h3>
              <div className="vehicle-price">
                <CalendarDays size={18} aria-hidden="true" />
                <strong>17,000</strong>
                <span>{locale === "ar" ? "ريال / شهريًا" : "SAR / month"}</span>
              </div>
              <ul className="vehicle-inclusions">
                <li><UsersRound size={18} aria-hidden="true" />{locale === "ar" ? "51 مقعدًا" : "51 seats"}</li>
                <li><Snowflake size={18} aria-hidden="true" />{locale === "ar" ? "مكيّف هواء مركزي" : "Heavy-duty Air conditioning"}</li>
                <li><Thermometer size={18} aria-hidden="true" />{locale === "ar" ? "مدفأة" : "Heater"}</li>
                <li><UsersRound size={18} aria-hidden="true" />{locale === "ar" ? "مع سائق محترف من الشركة — لا تتوفر القيادة الذاتية" : "Professional company driver included — no self-drive"}</li>
                <li><Fuel size={18} aria-hidden="true" />{locale === "ar" ? "الوقود مشمول" : "Fuel included"}</li>
              </ul>
              <Link className="text-link" href={`/${locale}/fleet/higer-51-seater-bus`}>
                {locale === "ar" ? "تفاصيل حافلة هايجر 51 راكباً" : "View Higer 51-seater details"}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </article>
          </div>
          <p className="vehicle-tax-note">
            <BadgeCheck size={19} aria-hidden="true" />
            <span>{locale === "ar" ? "الأسعار الموضحة لا تشمل ضريبة القيمة المضافة." : "VAT (Tax) is excluded from all listed prices."}</span>
          </p>
          <div className="vehicle-booking-cta">
            <Link className="button button-primary" href={bookUrl}>
              {locale === "ar" ? "احجز الآن / أرسل استفسارًا" : "Book Now / Get Inquiry"}
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="section-heading">
            <div><span className="section-eyebrow">{locale === "ar" ? "نهجنا" : "Our approach"}</span><h2>{home.reasonsTitle}</h2></div>
          </div>
          <div className="card-grid card-grid-three">
            {home.reasons.map((card) => <IconCard key={card.title} {...card} />)}
          </div>
        </div>
      </section>

      <section className="content-section section-muted">
        <div className="container faq-container">
          <div className="section-heading">
            <div><span className="section-eyebrow">{locale === "ar" ? "معلومات مفيدة" : "Helpful information"}</span><h2>{home.faqTitle}</h2></div>
          </div>
          <div className="faq-list">
            {home.faqs.map((faq) => (
              <details className="faq-item" key={faq.question}>
                <summary>{faq.question}<ChevronDown size={18} aria-hidden="true" /></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="closing-section">
        <div className="container closing-inner">
          <div><span className="section-eyebrow">{locale === "ar" ? "الحجز والعروض" : "Booking & offers"}</span><h2>{home.closingTitle}</h2><p>{home.closingText}</p></div>
          <Link className="button button-light" href={bookUrl}>{home.primaryAction}<ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}
