import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FloatingActions } from "@/components/FloatingActions";
import { Footer } from "@/components/Footer";
import { GoogleTagManager } from "@/components/GoogleTagManager";
import { JsonLd } from "@/components/JsonLd";
import { SiteHeader } from "@/components/SiteHeader";
import { ThemeInitScript } from "@/components/ThemeInitScript";
import { isLocale, locales } from "@/lib/content";
import { siteImageUrl, siteUrl } from "@/lib/site";
import { createBusinessEntityGraph } from "@/lib/seo";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Target Transport Company KSA",
  description: "Transportation information and inquiries for Target Transport Company KSA.",
  robots: { index: true, follow: true },
  openGraph: {
    title: "Target Transport Company KSA",
    description: "Transportation information and inquiries for Target Transport Company KSA.",
    url: siteUrl,
    siteName: "Target Transport Company KSA",
    locale: "en_US",
    type: "website",
    images: [siteImageUrl],
  },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} suppressHydrationWarning data-scroll-behavior="smooth">
      <body>
        <ThemeInitScript />
        <JsonLd data={createBusinessEntityGraph(locale)} />
        <SiteHeader locale={locale} />
        {children}
        <Footer locale={locale} />
        <FloatingActions locale={locale} />
        <GoogleTagManager />
      </body>
    </html>
  );
}
