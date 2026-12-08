"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Monitor, Moon, Sun, X } from "lucide-react";
import { useRef, useState, useSyncExternalStore } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { getCopy, type Locale } from "@/lib/content";
import { getIndustryService, industryServiceSlugs } from "@/lib/industry-services";
import { fleetDetailKeys } from "@/lib/seo";
import { serviceCities } from "@/lib/service-areas";
import { getFleetVehicle } from "@/lib/vehicles";

type Theme = "light" | "dark" | "system";
type DropdownId = "services" | "fleet" | "service-areas";

type NavigationLink = {
  href: string;
  label: string;
};

type NavigationItem =
  | ({ kind: "link" } & NavigationLink & { exact?: boolean })
  | {
      kind: "dropdown";
      id: DropdownId;
      href: string;
      label: string;
      items: NavigationLink[];
    };

function subscribeToNothing() {
  return () => {};
}

function setTheme(theme: Theme) {
  const resolved =
    theme === "system"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
      : theme;
  document.documentElement.dataset.theme = resolved;
  try {
    localStorage.setItem("target-theme", theme);
  } catch {
    document.documentElement.dataset.theme = resolved;
  }
  window.dispatchEvent(new Event("target-theme-change"));
}

function getTheme(): Theme {
  try {
    const storedTheme = localStorage.getItem("target-theme");
    return storedTheme === "light" || storedTheme === "dark" || storedTheme === "system"
      ? storedTheme
      : "system";
  } catch {
    return "system";
  }
}

function subscribeToTheme(onChange: () => void) {
  const systemPreference = window.matchMedia("(prefers-color-scheme: dark)");
  const update = () => {
    onChange();
    if (getTheme() === "system") {
      document.documentElement.dataset.theme = systemPreference.matches ? "dark" : "light";
    }
  };
  window.addEventListener("target-theme-change", update);
  window.addEventListener("storage", update);
  systemPreference.addEventListener("change", update);
  return () => {
    window.removeEventListener("target-theme-change", update);
    window.removeEventListener("storage", update);
    systemPreference.removeEventListener("change", update);
  };
}

function normalizePathname(pathname: string | null) {
  if (!pathname) return "";
  const normalized = pathname.replace(/\/+$/, "");
  return normalized || "/";
}

