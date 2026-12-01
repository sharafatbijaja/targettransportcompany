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
  ...anchorProps
}: TrackedNumberLinkProps) {
  return (
    <a
      {...anchorProps}
      onClick={() => trackNumberLead(phoneNumber, channel, department, location)}
    />
  );
}
