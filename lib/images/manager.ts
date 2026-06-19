import { getMediaBySlot } from "@/lib/domain/services/media";
import { buildFilepath, getSlot } from "@/lib/images/slots";
import type { ResolvedImage } from "@/types/media";

export async function resolveImage(slotKey: string): Promise<ResolvedImage> {
  const { localFileExists } = await import("@/lib/images/storage");
  const slot = getSlot(slotKey);
  const canonicalPath = buildFilepath(slot.category, slot.filename);
  const media = getMediaBySlot(slotKey);
  const alt = media?.alt ?? slot.alt;

  const sources: string[] = [];
  const seen = new Set<string>();

  const pushSource = (source: string | null | undefined) => {
    if (!source || seen.has(source)) return;
    seen.add(source);
    sources.push(source);
  };

  if (localFileExists(canonicalPath)) {
    pushSource(canonicalPath);
  }

  if (
    media?.filepath &&
    media.filepath !== canonicalPath &&
    localFileExists(media.filepath)
  ) {
    pushSource(media.filepath);
  } else if (
    media?.uploadedAt &&
    media.uploadedAt !== new Date(0).toISOString() &&
    media.filepath &&
    localFileExists(media.filepath)
  ) {
    pushSource(media.filepath);
  }

  if (media?.externalUrl) {
    pushSource(media.externalUrl);
  }

  return {
    slot: slotKey,
    alt,
    sources,
    canonicalPath,
  };
}

export async function resolveMany(
  slotKeys: string[]
): Promise<Record<string, ResolvedImage>> {
  const entries = await Promise.all(
    slotKeys.map(async (key) => [key, await resolveImage(key)] as const)
  );
  return Object.fromEntries(entries);
}

export const ImageManager = {
  resolve: resolveImage,
  resolveMany,
  localFileExists: async (filepath: string) => {
    const { localFileExists } = await import("@/lib/images/storage");
    return localFileExists(filepath);
  },
  buildFilepath,
  getSlot,
};