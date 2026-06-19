import { getState } from "@/lib/domain/store";

export function listGalleryItems() {
  return [...getState().gallery].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
}