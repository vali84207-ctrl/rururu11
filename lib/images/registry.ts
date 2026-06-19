import { listAllSlots } from "@/lib/images/slots";
import type { MediaCategory } from "@/types/media";

export type ImageManifestEntry = {
  file: string;
  alt: string;
};

export function getImageManifest(): Record<MediaCategory, ImageManifestEntry[]> {
  const manifest: Record<MediaCategory, ImageManifestEntry[]> = {
    hero: [],
    tours: [],
    countries: [],
    culture: [],
    travelers: [],
    stories: [],
    gallery: [],
  };

  for (const { definition } of listAllSlots()) {
    manifest[definition.category].push({
      file: definition.filename,
      alt: definition.alt,
    });
  }

  return manifest;
}