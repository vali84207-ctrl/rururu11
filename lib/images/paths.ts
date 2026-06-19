import {
  buildFilepath,
  countrySlot,
  experienceSlot,
  IMAGE_SLOTS,
  storySlot,
  tourGallerySlot,
  tourHeroSlot,
} from "@/lib/images/slots";

export const imagePaths = {
  hero: (name: string) => buildFilepath("hero", `${name}.jpg`),
  tourHero: (slug: string) => buildFilepath("tours", `${slug}-hero.jpg`),
  tourGallery: (slug: string, id: string) =>
    buildFilepath("tours", `${slug}-gallery-${id}.jpg`),
  country: (slug: string) => buildFilepath("countries", `${slug}.jpg`),
  culture: (slug: string) => buildFilepath("culture", `${slug}.jpg`),
  story: (slug: string) => buildFilepath("stories", `${slug}.jpg`),
  traveler: (id: string) => buildFilepath("travelers", `${id}.jpg`),
  experience: (slug: string) => buildFilepath("culture", `${slug}.jpg`),
} as const;

export const heroImages = {
  dawn: IMAGE_SLOTS.HERO_DAWN,
  desertDusk: IMAGE_SLOTS.HERO_DESERT_DUSK,
  buildJourney: IMAGE_SLOTS.HERO_BUILD_JOURNEY,
} as const;

export const cultureImages = {
  culture: IMAGE_SLOTS.CULTURE_CULTURE,
  landscape: IMAGE_SLOTS.CULTURE_LANDSCAPE,
  history: IMAGE_SLOTS.CULTURE_HISTORY,
  craft: IMAGE_SLOTS.CULTURE_CRAFT,
  cuisine: IMAGE_SLOTS.CULTURE_CUISINE,
} as const;

export {
  buildFilepath,
  countrySlot,
  experienceSlot,
  storySlot,
  tourGallerySlot,
  tourHeroSlot,
};