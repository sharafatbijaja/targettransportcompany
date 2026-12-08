import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { SocialIcons } from "@/components/SocialIcons";
import { getCopy, type Locale } from "@/lib/content";
import { industryServiceSlugs, getIndustryService } from "@/lib/industry-services";
import { fleetDetailKeys } from "@/lib/seo";
import { getFleetVehicle } from "@/lib/vehicles";
import { serviceCities } from "@/lib/service-areas";

export function Footer({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);
  const corePages = [
    { href: `/${locale}`, label: copy.ui.home },
    ...(["about", "booking", "special-offers", "partners", "faqs", "contact", "terms"] as const)
      .map((key) => ({ href: `/${locale}/${key}`, label: copy.ui.nav[key] })),
  ];
  const featuredCitySlugs = [
    "riyadh",
    "dammam",
    "jeddah",
    "makkah",
    "madinah",
    "jubail",
    "neom-sharma",
    "yanbu",
    "al-khobar",
    "tabuk",
  ];
  const featuredCities = serviceCities.filter((city) =>
    featuredCitySlugs.includes(city.slug),
  );

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link className="wordmark wordmark-footer" href={`/${locale}`} aria-label={copy.ui.brand}>
            <BrandLogo />
          </Link>
          <p>{copy.ui.footerText}</p>
          <SocialIcons locale={locale} includeContactActions={false} />
        </div>
        <nav className="footer-links-grid" aria-label={locale === "ar" ? "روابط الموقع" : "Site links"}>
          <section className="footer-link-group">
            <strong>{locale === "ar" ? "الصفحات الأساسية" : "Core Pages"}</strong>
            {corePages.map((page) => (
              <Link key={page.href} href={page.href}>{page.label}</Link>
            ))}
          </section>
          <section className="footer-link-group">
            <strong>{locale === "ar" ? "الأسطول" : "Fleet Pages"}</strong>
            <Link href={`/${locale}/fleet`}>{copy.ui.nav.fleet}</Link>
            {fleetDetailKeys.map((key) => (
              <Link key={key} href={`/${locale}/fleet/${key}`}>
                {getFleetVehicle(locale, key).name}
              </Link>
            ))}
          </section>
          <section className="footer-link-group">
            <strong>{locale === "ar" ? "خدمات القطاعات" : "Industry Services"}</strong>
            {industryServiceSlugs.map((slug) => (
              <Link key={slug} href={`/${locale}/services/${slug}`}>
                {getIndustryService(slug).name[locale]}
              </Link>
            ))}
          </section>
          <section className="footer-link-group">
            <strong>{locale === "ar" ? "مناطق الخدمة" : "Service Areas"}</strong>
            <Link href={`/${locale}/service-areas`}>
              {locale === "ar" ? "مركز مناطق الخدمة" : "Service Areas Hub"}
            </Link>
            {featuredCities.map((city) => (
              <Link key={city.slug} href={`/${locale}/service-areas/${city.slug}`}>
                {city.name[locale]}
              </Link>
            ))}
            <Link href={`/${locale}/service-areas`}>
              {locale === "ar" ? "عرض جميع المدن العشرين" : "View All 20 Cities"}
            </Link>
          </section>
        </nav>
      </div>
      <div className="footer-bottom">
        <span>© {copy.ui.brand}</span>
        <span className="footer-credit">
          <span>
            SEO-AEO {locale === "ar" ? "بواسطة" : "by"}{" "}
            <a href="https://bijaja.vercel.app/" target="_blank" rel="noreferrer">Developer</a>
          </span>
        </span>
      </div>
    </footer>
  );
}
