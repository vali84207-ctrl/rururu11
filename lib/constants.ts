import type { NavItem, SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "Silk Road Journeys",
  tagline: "Walk the routes that shaped the world",
  description:
    "Editorial travel experiences along the ancient Silk Road — from Samarkand to Kashgar, from desert caravanserais to mountain passes that merchants crossed for centuries.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://silkroadjourneys.com",
  locale: "en",
};

export const primaryNav: NavItem[] = [
  {
    label: "Destinations",
    href: "/destinations",
    description: "Cities, regions, and landscapes along the route",
  },
  {
    label: "Tours",
    href: "/tours",
    description: "Curated journeys with fixed itineraries",
  },
  {
    label: "Experiences",
    href: "/experiences",
    description: "Moments that define a Silk Road trip",
  },
  {
    label: "Stories",
    href: "/stories",
    description: "Dispatches from the road",
  },
];

export const secondaryNav: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const ctaNav: NavItem = {
  label: "Build Your Journey",
  href: "/build-your-journey",
  description: "Design a route tailored to how you travel",
};

export const footerNav = {
  explore: primaryNav,
  company: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Build Your Journey", href: "/build-your-journey" },
  ],
};

export const silkRoadCorridor = [
  "Xi'an",
  "Dunhuang",
  "Kashgar",
  "Samarkand",
  "Bukhara",
  "Merv",
  "Herat",
  "Isfahan",
  "Tabriz",
  "Constantinople",
] as const;