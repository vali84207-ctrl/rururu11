import type { Destination, Experience, Story, Tour } from "@/types";

/**
 * Static seed data for the foundation phase.
 * Replace with Supabase queries when backend is connected.
 */

export const seedDestinations: Destination[] = [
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

export const seedTours: Tour[] = [
  {
    id: "1",
    slug: "uzbekistan-essential",
    title: "Uzbekistan Essential",
    subtitle: "Samarkand · Bukhara · Khiva",
    destinationSlugs: ["samarkand", "bukhara"],
    duration: { days: 12, nights: 11 },
    difficulty: "gentle",
    summary:
      "The classic introduction — high-speed rail between cities, guided mornings at monuments, and afternoons free to wander the mahallas.",
    imageAlt: "Tilework detail at Shah-i-Zinda, Samarkand",
  },
  {
    id: "2",
    slug: "pamir-highway",
    title: "The Pamir Highway",
    subtitle: "Dushanbe to Osh via the Roof of the World",
    destinationSlugs: ["kashgar"],
    duration: { days: 14, nights: 13 },
    difficulty: "adventurous",
    summary:
      "Overland through Tajikistan's Gorno-Badakhshan — homestays, border crossings, and some of the highest paved roads on earth.",
    imageAlt: "Pamir Highway winding through mountain pass",
  },
];

export const seedExperiences: Experience[] = [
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

export const seedStories: Story[] = [
  {
    id: "1",
    slug: "dawn-at-registan",
    title: "Dawn at the Registan, before the gates open",
    excerpt:
      "Samarkand at 5 AM is a different city — empty squares, call to prayer echoing off turquoise domes.",
    author: "Silk Road Journeys",
    publishedAt: "2026-03-15",
    readTimeMinutes: 6,
    imageAlt: "Registan Square at dawn",
  },
  {
    id: "2",
    slug: "kashgar-sunday-market",
    title: "The last great Sunday market",
    excerpt:
      "Uyghur traders, Kyrgyz horsemen, and Pakistani merchants still gather the way they have for centuries.",
    author: "Silk Road Journeys",
    publishedAt: "2026-02-28",
    readTimeMinutes: 8,
    imageAlt: "Kashgar Sunday livestock market",
  },
];