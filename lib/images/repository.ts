import type { MediaAsset } from "@/types/media";

/**
 * Supabase Storage adapter stub.
 * Replace implementations with bucket reads/writes when connecting Supabase.
 */
export type MediaStorageAdapter = {
  upload: (filepath: string, buffer: Buffer) => Promise<string>;
  remove: (filepath: string) => Promise<void>;
  getPublicUrl: (filepath: string) => string;
};

export const localMediaStorage: MediaStorageAdapter = {
  async upload(filepath) {
    return filepath;
  },
  async remove() {
    return;
  },
  getPublicUrl(filepath) {
    return filepath;
  },
};

export async function syncMediaToRemote(
  assets: MediaAsset[],
  adapter: MediaStorageAdapter = localMediaStorage
): Promise<void> {
  void assets;
  void adapter;
  // Future: batch sync local metadata + files to Supabase Storage
}