import type { ImageSlotDefinition } from "@/types/media";

export const IMAGE_SLOTS = {
  HERO_DAWN: "hero.dawn",
  HERO_DESERT_DUSK: "hero.desert-dusk",
  HERO_BUILD_JOURNEY: "hero.build-your-journey",
  CULTURE_CULTURE: "culture.culture",
  CULTURE_LANDSCAPE: "culture.landscape",
  CULTURE_HISTORY: "culture.history",
  CULTURE_CRAFT: "culture.craft",
  CULTURE_CUISINE: "culture.cuisine",
} as const;

export type ImageSlotKey = (typeof IMAGE_SLOTS)[keyof typeof IMAGE_SLOTS] | string;

const slotRegistry: Record<string, ImageSlotDefinition> = {
  [IMAGE_SLOTS.HERO_DAWN]: {
    category: "hero",
    filename: "dawn.jpg",
    alt: "Silk Road at dawn — desert horizon with mountain silhouettes",
  },
  [IMAGE_SLOTS.HERO_DESERT_DUSK]: {
    category: "hero",
    filename: "desert-dusk.jpg",
    alt: "Desert caravan route at dusk",
  },
  [IMAGE_SLOTS.HERO_BUILD_JOURNEY]: {
    category: "hero",
    filename: "build-your-journey.jpg",
    alt: "Traveler planning a custom Silk Road route",
  },
  [IMAGE_SLOTS.CULTURE_CULTURE]: {
    category: "culture",
    filename: "culture.jpg",
    alt: "Pamiri homestay courtyard with tea service",
  },
  [IMAGE_SLOTS.CULTURE_LANDSCAPE]: {
    category: "culture",
    filename: "landscape.jpg",
    alt: "Pamir Highway winding through mountain pass",
  },
  [IMAGE_SLOTS.CULTURE_HISTORY]: {
    category: "culture",
    filename: "history.jpg",
    alt: "Registan Square madrasa tilework at dawn",
  },
  [IMAGE_SLOTS.CULTURE_CRAFT]: {
    category: "culture",
    filename: "craft.jpg",
    alt: "Silk weaving workshop in the Fergana Valley",
  },
  [IMAGE_SLOTS.CULTURE_CUISINE]: {
    category: "culture",
    filename: "cuisine.jpg",
    alt: "Traditional pilaf prepared over open fire",
  },
  "culture.registan-at-dawn": {
    category: "culture",
    filename: "registan-at-dawn.jpg",
    alt: "Empty Registan Square in early morning light",
  },
  "culture.pamiri-homestay": {
    category: "culture",
    filename: "pamiri-homestay.jpg",
    alt: "Traditional Pamiri house interior",
  },
  "culture.silk-workshop": {
    category: "culture",
    filename: "silk-workshop.jpg",
    alt: "Artisan weaving colorful atlas silk",
  },
  "countries.samarkand": {
    category: "countries",
    filename: "samarkand.jpg",
    alt: "Registan Square at sunrise, Samarkand",
  },
  "countries.bukhara": {
    category: "countries",
    filename: "bukhara.jpg",
    alt: "Historic center of Bukhara with Po-i-Kalyan minaret",
  },
  "countries.kashgar": {
    category: "countries",
    filename: "kashgar.jpg",
    alt: "Kashgar Old City alleyways",
  },
  "stories.dawn-at-registan": {
    category: "stories",
    filename: "dawn-at-registan.jpg",
    alt: "Dawn at the Registan, before the gates open",
  },
  "stories.kashgar-sunday-market": {
    category: "stories",
    filename: "kashgar-sunday-market.jpg",
    alt: "The last great Sunday market",
  },
  "stories.crossing-the-pamirs": {
    category: "stories",
    filename: "crossing-the-pamirs.jpg",
    alt: "Three days above the clouds",
  },
  "travelers.review-r1": {
    category: "travelers",
    filename: "review-r1.jpg",
    alt: "Traveler portrait — Sarah W.",
  },
  "travelers.review-r2": {
    category: "travelers",
    filename: "review-r2.jpg",
    alt: "Traveler portrait — James T.",
  },
  "travelers.review-r3": {
    category: "travelers",
    filename: "review-r3.jpg",
    alt: "Traveler portrait — Priya S.",
  },
};

const tourSlots: Record<string, ImageSlotDefinition> = {
  "tours.uzbekistan-essential.hero": {
    category: "tours",
    filename: "uzbekistan-essential-hero.jpg",
    alt: "Registan Square at sunrise, Samarkand",
  },
  "tours.pamir-highway.hero": {
    category: "tours",
    filename: "pamir-highway-hero.jpg",
    alt: "Pamir Highway above the clouds",
  },
  "tours.silk-road-crossing.hero": {
    category: "tours",
    filename: "silk-road-crossing-hero.jpg",
    alt: "Caravan route across the Silk Road corridor",
  },
};

