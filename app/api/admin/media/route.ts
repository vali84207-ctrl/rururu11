import {
  createGalleryMediaAsset,
  deleteMediaAsset,
  getMediaById,
  hydrateMediaFromDisk,
  updateMediaAlt,
  upsertMediaForSlot,
} from "@/lib/domain/services/media";
import { buildFilepath, getSlot } from "@/lib/images/slots";
import {
  deleteLocalImage,
  ensureCategoryDir,
  writeLocalImage,
} from "@/lib/images/storage";
import { sanitizeFilename, validateImageFile } from "@/lib/images/validation";
import type { MediaCategory } from "@/types/media";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

function revalidateMediaSurfaces() {
  revalidatePath("/");
  revalidatePath("/tours");
  revalidatePath("/tours/[slug]", "page");
  revalidatePath("/destinations");
  revalidatePath("/stories");
  revalidatePath("/admin/media");
  revalidatePath("/admin/gallery");
}

function extensionFromMime(type: string): string {
  if (type === "image/png") return "png";
  if (type === "image/webp") return "webp";
  return "jpg";
}

export async function POST(request: Request) {
  await hydrateMediaFromDisk();

  const formData = await request.formData();
  const file = formData.get("file");
  const category = formData.get("category") as MediaCategory;
  const alt = (formData.get("alt") as string) ?? "";
  const slotKey = (formData.get("slotKey") as string) || undefined;
  const replaceId = (formData.get("replaceId") as string) || undefined;

  if (!(file instanceof File)) {
    return NextResponse.json({ success: false, message: "No file provided." }, { status: 400 });
  }

  const validation = validateImageFile(file);
  if (!validation.valid) {
    return NextResponse.json({ success: false, message: validation.error }, { status: 400 });
  }

  try {
    const buffer = Buffer.from(await file.arrayBuffer());

    let filename: string;
    let filepath: string;
    let resolvedCategory = category;
    let resolvedSlotKey = slotKey;

    if (replaceId) {
      const existing = getMediaById(replaceId);
      if (!existing) {
        return NextResponse.json(
          { success: false, message: "Media record not found." },
          { status: 404 }
        );
      }
      resolvedCategory = existing.category;
      resolvedSlotKey = existing.slotKey;
      filename = existing.filename;
      filepath = existing.filepath;
    } else if (resolvedSlotKey) {
      const slot = getSlot(resolvedSlotKey);
      filename = slot.filename;
      resolvedCategory = slot.category;
      filepath = buildFilepath(slot.category, slot.filename);
    } else {
      const ext = extensionFromMime(file.type);
      filename = `${Date.now()}-${sanitizeFilename(file.name.replace(/\.[^.]+$/, ""))}.${ext}`;
      resolvedCategory = category || "gallery";
      ensureCategoryDir(resolvedCategory);
      filepath = buildFilepath(resolvedCategory, filename);
    }

    await writeLocalImage(filepath, buffer);

    let assetId: string;

    if (resolvedSlotKey) {
      const asset = upsertMediaForSlot(resolvedSlotKey, {
        filename,
        filepath,
        alt: alt || getMediaById(replaceId ?? "")?.alt || "",
        category: resolvedCategory,
        externalUrl: null,
      });
      assetId = asset.id;
    } else {
      const asset = createGalleryMediaAsset({
        filename,
        filepath,
        alt,
      });
      assetId = asset.id;
    }

    revalidateMediaSurfaces();

    return NextResponse.json({
      success: true,
      message: replaceId ? "Image replaced successfully." : "Image uploaded successfully.",
      id: assetId,
      filepath,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upload failed.";
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  await hydrateMediaFromDisk();

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ success: false, message: "Missing media id." }, { status: 400 });
  }

  const existing = getMediaById(id);
  if (!existing) {
    return NextResponse.json({ success: false, message: "Media record not found." }, { status: 404 });
  }

  try {
    await deleteLocalImage(existing.filepath);
    deleteMediaAsset(id);
    revalidateMediaSurfaces();
    return NextResponse.json({ success: true, message: "Image deleted." });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Delete failed.";
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  await hydrateMediaFromDisk();

  const body = (await request.json()) as { id?: string; alt?: string };
  if (!body.id || !body.alt) {
    return NextResponse.json({ success: false, message: "Missing id or alt." }, { status: 400 });
  }

  const updated = updateMediaAlt(body.id, body.alt);
  if (!updated) {
    return NextResponse.json({ success: false, message: "Media record not found." }, { status: 404 });
  }

  revalidateMediaSurfaces();
  return NextResponse.json({ success: true, message: "Alt text updated." });
}