import type { MediaValidationResult } from "@/types/media";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
]);

export function validateImageFile(file: File): MediaValidationResult {
  if (!file || file.size === 0) {
    return { valid: false, error: "No file provided." };
  }

  if (file.size > MAX_FILE_SIZE) {
    return { valid: false, error: "Image must be under 10 MB." };
  }

  if (!ALLOWED_TYPES.has(file.type)) {
    return {
      valid: false,
      error: "Only JPG, PNG, and WebP images are supported.",
    };
  }

  return { valid: true };
}

export function sanitizeFilename(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9.-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}