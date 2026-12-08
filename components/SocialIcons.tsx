"use client";

import type { Locale } from "@/lib/content";
import type { ReactNode } from "react";
import {
  getNumberTrackValue,
  trackNumberLead,
  type ClickLocation,
  type Department,
  type NumberTrackChannel,
  type PhoneNumber,
} from "@/utils/analytics";

type SocialLink = {
  label: string;
  href: string;
  icon: ReactNode;
  phoneNumber?: PhoneNumber;
  channel?: NumberTrackChannel;
  department?: Department;
  location?: ClickLocation;
};

const socialLinks: SocialLink[] = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/targettransportcompanyksa",
    icon: (
      <svg viewBox="0 0 24 24" width="25" height="25" fill="currentColor" aria-hidden="true">
        <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073c0 6.02 4.388 11.02 10.125 11.927v-8.437H7.078v-3.49h3.047V9.41c0-3.03 1.792-4.71 4.533-4.71 1.312 0 2.686.236 2.686.236v2.976h-1.513c-1.491 0-1.956.93-1.956 1.886v2.264h3.328l-.532 3.49h-2.796V24C19.612 23.093 24 18.093 24 12.073Z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/target-transport-company/",
    icon: (
      <svg viewBox="0 0 24 24" width="25" height="25" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.602 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.203 24 24 23.227 24 22.271V1.729C24 .774 23.203 0 22.225 0Z" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@targettransportcompanysa",
    icon: (
      <svg viewBox="0 0 24 24" width="25" height="25" fill="currentColor" aria-hidden="true">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.92-.02.08 1.53.63 3.04 1.74 4.1 1.11 1.12 2.69 1.64 4.2 1.81v4.01c-1.41-.05-2.84-.34-4.14-.95-.57-.26-1.1-.6-1.62-.93-.01 2.92.01 5.84-.02 8.76-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.06-2.02-1.23-3.43-3.48-3.65-5.83-.02-.5-.03-1-.01-1.5.19-2.05 1.2-4.02 2.79-5.34 1.8-1.53 4.32-2.26 6.66-1.82.02 1.47-.04 2.93-.04 4.4-1.56-.5-3.38-.36-4.5.91-.81.85-1.13 2.1-.87 3.24.21 1.15 1.08 2.16 2.19 2.53.92.32 1.96.23 2.81-.24 1.12-.63 1.78-1.91 1.82-3.18.02-5.35-.01-10.69.06-16.04Z" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    href: `https://wa.me/966574302057?text=${encodeURIComponent(
      "Hello, I am coming from the website for enquiries."
    )}`,
    phoneNumber: "0574302057",
    channel: "whatsapp",
    department: "Personal_Support",
    location: "social_icons",
    icon: (
      <svg viewBox="0 0 24 24" width="25" height="25" fill="currentColor" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.198.297-.767.966-.94 1.164-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.496.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.273.297-1.04 1.016-1.04 2.478 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.693.626.711.226 1.359.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347ZM12.051 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.863 9.863 0 0 1-1.511-5.26c.002-5.45 4.436-9.884 9.888-9.884a9.83 9.83 0 0 1 7.006 2.907 9.825 9.825 0 0 1 2.898 7.011c-.002 5.45-4.436 9.884-9.888 9.884ZM20.464 3.488A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.946L.057 24l6.304-1.654a11.882 11.882 0 0 0 5.684 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.479-8.413Z" />
      </svg>
    ),
  },
  {
    label: "Call",
    href: "tel:0574302057",
    phoneNumber: "0574302057",
    channel: "call",
    department: "Personal_Support",
    location: "social_icons",
    icon: (
      <svg viewBox="0 0 24 24" width="25" height="25" fill="currentColor" aria-hidden="true">
        <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.56 3.58.56.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.19 2.46.56 3.58a1 1 0 0 1-.25 1.01l-2.19 2.2Z" />
      </svg>
    ),
  },
];

export function SocialIcons({
  locale,
  includeContactActions = true,
}: {
  locale: Locale;
  includeContactActions?: boolean;
}) {
  const links = includeContactActions
    ? socialLinks
    : socialLinks.filter((link) => !link.phoneNumber);

  return (
    <nav className="footer-socials" aria-label={locale === "ar" ? "تابعنا" : "Follow us"}>
      {links.map(({ label, icon, href, phoneNumber, channel, department, location }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          data-track={phoneNumber && channel
            ? getNumberTrackValue(phoneNumber, channel)
            : undefined}
          onClick={phoneNumber && channel && department && location
            ? () => {
                const trackValue = getNumberTrackValue(phoneNumber, channel);
                if (trackValue) {
                  window.dataLayer = window.dataLayer || [];
                  window.dataLayer.push({ event: trackValue });
                }
                trackNumberLead(phoneNumber, channel, department, location);
              }
            : undefined}
        >
          {icon}
        </a>
      ))}
    </nav>
  );
}