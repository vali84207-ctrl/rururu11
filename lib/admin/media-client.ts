import type { MediaCategory } from "@/types/media";

type MediaResponse = { success: boolean; message: string; id?: string };

export async function uploadMediaFile(input: {
  file: File;
  category: MediaCategory;
  alt?: string;
  slotKey?: string;
  replaceId?: string;
}): Promise<MediaResponse> {
  const formData = new FormData();
  formData.set("file", input.file);
  formData.set("category", input.category);
  formData.set("alt", input.alt ?? "");
  if (input.slotKey) formData.set("slotKey", input.slotKey);
  if (input.replaceId) formData.set("replaceId", input.replaceId);

  const response = await fetch("/api/admin/media", {
    method: "POST",
    body: formData,
  });

  return response.json();
}

export async function deleteMediaFile(id: string): Promise<MediaResponse> {
  const response = await fetch(`/api/admin/media?id=${encodeURIComponent(id)}`, {
    method: "DELETE",
  });

  return response.json();
}

export async function updateMediaAltText(
  id: string,
  alt: string
): Promise<MediaResponse> {
  const response = await fetch("/api/admin/media", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, alt }),
  });

  return response.json();
}