import { getState, updateState } from "@/lib/domain/store";
import { buildFilepath, getSlot, listAllSlots } from "@/lib/images/slots";
import type { MediaAsset, MediaCategory } from "@/types/media";

const UNSET_UPLOAD_DATE = new Date(0).toISOString();

export async function hydrateMediaFromDisk(): Promise<void> {
  const { loadPersistedMedia } = await import(
    "@/lib/domain/repository/media-persistence"
  );
  const persisted = loadPersistedMedia();
  if (persisted.length === 0) return;

  updateState((state) => ({
    ...state,
    media: mergeMediaRecords(state.media, persisted),
  }));
}

function mergeMediaRecords(
  defaults: MediaAsset[],
  persisted: MediaAsset[]
): MediaAsset[] {
  const map = new Map(defaults.map((item) => [item.id, item]));

  for (const item of persisted) {
    map.set(item.id, item);
  }

  return [...map.values()];
}

async function persistMedia(media: MediaAsset[]): Promise<void> {
  const { persistMediaMetadata } = await import(
    "@/lib/domain/repository/media-persistence"
  );
  persistMediaMetadata(media);
}

export function listMediaAssets(): MediaAsset[] {
  return [...getState().media].sort((a, b) =>
    b.uploadedAt.localeCompare(a.uploadedAt)
  );
}

export function getMediaById(id: string): MediaAsset | null {
  return getState().media.find((item) => item.id === id) ?? null;
}

export function getMediaBySlot(slotKey: string): MediaAsset | null {
  return getState().media.find((item) => item.slotKey === slotKey) ?? null;
}

export function listMediaByCategory(category: MediaCategory): MediaAsset[] {
  return listMediaAssets().filter((item) => item.category === category);
}

export type MediaSlotStatus = {
  slotKey: string;
  filename: string;
  filepath: string;
  alt: string;
  category: MediaCategory;
  hasLocalFile: boolean;
  hasUpload: boolean;
  hasExternal: boolean;
  mediaId: string | null;
};

export async function listMediaSlotStatuses(): Promise<MediaSlotStatus[]> {
  const { localFileExists } = await import("@/lib/images/storage");

  return listAllSlots().map(({ key, definition }) => {
    const media = getMediaBySlot(key);
    const filepath = buildFilepath(definition.category, definition.filename);

    return {
      slotKey: key,
      filename: definition.filename,
      filepath,
      alt: media?.alt ?? definition.alt,
      category: definition.category,
      hasLocalFile: localFileExists(filepath),
      hasUpload: Boolean(
        media?.uploadedAt && media.uploadedAt !== UNSET_UPLOAD_DATE
      ),
      hasExternal: Boolean(media?.externalUrl),
      mediaId: media?.id ?? null,
    };
  });
}

export function upsertMediaAsset(asset: MediaAsset): MediaAsset {
  updateState((state) => {
    const index = state.media.findIndex((item) => item.id === asset.id);
    const media = [...state.media];
    if (index >= 0) {
      media[index] = asset;
    } else {
      media.push(asset);
    }
    void persistMedia(media);
    return { ...state, media };
  });
  return asset;
}

export function upsertMediaForSlot(
  slotKey: string,
  data: {
    filename: string;
    filepath: string;
    alt: string;
    category: MediaCategory;
    externalUrl?: string | null;
  }
): MediaAsset {
  const existing = getMediaBySlot(slotKey);
  const slot = getSlot(slotKey);
  const now = new Date().toISOString();

  const asset: MediaAsset = {
    id: existing?.id ?? `media-${slotKey.replace(/\./g, "-")}`,
    filename: data.filename,
    filepath: data.filepath,
    alt: data.alt || slot.alt,
    category: data.category,
    uploadedAt: now,
    slotKey,
    externalUrl: data.externalUrl ?? existing?.externalUrl ?? null,
  };

  return upsertMediaAsset(asset);
}

export function createGalleryMediaAsset(data: {
  filename: string;
  filepath: string;
  alt: string;
}): MediaAsset {
  const asset: MediaAsset = {
    id: `media-gallery-${Date.now()}`,
    filename: data.filename,
    filepath: data.filepath,
    alt: data.alt,
    category: "gallery",
    uploadedAt: new Date().toISOString(),
    externalUrl: null,
  };

  return upsertMediaAsset(asset);
}

export function updateMediaAlt(id: string, alt: string): MediaAsset | null {
  const existing = getMediaById(id);
  if (!existing) return null;

  return upsertMediaAsset({ ...existing, alt });
}

export function updateMediaAssetExternalUrl(
  id: string,
  externalUrl: string | null
): MediaAsset | null {
  const existing = getMediaById(id);
  if (!existing) return null;

  return upsertMediaAsset({ ...existing, externalUrl });
}

export function deleteMediaAsset(id: string): boolean {
  let removed = false;

  updateState((state) => {
    const media = state.media.filter((item) => {
      if (item.id === id) {
        removed = true;
        return false;
      }
      return true;
    });

    if (removed) {
      void persistMedia(media);
      return { ...state, media };
    }

    return state;
  });

  return removed;
}