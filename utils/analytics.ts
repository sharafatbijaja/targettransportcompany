export type PhoneNumber =
  | "0540328480"
  | "0564927110"
  | "0504828229"
  | "0574302057";

export type NumberTrackValue =
  | "call_khanjee"
  | "whatsapp_khanjee"
  | "call_waleed"
  | "whatsapp_waleed"
  | "call_office"
  | "whatsapp_office"
  | "call_sharafat"
  | "whatsapp_sharafat";

export type ContactChannel = "call" | "whatsapp" | "number_click";
export type NumberTrackChannel = "call" | "whatsapp";
export type Department = "CEO" | "Operations" | "Bookings" | "Personal_Support";
export type ClickLocation = "contact_page" | "social_icons" | "other";

export function getNumberTrackValue(
  phoneNumber: string,
  channel: NumberTrackChannel,
): NumberTrackValue | undefined {
  switch (phoneNumber) {
    case "0540328480":
      return channel === "call" ? "call_khanjee" : "whatsapp_khanjee";
    case "0564927110":
      return channel === "call" ? "call_waleed" : "whatsapp_waleed";
    case "0504828229":
      return channel === "call" ? "call_office" : "whatsapp_office";
    case "0574302057":
      return channel === "call" ? "call_sharafat" : "whatsapp_sharafat";
    default:
      return undefined;
  }
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function trackNumberLead(
  phoneNumber: PhoneNumber,
  channel: ContactChannel,
  department: Department,
  location: ClickLocation,
) {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "number_lead",
    phone_number: phoneNumber,
    contact_channel: channel,
    department,
    click_location: location,
  });
}
