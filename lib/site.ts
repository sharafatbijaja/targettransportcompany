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

export const whatsappNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ?? "";
