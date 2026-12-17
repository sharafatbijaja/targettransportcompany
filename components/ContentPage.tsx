import { ArrowUpRight, ChevronDown, Handshake, Mail, Phone } from "lucide-react";
import Image from "next/image";
import { FleetComparisonTable } from "@/components/FleetComparisonTable";
import { IconCard } from "@/components/IconCard";
import { InquiryForm } from "@/components/InquiryForm";
import { PageIntro } from "@/components/PageIntro";
import { QuickAnswer } from "@/components/QuickAnswer";
import { OperationalTrustStrip } from "@/components/OperationalTrustStrip";
import { SectorVehicleTable } from "@/components/SectorVehicleTable";
import { SocialIcons } from "@/components/SocialIcons";
import { TrackedNumberLink } from "@/components/TrackedNumberLink";
import Link from "next/link";
import { getCopy, type Locale, type PageKey } from "@/lib/content";
import { getIndustryService, getIndustryServiceImage } from "@/lib/industry-services";
import { getQuickAnswer } from "@/lib/seo";
import {
  getNumberTrackValue,
  type Department,
  type PhoneNumber,
} from "@/utils/analytics";

const phoneDepartments: Record<PhoneNumber, Department> = {
  "0540328480": "CEO",
  "0564927110": "Operations",
  "0504828229": "Operations",
  "0574302057": "Bookings",
};

const pageImages: Record<
  PageKey,
  { src: string; caption: Record<Locale, string>; alt: Record<Locale, string>; unoptimized?: boolean }[]
