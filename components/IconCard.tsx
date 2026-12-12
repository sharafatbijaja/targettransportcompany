import {
  Accessibility,
  ArrowUpRight,
  BadgeCheck,
  BadgePercent,
  Box,
  Briefcase,
  BriefcaseBusiness,
  Building2,
  Bus,
  BusFront,
  CalendarCheck2,
  CalendarDays,
  CarFront,
  CheckCircle,
  CircleCheck,
  Clipboard,
  ClipboardList,
  Clock,
  ContactRound,
  Eye,
  Compass,
  FileCheck2,
  Factory,
  Fuel,
  GraduationCap,
  HardHat,
  Handshake,
  HeartPulse,
  HeartHandshake,
  Hotel,
  Landmark,
  ListChecks,
  ListPlus,
  Luggage,
  Mail,
  MapPin,
  MapPinned,
  MessagesSquare,
  NotebookText,
  Phone,
  Plane,
  PlaneTakeoff,
  Route,
  Scan,
  ShieldCheck,
  Target,
  Users,
  UsersRound,
  UserCheck,
  Van,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const icons: Record<string, LucideIcon> = {
  accessibility: Accessibility,
  "badge-check": BadgeCheck,
  "badge-percent": BadgePercent,
  box: Box,
  briefcase: Briefcase,
  "briefcase-business": BriefcaseBusiness,
  "building-2": Building2,
  bus: Bus,
  "bus-front": BusFront,
  "calendar-check-2": CalendarCheck2,
  "calendar-days": CalendarDays,
  "car-front": CarFront,
  "check-circle": CheckCircle,
  "circle-check": CircleCheck,
  clipboard: Clipboard,
  "clipboard-list": ClipboardList,
  "contact-round": ContactRound,
  eye: Eye,
  compass: Compass,
  "file-check-2": FileCheck2,
  clock: Clock,
  factory: Factory,
  fuel: Fuel,
  "graduation-cap": GraduationCap,
  "hard-hat": HardHat,
  handshake: Handshake,
  "heart-pulse": HeartPulse,
  "heart-handshake": HeartHandshake,
  hotel: Hotel,
  landmark: Landmark,
  "list-checks": ListChecks,
  "list-plus": ListPlus,
  luggage: Luggage,
  mail: Mail,
  "map-pin": MapPin,
  "map-pinned": MapPinned,
  "messages-square": MessagesSquare,
  "notebook-text": NotebookText,
  phone: Phone,
  plane: Plane,
  "plane-takeoff": PlaneTakeoff,
  route: Route,
  scan: Scan,
  "shield-check": ShieldCheck,
  target: Target,
  users: Users,
  "users-round": UsersRound,
  "user-check": UserCheck,
  van: Van,
};

export function IconCard({
  title,
  description,
  icon,
  link,
  detailsLink,
  artwork,
}: {
  title: string;
  description: string;
  icon: string;
  link?: { href: string; label: string };
  detailsLink?: { href: string; label: string };
  artwork?: { src: string; alt: string };
}) {
  const Icon = icons[icon] ?? ArrowUpRight;
  const links = (
    <>
      {link && <Link className="text-link" href={link.href}>{link.label}<ArrowUpRight size={15} aria-hidden="true" /></Link>}
      {detailsLink && <Link className="text-link" href={detailsLink.href}>{detailsLink.label}<ArrowUpRight size={15} aria-hidden="true" /></Link>}
    </>
  );

  return (
    <article className={`info-card${artwork ? " info-card-with-artwork" : ""}`}>
      {artwork ? (
        <div className="service-card-artwork-frame">
          <Image
            className="service-card-artwork"
            src={artwork.src}
            alt={artwork.alt}
            width={1500}
            height={1061}
            sizes="(max-width: 600px) calc(100vw - 72px), (max-width: 900px) 44vw, 29vw"
            unoptimized
          />
          <span className="card-icon service-card-overlay-icon" aria-hidden="true">
            <Icon size={21} />
          </span>
        </div>
      ) : (
        <span className="card-icon" aria-hidden="true"><Icon size={21} /></span>
      )}
      {artwork ? (
        <div className="service-card-content">
          <h3>{title}</h3>
          <p>{description}</p>
          <div className="service-card-artwork-links">{links}</div>
        </div>
      ) : (
        <>
          <h3>{title}</h3>
          <p>{description}</p>
          {links}
        </>
      )}
    </article>
  );
}
