export type PhoneNumber =
  | "0540328480"
  | "0564927110"
  | "0504828229"
  | "0574302057";

export type ContactChannel = "call" | "whatsapp" | "number_click";
export type Department = "CEO" | "Operations" | "Bookings" | "Personal_Support";
export type ClickLocation = "contact_page" | "social_icons" | "other";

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