> = {
  about: [
    {
      src: "/images/About-us-page-image-one.webp",
      caption: { en: "Modern company transport fleet", ar: "أسطول حديث لنقل الشركات" },
      alt: { en: "Target Transport Company bus and Coaster fleet in Riyadh", ar: "أسطول حافلات وكوستر شركة تارجت ترانسبورت في الرياض" },
    },
  ],
  services: [
    {
      src: "/images/Services-overview.webp",
      caption: { en: "", ar: "" },
      alt: {
        en: "Corporate bus rental and transport routes across Saudi Arabia with a 51-seat Higer bus for company staff transport in Riyadh",
        ar: "تأجير حافلات الشركات ومسارات النقل في السعودية مع حافلة هايجر 51 راكباً لنقل موظفي الشركات في الرياض",
      },
    },
  ],
  fleet: [
    {
      src: "/images/Toyota Coaster 22 Seats.webp",
      caption: {
        en: "Toyota Coaster 22-seater — SAR 15,000/month or SAR 700/day; driver, dual A/C, heater and fuel included.",
        ar: "تويوتا كوستر 22 راكباً — 15,000 ريال شهرياً أو 700 ريال يومياً؛ يشمل سائقاً وتكييفاً مزدوجاً ومدفأة ووقوداً.",
      },
      alt: {
        en: "22-seat Toyota Coaster bus rental in Riyadh for staff transport with driver and fuel included",
        ar: "تأجير حافلة تويوتا كوستر 22 راكباً لنقل الموظفين في الرياض مع سائق ووقود",
      },
      unoptimized: true,
    },
    {
      src: "/images/Toyota Coaster 30 Seats.webp",
      caption: {
        en: "Toyota Coaster 30-seater — custom contract pricing; company driver and fuel included.",
        ar: "تويوتا كوستر 30 راكباً — السعر وفق عقد مخصص؛ يشمل سائق الشركة والوقود.",
      },
      alt: {
        en: "30-seat Toyota Coaster for company staff transport in Saudi Arabia with driver and fuel",
        ar: "تويوتا كوستر 30 راكباً لنقل موظفي الشركات في السعودية مع سائق ووقود",
      },
      unoptimized: true,
    },
    {
      src: "/images/Higer Bus - 51 Seats.webp",
      caption: {
        en: "Higer 51-seater — SAR 17,000/month; driver, heavy-duty A/C, heater and fuel included.",
        ar: "حافلة هايجر 51 راكباً — 17,000 ريال شهرياً؛ تشمل سائقاً وتكييفاً قوياً ومدفأة ووقوداً.",
      },
      alt: {
        en: "51-seat Higer bus rental in Saudi Arabia for monthly staff transport with driver",
        ar: "تأجير حافلة هايجر 51 راكباً في السعودية لنقل الموظفين شهرياً مع سائق",
      },
      unoptimized: true,
    },
  ],
  booking: [
    {
      src: "/images/toyota-coaster-2026.webp",
      caption: { en: "Toyota Coaster booking", ar: "حجز تويوتا كوستر" },
      alt: { en: "Toyota Coaster with driver for a bus rental booking in Riyadh", ar: "تويوتا كوستر مع سائق لطلب تأجير باص في الرياض" },
    },
    {
      src: "/images/saudi-routes-hero.svg",
      caption: { en: "Route-based transport planning", ar: "تخطيط النقل حسب المسار" },
      alt: { en: "Saudi Arabia routes for company bus booking requests", ar: "مسارات السعودية لطلبات حجز حافلات الشركات" },
      unoptimized: true,
    },
  ],
  "special-offers": [],
  partners: [
    {
      src: "/images/target-transport-company-img.jpeg",
      caption: { en: "Corporate fleet partner", ar: "شريك أساطيل الشركات" },
      alt: { en: "Target Transport fleet for corporate transport partnerships", ar: "أسطول تارجت ترانسبورت لشراكات نقل الشركات" },
    },
    {
      src: "/images/higer-bus-51seats.webp",
      caption: { en: "Staff transport capacity", ar: "سعة نقل الموظفين" },
      alt: { en: "Higer bus supporting employee transport contracts in Riyadh", ar: "حافلة هايجر لعقود نقل الموظفين في الرياض" },
    },
  ],
  faqs: [
    {
      src: "/images/toyota-coaster-2026.webp",
      caption: { en: "Toyota Coaster rental details", ar: "تفاصيل تأجير تويوتا كوستر" },
      alt: { en: "Toyota Coaster bus rental and pricing information for Riyadh", ar: "معلومات تأجير وأسعار باص تويوتا كوستر في الرياض" },
    },
    {
      src: "/images/higer-bus-51seats.webp",
      caption: { en: "Higer bus rental details", ar: "تفاصيل تأجير حافلة هايجر" },
      alt: { en: "51-seat Higer bus rental specifications and monthly pricing", ar: "مواصفات وأسعار تأجير حافلة هايجر 51 راكباً شهرياً" },
    },
  ],
  contact: [
    {
      src: "/images/target-transport-company-office.webp",
      caption: { en: "Riyadh company office", ar: "مكتب الشركة في الرياض" },
      alt: { en: "Target Transport Company office at Al-Jaffal Commercial Center in Riyadh", ar: "مكتب شركة تارجت ترانسبورت في مركز الجفال التجاري بالرياض" },
    },
    {
      src: "/images/saudi-routes-hero.svg",
      caption: { en: "Bus rental service area", ar: "نطاق خدمات تأجير الحافلات" },
      alt: { en: "Bus rental and corporate transport routes in Saudi Arabia", ar: "مسارات تأجير الحافلات ونقل الشركات في السعودية" },
      unoptimized: true,
    },
  ],
  terms: [
    {
      src: "/images/toyota-coaster-2026.webp",
      caption: { en: "Vehicle booking terms", ar: "شروط حجز المركبات" },
      alt: { en: "Toyota Coaster rental terms for company transport bookings", ar: "شروط تأجير تويوتا كوستر لحجوزات نقل الشركات" },
    },
    {
      src: "/images/target-transport-company-office.webp",
      caption: { en: "Transport service provider", ar: "مزود خدمات النقل" },
      alt: { en: "Target Transport Company office for bus rental enquiries", ar: "مكتب شركة تارجت ترانسبورت لاستفسارات تأجير الحافلات" },
    },
  ],
};

