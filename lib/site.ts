const configuredSiteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.targettransportcompany.sa",
);

if (
  configuredSiteUrl.hostname === "targettransportcompany.sa" ||
  configuredSiteUrl.hostname === "www.targettransportcompany.sa"
) {
  configuredSiteUrl.protocol = "https:";
  configuredSiteUrl.hostname = "www.targettransportcompany.sa";
  configuredSiteUrl.port = "";
}

export const siteUrl = configuredSiteUrl.toString().replace(/\/+$/, "");
export const siteImageUrl = new URL(
  "/images/target-transport-company-img.jpeg",
  siteUrl,
).toString();

export const businessNap = {
  name: "Target Transport Company",
  address:
    "Office No. 74, Al-Jaffal Commercial Center, King Fahad Branch Road, Utaiqah, Riyadh, Saudi Arabia",
  streetAddress:
    "Office No. 74, Al-Jaffal Commercial Center, King Fahad Branch Road, Utaiqah",
  locality: "Riyadh",
  region: "Riyadh Province",
  country: "SA",
  phone: "+966540328480",
  email: "targettransportcompanyksa@gmail.com",
  contacts: [
    {
      label: { en: "CEO / Management", ar: "الرئيس التنفيذي / الإدارة" },
      number: "0540328480",
      contactType: "management",
    },
    {
      label: { en: "Operations & inquiries", ar: "العمليات والاستفسارات" },
      number: "0504828229",
      contactType: "customer support",
    },
    {
      label: {
        en: "Bookings, Rates & Client Deals",
        ar: "الحجوزات والأسعار واتفاقيات العملاء",
      },
      number: "0574302057",
      contactType: "sales",
    },
  ],
} as const;

export const whatsappNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ?? "";