const tourGallerySlots: Record<string, ImageSlotDefinition> = {
  "tours.uzbekistan-essential.gallery.g1": {
    category: "tours",
    filename: "uzbekistan-essential-gallery-g1.jpg",
    alt: "Registan Square tilework at dawn",
  },
  "tours.uzbekistan-essential.gallery.g2": {
    category: "tours",
    filename: "uzbekistan-essential-gallery-g2.jpg",
    alt: "Shah-i-Zinda necropolis corridor",
  },
  "tours.uzbekistan-essential.gallery.g3": {
    category: "tours",
    filename: "uzbekistan-essential-gallery-g3.jpg",
    alt: "Po-i-Kalyan minaret, Bukhara",
  },
  "tours.uzbekistan-essential.gallery.g4": {
    category: "tours",
    filename: "uzbekistan-essential-gallery-g4.jpg",
    alt: "Itchan Kala walls at sunset, Khiva",
  },
  "tours.uzbekistan-essential.gallery.g5": {
    category: "tours",
    filename: "uzbekistan-essential-gallery-g5.jpg",
    alt: "Siab Bazaar spices, Samarkand",
  },
  "tours.uzbekistan-essential.gallery.g6": {
    category: "tours",
    filename: "uzbekistan-essential-gallery-g6.jpg",
    alt: "Merchant house courtyard, Bukhara",
  },
  "tours.pamir-highway.gallery.g1": {
    category: "tours",
    filename: "pamir-highway-gallery-g1.jpg",
    alt: "Pamir Highway hairpin above Murghab",
  },
  "tours.pamir-highway.gallery.g2": {
    category: "tours",
    filename: "pamir-highway-gallery-g2.jpg",
    alt: "Karakul Lake reflection",
  },
  "tours.pamir-highway.gallery.g3": {
    category: "tours",
    filename: "pamir-highway-gallery-g3.jpg",
    alt: "Pamiri homestay interior",
  },
  "tours.pamir-highway.gallery.g4": {
    category: "tours",
    filename: "pamir-highway-gallery-g4.jpg",
    alt: "Wakhan Corridor panorama",
  },
  "tours.pamir-highway.gallery.g5": {
    category: "tours",
    filename: "pamir-highway-gallery-g5.jpg",
    alt: "Song-Kul yurt camp",
  },
  "tours.pamir-highway.gallery.g6": {
    category: "tours",
    filename: "pamir-highway-gallery-g6.jpg",
    alt: "Jayma Bazaar, Osh",
  },
  "tours.silk-road-crossing.gallery.g1": {
    category: "tours",
    filename: "silk-road-crossing-gallery-g1.jpg",
    alt: "Song-Kul yurt camp at dawn",
  },
  "tours.silk-road-crossing.gallery.g2": {
    category: "tours",
    filename: "silk-road-crossing-gallery-g2.jpg",
    alt: "Torugart Pass snow line",
  },
  "tours.silk-road-crossing.gallery.g3": {
    category: "tours",
    filename: "silk-road-crossing-gallery-g3.jpg",
    alt: "Kashgar Sunday livestock market",
  },
  "tours.silk-road-crossing.gallery.g4": {
    category: "tours",
    filename: "silk-road-crossing-gallery-g4.jpg",
    alt: "Atlas silk drying in Margilan",
  },
  "tours.silk-road-crossing.gallery.g5": {
    category: "tours",
    filename: "silk-road-crossing-gallery-g5.jpg",
    alt: "Registan Square, Samarkand",
  },
  "tours.silk-road-crossing.gallery.g6": {
    category: "tours",
    filename: "silk-road-crossing-gallery-g6.jpg",
    alt: "Khiva city walls at dusk",
  },
};

Object.assign(slotRegistry, tourSlots, tourGallerySlots);

export function tourHeroSlot(slug: string): string {
  return `tours.${slug}.hero`;
}

export function tourGallerySlot(slug: string, id: string): string {
  return `tours.${slug}.gallery.${id}`;
}

export function countrySlot(slug: string): string {
  return `countries.${slug}`;
}

export function storySlot(slug: string): string {
  return `stories.${slug}`;
}

export function experienceSlot(slug: string): string {
  return `culture.${slug}`;
}

export function getSlot(slotKey: string): ImageSlotDefinition {
  const slot = slotRegistry[slotKey];
  if (slot) return slot;

  const dynamic = parseDynamicSlot(slotKey);
  if (dynamic) return dynamic;

  throw new Error(`Unknown image slot: ${slotKey}`);
}

function parseDynamicSlot(slotKey: string): ImageSlotDefinition | null {
  const tourHero = slotKey.match(/^tours\.([a-z0-9-]+)\.hero$/);
  if (tourHero) {
    return {
      category: "tours",
      filename: `${tourHero[1]}-hero.jpg`,
      alt: "Tour hero image",
    };
  }

  const tourGallery = slotKey.match(/^tours\.([a-z0-9-]+)\.gallery\.(.+)$/);
  if (tourGallery) {
    return {
      category: "tours",
      filename: `${tourGallery[1]}-gallery-${tourGallery[2]}.jpg`,
      alt: "Tour gallery image",
    };
  }

  const country = slotKey.match(/^countries\.([a-z0-9-]+)$/);
  if (country) {
    return {
      category: "countries",
      filename: `${country[1]}.jpg`,
      alt: "Destination image",
    };
  }

  const story = slotKey.match(/^stories\.([a-z0-9-]+)$/);
  if (story) {
    return {
      category: "stories",
      filename: `${story[1]}.jpg`,
      alt: "Story image",
    };
  }

  const culture = slotKey.match(/^culture\.([a-z0-9-]+)$/);
  if (culture) {
    return {
      category: "culture",
      filename: `${culture[1]}.jpg`,
      alt: "Experience image",
    };
  }

  return null;
}

export function buildFilepath(category: string, filename: string): string {
  return `/images/${category}/${filename}`;
}

export function listAllSlots(): { key: string; definition: ImageSlotDefinition }[] {
  return Object.entries(slotRegistry).map(([key, definition]) => ({
    key,
    definition,
  }));
}

export function slotRegistryKeys(): string[] {
  return Object.keys(slotRegistry);
}