export function SiteHeader({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);
  const pathname = usePathname();
  const hasHydrated = useSyncExternalStore(subscribeToNothing, () => true, () => false);
  const currentPath = hasHydrated ? normalizePathname(pathname) : "";
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownId | null>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const dropdownTriggerRefs = useRef<Record<DropdownId, HTMLButtonElement | null>>({
    services: null,
    fleet: null,
    "service-areas": null,
  });
  const theme = useSyncExternalStore<Theme>(
    subscribeToTheme,
    getTheme,
    (): Theme => "system",
  );

  const otherLocale = locale === "en" ? "ar" : "en";
  const otherPath = currentPath
    ? currentPath.replace(/^\/(en|ar)(?=\/|$)/, `/${otherLocale}`)
    : `/${otherLocale}`;
  const featuredCitySlugs = [
    "riyadh",
    "dammam",
    "jeddah",
    "makkah",
    "madinah",
    "jubail",
    "al-khobar",
    "yanbu",
    "neom-sharma",
    "tabuk",
  ];
  const featuredCities = serviceCities.filter((city) =>
    featuredCitySlugs.includes(city.slug),
  );

  const navigationItems: NavigationItem[] = [
    { kind: "link", href: `/${locale}`, label: copy.ui.home, exact: true },
    { kind: "link", href: `/${locale}/about`, label: copy.ui.nav.about },
    {
      kind: "dropdown",
      id: "services",
      href: `/${locale}/services`,
      label: copy.ui.nav.services,
      items: [
        {
          href: `/${locale}/services`,
          label: locale === "ar" ? "نظرة عامة على الخدمات" : "Services Overview",
        },
        ...industryServiceSlugs.map((slug) => ({
          href: `/${locale}/services/${slug}`,
          label: getIndustryService(slug).name[locale],
        })),
      ],
    },
    {
      kind: "dropdown",
      id: "fleet",
      href: `/${locale}/fleet`,
      label: copy.ui.nav.fleet,
      items: [
        {
          href: `/${locale}/fleet`,
          label: locale === "ar" ? "نظرة عامة على الأسطول" : "Fleet Overview",
        },
        ...fleetDetailKeys.map((key) => ({
          href: `/${locale}/fleet/${key}`,
          label: getFleetVehicle(locale, key).name,
        })),
      ],
    },
    {
      kind: "dropdown",
      id: "service-areas",
      href: `/${locale}/service-areas`,
      label: locale === "ar" ? "مناطق الخدمة" : "Service Areas",
      items: [
        {
          href: `/${locale}/service-areas`,
          label: locale === "ar" ? "مركز مناطق الخدمة" : "All Service Areas Hub",
        },
        ...featuredCities.map((city) => ({
          href: `/${locale}/service-areas/${city.slug}`,
          label: city.name[locale],
        })),
        {
          href: `/${locale}/service-areas`,
          label: locale === "ar" ? "عرض جميع المدن العشرين" : "View All 20 Cities",
        },
      ],
    },
    {
      kind: "link",
      href: `/${locale}/special-offers`,
      label: copy.ui.nav["special-offers"],
    },
  ];

  function closeNavigation() {
    setMenuOpen(false);
    setOpenDropdown(null);
  }

  function cycleTheme() {
    const nextTheme: Theme =
      theme === "system" ? "light" : theme === "light" ? "dark" : "system";
    setTheme(nextTheme);
  }

  const ThemeIcon = theme === "light" ? Sun : theme === "dark" ? Moon : Monitor;

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        if (openDropdown) dropdownTriggerRefs.current[openDropdown]?.focus();
        else if (menuOpen) menuToggleRef.current?.focus();
        closeNavigation();
      }}
    >
      <div className="header-inner">
        <Link className="wordmark" href={`/${locale}`} aria-label={copy.ui.brand}>
          <BrandLogo />
        </Link>

        <button
          ref={menuToggleRef}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? copy.ui.menuClose : copy.ui.menuOpen}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav
          id="primary-navigation"
          className={`primary-navigation${menuOpen ? " is-open" : ""}`}
          aria-label={locale === "ar" ? "التنقل الرئيسي" : "Main navigation"}
        >
          {navigationItems.map((item) => {
            if (item.kind === "link") {
              const normalizedHref = normalizePathname(item.href);
              const isCurrent =
                currentPath === normalizedHref ||
                (!item.exact && currentPath.startsWith(`${normalizedHref}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isCurrent ? "page" : undefined}
                  onClick={closeNavigation}
                >
                  {item.label}
                </Link>
              );
            }

            const isOpen = openDropdown === item.id;
            const sectionPath = normalizePathname(item.href);
            const isCurrent =
              currentPath === sectionPath || currentPath.startsWith(`${sectionPath}/`);
            const panelId = `primary-dropdown-${item.id}`;

            return (
              <div
                key={item.id}
                className={`nav-dropdown${isOpen ? " is-open" : ""}`}
                onMouseEnter={() => {
                  if (!window.matchMedia("(max-width: 1080px)").matches) {
                    setOpenDropdown(item.id);
                  }
                }}
                onMouseLeave={() => {
                  if (!window.matchMedia("(max-width: 1080px)").matches) {
                    setOpenDropdown(null);
                  }
                }}
                onBlur={(event) => {
                  const nextTarget = event.relatedTarget;
                  if (
                    !(nextTarget instanceof Node) ||
                    !event.currentTarget.contains(nextTarget)
                  ) {
                    setOpenDropdown(null);
                  }
                }}
              >
                <button
                  ref={(element) => {
                    dropdownTriggerRefs.current[item.id] = element;
                  }}
                  className="nav-dropdown-trigger"
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  aria-haspopup="true"
                  aria-current={isCurrent ? "page" : undefined}
                  onClick={() => {
                    if (window.matchMedia("(max-width: 1080px)").matches) {
                      setOpenDropdown((active) =>
                        active === item.id ? null : item.id,
                      );
                    } else {
                      setOpenDropdown(item.id);
                    }
                  }}
                  onKeyDown={(event) => {
                    if (event.key !== "ArrowDown") return;
                    event.preventDefault();
                    setOpenDropdown(item.id);
                    requestAnimationFrame(() => {
                      document.querySelector<HTMLDivElement>(`#${panelId} a`)?.focus();
                    });
                  }}
                >
                  {item.label}
                  <ChevronDown size={14} aria-hidden="true" />
                </button>
                <div
                  id={panelId}
                  className="nav-dropdown-panel"
                  hidden={!isOpen}
                  aria-label={item.label}
                >
                  {item.items.map((link, index) => {
                    const normalizedHref = normalizePathname(link.href);
                    const isLinkCurrent = currentPath === normalizedHref;
                    return (
                      <Link
                        key={`${link.href}-${index}`}
                        href={link.href}
                        aria-current={isLinkCurrent ? "page" : undefined}
                        onClick={closeNavigation}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>

        <div className="header-tools">
          <Link
            className="language-switch"
            href={otherPath}
            hrefLang={otherLocale}
            aria-label={`${copy.ui.language}: ${otherLocale.toUpperCase()}`}
          >
            {otherLocale.toUpperCase()}
          </Link>
          <button
            className="theme-toggle"
            type="button"
            onClick={cycleTheme}
            aria-label={`${copy.ui.theme}: ${copy.ui.themeNames[theme]}`}
            title={`${copy.ui.theme}: ${copy.ui.themeNames[theme]}`}
          >
            <ThemeIcon size={18} aria-hidden="true" />
            <span className="theme-label">{copy.ui.themeNames[theme]}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
