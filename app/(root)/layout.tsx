import type { Metadata } from "next";
import { GoogleTagManager } from "@/components/GoogleTagManager";
import { siteImageUrl, siteUrl } from "@/lib/site";
import "../globals.css";

export const metadata: Metadata = {
  title: "Target Transport Company KSA",
  description: "Transportation information and inquiries for Target Transport Company KSA.",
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

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <GoogleTagManager />
      </head>
      <body>{children}</body>
    </html>
  );
}
