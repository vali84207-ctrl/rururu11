import { buildFilepath, listAllSlots } from "@/lib/images/slots";
import type { MediaAsset } from "@/types/media";

export function buildInitialMedia(): MediaAsset[] {
  return listAllSlots().map(({ key, definition }) => ({
    id: `media-${key.replace(/\./g, "-")}`,
    filename: definition.filename,
    filepath: buildFilepath(definition.category, definition.filename),
    alt: definition.alt,
    category: definition.category,
    uploadedAt: new Date(0).toISOString(),
    slotKey: key,
    externalUrl: null,
  }));
}