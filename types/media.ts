export type MediaCategory =
  | "hero"
  | "tours"
  | "countries"
  | "culture"
  | "travelers"
  | "stories"
  | "gallery";

export type MediaAsset = {
  id: string;
  filename: string;
  filepath: string;
  alt: string;
  category: MediaCategory;
  uploadedAt: string;
  slotKey?: string;
  externalUrl?: string | null;
};

export type ImageSlotDefinition = {
  category: MediaCategory;
  filename: string;
  alt: string;
};

export type ResolvedImage = {
  slot: string;
  alt: string;
  sources: string[];
  canonicalPath: string;
};

export type MediaUploadInput = {
  category: MediaCategory;
  alt: string;
  slotKey?: string;
  externalUrl?: string;
};

export type MediaValidationResult =
  | { valid: true }
  | { valid: false; error: string };