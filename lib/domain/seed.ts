import {
  adminBookings,
  adminCalendar,
  adminCountries,
  adminGallery,
  adminMessages,
  adminSettings,
  adminStories,
  adminTravelers,
} from "@/lib/admin/data";
import { buildInitialMedia } from "@/lib/domain/media-seed";
import { tourDetails } from "@/lib/tours/data";
import type { Destination, Experience } from "@/types";
import type { DomainDestination, DomainState, DomainTour, TimelineEntry } from "@/lib/domain/types";

const pullQuotes: Record<string, string> = {
  "uzbekistan-essential":
    "The first trip that makes people cancel their return flight and book another week.",
  "pamir-highway":
    "You will remember the homestay in Murghab more than any monument.",
  "silk-road-crossing": "Three countries. One road. Zero regrets.",
};

const tourMeta: Record<
  string,
  { status: DomainTour["status"]; isFeatured: boolean; createdAt: string; updatedAt: string }
> = {
  "uzbekistan-essential": {
    status: "published",
    isFeatured: true,
    createdAt: "2025-01-15T10:00:00Z",
    updatedAt: "2026-03-01T14:30:00Z",
  },
  "pamir-highway": {
    status: "published",
    isFeatured: true,
    createdAt: "2025-02-10T10:00:00Z",
    updatedAt: "2026-02-20T09:00:00Z",
  },
  "silk-road-crossing": {
    status: "draft",
    isFeatured: true,
    createdAt: "2025-06-01T10:00:00Z",
    updatedAt: "2026-01-10T11:00:00Z",
  },
};

const initialTimeline: TimelineEntry[] = [
  {
    id: "tl-1",
    countryId: "c-4",
    era: "200 BCE",
    place: "Chang'an",
    modern: "Xi'an, China",
    story:
      "The Han Dynasty opens the western frontier. Silk leaves China for the first time as diplomatic gift — and never stops moving.",
    order: 1,
  },
  {
    id: "tl-2",
    countryId: "c-4",
    era: "1st century",
    place: "Dunhuang",
    modern: "Gansu, China",
    story:
      "Buddhist monks carve caves into desert cliffs. Merchants rest here between the Chinese heartland and the Taklamakan's emptiness.",
    order: 2,
  },
  {
    id: "tl-3",
    countryId: "c-4",
    era: "8th century",
    place: "Kashgar",
    modern: "Xinjiang, China",
    story:
      "The Sunday bazaar becomes the last great trading crossroads before the Pamirs. Cultures meet here and refuse to separate.",
    order: 3,
  },
  {
    id: "tl-4",
    countryId: "c-1",
    era: "14th century",
    place: "Samarkand",
    modern: "Uzbekistan",
    story:
      "Timur builds an empire and a city to match. The Registan square is born — still the most arresting public space on earth.",
    order: 4,
  },
  {
    id: "tl-5",
    countryId: "c-5",
    era: "16th century",
    place: "Isfahan",
    modern: "Iran",
    story:
      "Safavid Persia makes Isfahan half the world. Caravanserais fill with merchants who have walked a thousand days to arrive.",
    order: 5,
  },
  {
    id: "tl-6",
    countryId: "c-1",
    era: "Today",
    place: "The full corridor",
    modern: "7,000 km · still traveled",
    story:
      "The empires are gone. The road is not. Traders, pilgrims, and travelers still cross the same passes — and the silence between cities still hums.",
    order: 6,
  },
];

const initialCorridor = [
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
];

function buildDomainTours(): DomainTour[] {
  return tourDetails.map((detail) => {
    const meta = tourMeta[detail.slug] ?? {
      status: "draft" as const,
      isFeatured: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return {
      ...detail,
      ...meta,
      pullQuote: pullQuotes[detail.slug] ?? detail.summary,
    };
  });
}

const initialDestinations: Destination[] = [
  {
    id: "1",
    slug: "samarkand",
    name: "Samarkand",
    region: "central-asia",
    tagline: "The crossroads of conquerors and scholars",
    description:
      "Timur's capital still commands the horizon — three madrasas framing a square that has stopped travelers in their tracks for six centuries.",
    imageAlt: "Registan Square at sunrise, Samarkand",
    highlights: ["Registan Square", "Shah-i-Zinda", "Bibi-Khanym Mosque"],
  },
  {
    id: "2",
    slug: "bukhara",
    name: "Bukhara",
    region: "central-asia",
    tagline: "A museum city that never closed",
    description:
      "More than 140 protected monuments in a walkable old town — trading domes, minarets, and the Ark fortress rising above it all.",
    imageAlt: "Historic center of Bukhara with Po-i-Kalyan minaret",
    highlights: ["Po-i-Kalyan", "Trading Domes", "Ark Fortress"],
  },
  {
    id: "3",
    slug: "kashgar",
    name: "Kashgar",
    region: "china",
    tagline: "Where China meets Central Asia",
    description:
      "The Sunday livestock market, the Id Kah Mosque, and the last major city before the Pamirs — Kashgar is where cultures collide.",
    imageAlt: "Kashgar Old City alleyways",
    highlights: ["Sunday Market", "Id Kah Mosque", "Old City"],
  },
];

const initialExperiences: Experience[] = [
  {
    id: "1",
    slug: "registan-at-dawn",
    title: "Registan at Dawn",
    category: "history",
    location: "Samarkand, Uzbekistan",
    description:
      "Enter before the crowds — watch light move across Ulugbek's astronomical madrasa as the city wakes.",
    imageAlt: "Empty Registan Square in early morning light",
  },
  {
    id: "2",
    slug: "pamiri-homestay",
    title: "Night in a Pamiri Home",
    category: "culture",
    location: "Wakhan Corridor, Tajikistan",
    description:
      "Sleep in a traditional Pamiri house, eat apricot-dried pilaf, and hear stories of life above 3,000 meters.",
    imageAlt: "Traditional Pamiri house interior",
  },
  {
    id: "3",
    slug: "silk-workshop",
    title: "Atlas Silk Weaving",
    category: "craft",
    location: "Margilan, Uzbekistan",
    description:
      "Watch ikat silk dyed and woven on looms that have run in the Fergana Valley for generations.",
    imageAlt: "Artisan weaving colorful atlas silk",
  },
];

function buildDestinations(): DomainDestination[] {
  return initialDestinations.map((dest) => {
    const countryName =
      dest.region === "china"
        ? "China"
        : dest.region === "central-asia"
          ? "Uzbekistan"
          : dest.region === "iran"
            ? "Iran"
            : "Central Asia";

    const code =
      countryName === "China"
        ? "CN"
        : countryName === "Iran"
          ? "IR"
          : "UZ";

    return {
      ...dest,
      countryName,
      countryCode: code,
    };
  });
}

export function createInitialState(): DomainState {
  return {
    tours: buildDomainTours(),
    bookings: structuredClone(adminBookings),
    travelers: structuredClone(adminTravelers),
    messages: structuredClone(adminMessages),
    calendar: structuredClone(adminCalendar),
    countries: structuredClone(adminCountries),
    timeline: structuredClone(initialTimeline),
    corridor: [...initialCorridor],
    stories: structuredClone(adminStories),
    gallery: structuredClone(adminGallery),
    media: buildInitialMedia(),
    destinations: buildDestinations(),
    experiences: structuredClone(initialExperiences),
    settings: structuredClone(adminSettings),
  };
}