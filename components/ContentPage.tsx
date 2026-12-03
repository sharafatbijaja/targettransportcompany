import { ArrowUpRight, ChevronDown, Handshake, Mail, Phone } from "lucide-react";
import Image from "next/image";
import { IconCard } from "@/components/IconCard";
import { InquiryForm } from "@/components/InquiryForm";
import { PageIntro } from "@/components/PageIntro";
import { SocialIcons } from "@/components/SocialIcons";
import { TrackedNumberLink } from "@/components/TrackedNumberLink";
import Link from "next/link";
import { getCopy, type Locale, type PageKey } from "@/lib/content";
import {
  getNumberTrackValue,
  type Department,
  type PhoneNumber,
} from "@/utils/analytics";

const phoneDepartments: Record<Exclude<PhoneNumber, "0574302057">, Department> = {
  "0540328480": "CEO",
  "0564927110": "Operations",
  "0504828229": "Bookings",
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

  return (
    <main className={pageKey === "booking" ? "booking-page" : pageKey === "contact" ? "contact-page" : undefined}>
      <PageIntro
        locale={locale}
        pageKey={pageKey}
        eyebrow={page.eyebrow}
        heading={page.heading}
        intro={pageKey === "booking" ? "" : page.intro}
      />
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
              <div className="card-grid">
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
                  <IconCard key={card.title} {...card} />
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
      {pageKey === "special-offers" && (
        <section className="content-section section-muted offer-placeholder-section">
          <div className="container">
            <div className="offer-placeholder-grid" aria-label={locale === "ar" ? "أماكن صور العروض" : "Offer image placeholders"}>
              {[0, 1, 2].map((index) => (
                <div className="offer-image-placeholder" key={index} aria-hidden="true">
                  <span>{locale === "ar" ? "صورة العرض" : "Offer image"}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      {pageKey !== "booking" && page.faqs && (
        <section className="content-section faq-section">
          <div className="container faq-container">
            <div className="section-heading">
              <div>
                <span className="section-eyebrow">{page.faqEyebrow ?? copy.ui.learnMore}</span>
                <h2>{page.faqTitle ?? (locale === "ar" ? "إجابات عن أسئلتك" : "Answers to common questions")}</h2>
              </div>
            </div>
            <div className="faq-list">
              {page.faqs.map((faq) => (
                <details className="faq-item" key={faq.question}>
                  <summary>{faq.question}<ChevronDown size={18} aria-hidden="true" /></summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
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
        <section className={`content-section section-muted${pageKey === "booking" ? " booking-form-section" : ""}`}>
          <div className="container form-container">
            <InquiryForm locale={locale} kind={page.action} />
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
