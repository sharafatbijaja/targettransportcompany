import Link from "next/link";
import { Code2 } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { SocialIcons } from "@/components/SocialIcons";
import { getCopy, mainPageKeys, type Locale } from "@/lib/content";

export function Footer({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link className="wordmark wordmark-footer" href={`/${locale}`} aria-label={copy.ui.brand}>
            <BrandLogo />
          </Link>
          <p>{copy.ui.footerText}</p>
          <SocialIcons locale={locale} />
        </div>
        <nav className="footer-nav" aria-label={locale === "ar" ? "روابط الموقع" : "Site links"}>
          <strong>{locale === "ar" ? "استكشف" : "Explore"}</strong>
          <Link href={`/${locale}`}>{copy.ui.home}</Link>
          {mainPageKeys.map((key) => (
            <Link key={key} href={`/${locale}/${key}`}>{copy.ui.nav[key]}</Link>
          ))}
        </nav>
        <div className="footer-contact">
          <strong>{copy.ui.nav.contact}</strong>
          <Link href={`/${locale}/special-offers`}>{copy.ui.nav["special-offers"]}</Link>
          <Link href={`/${locale}/faqs`}>{copy.ui.nav.faqs}</Link>
          <Link href={`/${locale}/terms`}>{copy.ui.nav.terms}</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {copy.ui.brand}</span>
        <span className="footer-credit">
          {locale === "ar" ? "تم التطوير بـ" : "Made with"}
          <Code2 size={14} aria-label={locale === "ar" ? "برمجة" : "code"} />
          {locale === "ar" ? "بواسطة" : "by"}
          <a href="https://bijaja.vercel.app/" target="_blank" rel="noreferrer">Developer</a>
        </span>
      </div>
    </footer>
  );
}
