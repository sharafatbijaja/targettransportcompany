"use client";

import type { AnchorHTMLAttributes } from "react";
import {
  trackNumberLead,
  type ClickLocation,
  type ContactChannel,
  type Department,
  type NumberTrackValue,
  type PhoneNumber,
} from "@/utils/analytics";

type TrackedNumberLinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "onClick"
> & {
  "data-track"?: NumberTrackValue;
  phoneNumber: PhoneNumber;
  channel: ContactChannel;
  department: Department;
  location: ClickLocation;
};

export function TrackedNumberLink({
  phoneNumber,
  channel,
  department,
  location,
  "data-track": trackValue,
  ...anchorProps
}: TrackedNumberLinkProps) {
  return (
    <a
      {...anchorProps}
      data-track={trackValue}
      onClick={() => {
        if (trackValue) {
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({ event: trackValue });
        }
        trackNumberLead(phoneNumber, channel, department, location);
      }}
    />
  );
}