export function ContentPage({
  locale,
  pageKey,
}: {
  locale: Locale;
  pageKey: PageKey;
}) {
  const copy = getCopy(locale);
  const page = copy.pages[pageKey];
  const quickAnswer = getQuickAnswer(locale, pageKey);
  const faqGroups = page.faqGroups ?? (page.faqs
    ? [{ title: "", faqs: page.faqs }]
    : []);

  return (
    <main className={pageKey === "booking" ? "booking-page" : pageKey === "contact" ? "contact-page" : undefined}>
      <PageIntro
        locale={locale}
        pageKey={pageKey}
        eyebrow={page.eyebrow}
        heading={page.heading}
        intro={pageKey === "booking" ? "" : page.intro}
      />
      {quickAnswer && <QuickAnswer locale={locale} answer={quickAnswer} />}
      {pageKey !== "booking" && pageKey !== "contact" && pageKey !== "special-offers" && (
        <section className="content-section page-image-section pb-0">
          <div className="container">
            {pageKey !== "about" && pageKey !== "services" && (
              <div className="section-heading">
                <div>
                  <span className="section-eyebrow">{page.eyebrow}</span>
                  <h2>{locale === "ar" ? "خدمات النقل والأسطول" : "Transport and fleet services"}</h2>
                </div>
              </div>
            )}
            <div className={`vehicle-pricing-grid${pageKey === "about" ? " about-image-only-grid" : ""}${pageKey === "services" ? " services-overview-grid" : ""}${pageKey === "fleet" ? " fleet-overview-grid" : ""}`}>
              {pageImages[pageKey].map((image) => (
                <figure className={`vehicle-pricing-card${pageKey === "about" ? " about-image-only-card" : ""}${pageKey === "services" ? " services-overview-card" : ""}`} key={image.src}>
                  <Image
                    className={pageKey === "about" ? "about-main-image" : pageKey === "services" ? "services-overview-image" : "vehicle-pricing-image"}
                    src={image.src}
                    alt={image.alt[locale]}
                    width={pageKey === "about" ? 1112 : pageKey === "services" ? 1160 : pageKey === "fleet" ? 1567 : image.unoptimized ? 900 : 1200}
                    height={pageKey === "about" ? 405 : pageKey === "services" ? 650 : pageKey === "fleet" ? 1207 : image.unoptimized ? 586 : 800}
                    sizes={pageKey === "about"
                      ? "(max-width: 1208px) calc(100vw - 48px), 1160px"
                      : pageKey === "services"
                        ? "(max-width: 1208px) calc(100vw - 48px), 1160px"
                        : "(max-width: 840px) calc(100vw - 80px), 520px"}
                    unoptimized={image.unoptimized}
                  />
                  {pageKey !== "about" && pageKey !== "services" && (
                    <figcaption className="vehicle-pricing-title">{image.caption[locale]}</figcaption>
                  )}
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}
      {(pageKey === "about" || pageKey === "services") && (
        <OperationalTrustStrip locale={locale} />
      )}
      {pageKey === "services" && <SectorVehicleTable locale={locale} />}
      {pageKey === "about" && page.profile && (
        <section className="about-profile-section">
          <div className="container about-profile-layout" dir="ltr">
            <div className="about-profile-copy" dir={locale === "ar" ? "rtl" : "ltr"}>
              <span className="section-eyebrow">{page.profile.eyebrow}</span>
              <h2>{page.profile.name}</h2>
              <p>{page.profile.description}</p>
            </div>
            <div className="about-profile-image">
              <Image
                src="/images/Waleed-Zaman.webp"
                alt={page.profile.imageAlt}
                width={228}
                height={228}
                sizes="228px"
              />
            </div>
          </div>
        </section>
      )}
      {pageKey !== "booking" && page.sections.map((section, index) => (
        <section
          className={`content-section${index % 2 ? " section-muted" : ""}`}
          key={section.title}
        >
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="section-eyebrow">{section.eyebrow ?? page.eyebrow}</span>
                <h2>{section.title}</h2>
              </div>
              {section.description && <p>{section.description}</p>}
            </div>
            {!!section.cards?.length && (
              <div className={`card-grid${pageKey === "about" && index === 0 ? " about-values-grid" : ""}`}>
                {pageKey === "about" && index === 0 && (
                  <figure className="about-coverage-figure">
                    <Image
                      src="/images/about-page-image-2.webp"
                      alt={locale === "ar"
                        ? "خريطة تغطية شركة تارجت ترانسبورت في السعودية مع إبراز الرياض"
                        : "Target Transport Company Saudi Arabia service coverage map highlighting Riyadh"}
                      width={1140}
                      height={663}
                      sizes="(max-width: 840px) calc(100vw - 80px), 420px"
                    />
                    <figcaption>
                      {locale === "ar" ? "تغطية خدمات النقل في المملكة العربية السعودية" : "Transport service coverage across Saudi Arabia"}
                    </figcaption>
                  </figure>
                )}
                {section.cards.map((card) => card.phoneContacts ? (
                  <article className="info-card contact-phone-card" key={card.title}>
                    <span className="card-icon" aria-hidden="true"><Phone size={21} /></span>
                    <h3>{card.title}</h3>
                    {card.description && <p>{card.description}</p>}
                    <div className="contact-phone-list">
                      {card.phoneContacts.map((contact) => {
                        const internationalNumber = `+966${contact.number.slice(1)}`;
                        const whatsappNumber = internationalNumber.slice(1);
                        const message = locale === "ar"
                          ? "مرحباً، وصلت إليكم من موقع شركة تارجت ترانسبورت ولدي استفسار."
                          : "Hello, I came from the Target Transport website and have an enquiry.";
                        const callTrackValue = getNumberTrackValue(contact.number, "call");
                        const whatsappTrackValue = getNumberTrackValue(contact.number, "whatsapp");

                        return (
                          <div className="contact-phone-entry" key={contact.number}>
                            <div className="contact-phone-heading">
                              <strong>{contact.label}</strong>
                              <TrackedNumberLink
                                className="contact-phone-number"
                                href={`tel:${internationalNumber}`}
                                dir="ltr"
                                data-track={callTrackValue}
                                phoneNumber={contact.number}
                                channel="number_click"
                                department={phoneDepartments[contact.number]}
                                location="contact_page"
                              >
                                {contact.number}
                              </TrackedNumberLink>
                            </div>
                            <div className="contact-phone-actions" dir="ltr">
                              <TrackedNumberLink
                                className="contact-action-button"
                                href={`tel:${internationalNumber}`}
                                data-track={callTrackValue}
                                aria-label={locale === "ar"
                                  ? `اتصل بـ${contact.label} على ${contact.number}`
                                  : `Call ${contact.label} at ${contact.number}`}
                                phoneNumber={contact.number}
                                channel="call"
                                department={phoneDepartments[contact.number]}
                                location="contact_page"
                              >
                                {locale === "ar" ? "اتصل" : "Call"}
                              </TrackedNumberLink>
                              <TrackedNumberLink
                                className="contact-action-button whatsapp-action"
                                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`}
                                data-track={whatsappTrackValue}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={locale === "ar"
                                  ? `راسل ${contact.label} عبر واتساب على ${contact.number}`
                                  : `WhatsApp ${contact.label} at ${contact.number}`}
                                phoneNumber={contact.number}
                                channel="whatsapp"
                                department={phoneDepartments[contact.number]}
                                location="contact_page"
                              >
                                WhatsApp
                              </TrackedNumberLink>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </article>
                ) : card.email ? (
                  <article className="info-card contact-email-card" key={card.title}>
                    <span className="card-icon" aria-hidden="true"><Mail size={21} /></span>
                    <h3>{card.title}</h3>
                    <a className="contact-email-link" href={`mailto:${card.email}`} dir="ltr">
                      {card.email}
                    </a>
                  </article>
                ) : (
                  <IconCard
                    key={card.title}
                    title={card.title}
                    description={card.description}
                    icon={card.icon}
                    artwork={pageKey === "services" && card.serviceSlug
                      ? {
                          src: getIndustryServiceImage(card.serviceSlug),
                          alt: getIndustryService(card.serviceSlug).imageAlts[0][locale],
                        }
                      : undefined}
                    link={card.detailSlug
                        ? {
                            href: `/${locale}/fleet/${card.detailSlug}`,
                            label: locale === "ar" ? "تفاصيل المركبة" : "Vehicle details",
                          }
                        : undefined}
                    detailsLink={card.serviceSlug
                      ? {
                          href: `/${locale}/services/${card.serviceSlug}`,
                          label: locale === "ar" ? "تفاصيل الخدمة" : "View Service Details",
                        }
                      : undefined}
                  />
                ))}
              </div>
            )}
            {pageKey === "contact" && index === 0 && (
              <div className="contact-socials">
                <h3>{locale === "ar" ? "تابعونا" : "Follow us"}</h3>
                <SocialIcons locale={locale} />
              </div>
            )}
          </div>
        </section>
      ))}
      {pageKey === "fleet" && <FleetComparisonTable locale={locale} />}
      {pageKey === "special-offers" && (
        <section className="content-section section-muted offer-placeholder-section">
          <div className="container">
            <div className="offer-image-grid" aria-label={locale === "ar" ? "عروض عقود النقل" : "Transport contract offers"}>
              {[
                {
                  src: "/images/offer-6-month.webp",
                  alt: locale === "ar"
                    ? "عرض عقد تويوتا كوستر والنقل المؤسسي لمدة 6 أشهر في السعودية"
                    : "6-month Toyota Coaster and corporate bus transport contract offer in Saudi Arabia",
                },
                {
                  src: "/images/offer-12-month.webp",
                  alt: locale === "ar"
                    ? "عرض عقد أسطول حافلات مخصص لمدة 12 شهراً للمشاريع الكبرى في السعودية"
                    : "12-month dedicated bus fleet rental contract offer for major projects in Saudi Arabia",
                },
                {
                  src: "/images/offer-24-month.webp",
                  alt: locale === "ar"
                    ? "عرض عقد نقل مؤسسي لمدة 24 شهراً لعمليات متعددة المواقع في السعودية"
                    : "24-month enterprise transport contract offer for multi-site operations in Saudi Arabia",
                },
              ].map((offer) => (
                <figure className="offer-image-card" key={offer.src}>
                  <Image
                    className="offer-image"
                    src={offer.src}
                    alt={offer.alt}
                    width={1545}
                    height={1999}
                    sizes="(max-width: 600px) calc(100vw - 36px), (max-width: 1160px) calc((100vw - 64px) / 3), 365px"
                  />
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}
      {pageKey !== "booking" && faqGroups.length > 0 && (
        <section className="content-section faq-section">
          <div className="container faq-container">
            <div className="section-heading">
              <div>
                <span className="section-eyebrow">{page.faqEyebrow ?? copy.ui.learnMore}</span>
                <h2>{page.faqTitle ?? (locale === "ar" ? "إجابات عن أسئلتك" : "Answers to common questions")}</h2>
              </div>
            </div>
            <div className="faq-categories">
              {faqGroups.map((group, index) => (
                <section className="faq-category" key={group.title || `faq-group-${index}`}>
                  {group.title && <h3>{group.title}</h3>}
                  <div className="faq-list">
                    {group.faqs.map((faq) => (
                      <details className="faq-item" key={faq.question}>
                        <summary>{faq.question}<ChevronDown size={18} aria-hidden="true" /></summary>
                        <p>{faq.answer}</p>
                      </details>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </section>
      )}
      {(pageKey === "special-offers" || pageKey === "faqs") && (
        <FleetComparisonTable
          locale={locale}
          heading={
            locale === "ar"
              ? "مقارنة العقود والأسطول"
              : "Contract & fleet comparison"
          }
        />
      )}
      {pageKey === "partners" && page.cta && (
        <section className="content-section section-muted">
          <div className="container form-container">
            <div className="info-card form-panel">
              <span className="card-icon" aria-hidden="true"><Handshake size={21} /></span>
              <h3>{page.cta.title}</h3>
              <p>{page.cta.description}</p>
              <Link className="text-link" href={`/${locale}/contact`}>
                {page.cta.label}<ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      )}
      {pageKey === "booking" && page.action && (
        <section className="content-section section-muted booking-form-section">
          <div className="container booking-form-layout">
            <InquiryForm locale={locale} kind={page.action} />
            <div className="booking-form-image">
              <Image
                src="/images/booking-page-targettransportcompany.webp"
                alt={locale === "ar"
                  ? "حافلة شركة تارجت ترانسبورت لنقل الركاب"
                  : "Target Transport Company bus ready for passenger transport"}
                width={584}
                height={878}
                sizes="(max-width: 900px) calc(100vw - 48px), 350px"
                loading="eager"
                className="booking-form-image-content"
              />
            </div>
          </div>
        </section>
      )}
      {pageKey === "contact" && (
        <section className="content-section">
          <div className="container">
            <div className="contact-location-grid" dir={locale === "ar" ? "rtl" : "ltr"}>
              <div className="contact-office-image">
                <Image
                  src="/images/target-transport-company-office.webp"
                  alt={locale === "ar" ? "مكتب شركة تارغت ترانسبورت في الرياض" : "Target Transport Company Office in Riyadh"}
                  width={1140}
                  height={878}
                  sizes="(max-width: 800px) 100vw, 40vw"
                  className="contact-office-image-content"
                />
              </div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2653.8752124162756!2d46.70789481298056!3d24.613651046461424!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f0582ed0ab0c1%3A0x6008361648e3d3b0!2sTarget%20Transport%20Company!5e1!3m2!1sen!2ssa!4v1795954639701!5m2!1sen!2ssa"
                className="contact-location-map"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Target Transport Company - Al Jaffal Commercial Center, Riyadh"
              ></iframe>
            </div>
          </div>
        </section>
      )}
      {pageKey === "contact" && page.cta && (
        <section className="content-section contact-booking-cta-section">
          <div className="container">
            <div className="contact-booking-cta" dir={locale === "ar" ? "rtl" : "ltr"}>
              <div>
                <h2>{page.cta.title}</h2>
                <p>{page.cta.description}</p>
              </div>
              <Link className="button button-primary" href={`/${locale}/booking`}>
                {page.cta.label}<ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
