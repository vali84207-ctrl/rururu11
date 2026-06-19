"use client";

import { useRef, useState, useTransition } from "react";
import { ImageDropzone } from "@/components/admin/media/ImageDropzone";
import { MediaImagePreview } from "@/components/admin/media/MediaImagePreview";
import { AdminButton } from "@/components/admin/shared/AdminButton";
import { AdminCard } from "@/components/admin/shared/AdminCard";
import {
  deleteMediaFile,
  uploadMediaFile,
} from "@/lib/admin/media-client";
import type { MediaSlotStatus } from "@/lib/domain/services/media";

type SlotMediaCardProps = {
  slot: MediaSlotStatus;
  sources: string[];
  onUpdated?: () => void;
};

export function SlotMediaCard({ slot, sources, onUpdated }: SlotMediaCardProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [cacheKey, setCacheKey] = useState(0);
  const [message, setMessage] = useState<string | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const upload = (file: File) => {
    startTransition(async () => {
      const result = await uploadMediaFile({
        file,
        category: slot.category,
        alt: slot.alt,
        slotKey: slot.slotKey,
        replaceId: slot.mediaId ?? undefined,
      });

      setMessage(result.message);
      if (result.success) {
        setCacheKey(Date.now());
        onUpdated?.();
      }
    });
  };

  const handleDelete = () => {
    if (!slot.mediaId) return;

    startTransition(async () => {
      const result = await deleteMediaFile(slot.mediaId!);
      setMessage(result.message);
      if (result.success) {
        setCacheKey(Date.now());
        onUpdated?.();
      }
    });
  };

  const hasImage = sources.length > 0;

  return (
    <>
      <AdminCard padding={false} className="overflow-hidden">
        <ImageDropzone
          sources={sources}
          alt={slot.alt}
          cacheKey={cacheKey}
          disabled={isPending}
          compact
          onFileSelected={upload}
        />

        <div className="space-y-3 p-4">
          <div>
            <p className="font-sans text-sm font-medium text-[var(--admin-text)]">
              {slot.slotKey}
            </p>
            <p className="mt-1 font-sans text-xs text-[var(--admin-muted)]">
              {slot.filepath}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="rounded bg-[var(--admin-bg)] px-2 py-1 font-sans text-[0.65rem] text-[var(--admin-muted)]">
              {slot.hasLocalFile || hasImage ? "File on disk" : "Awaiting upload"}
            </span>
            {slot.hasUpload && (
              <span className="rounded bg-[var(--admin-bg)] px-2 py-1 font-sans text-[0.65rem] text-[var(--admin-muted)]">
                Metadata saved
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {hasImage && (
              <AdminButton
                variant="secondary"
                onClick={() => setPreviewOpen(true)}
                disabled={isPending}
              >
                Preview
              </AdminButton>
            )}
            <AdminButton
              variant="secondary"
              onClick={() => inputRef.current?.click()}
              disabled={isPending}
            >
              {hasImage ? "Replace" : "Upload image"}
            </AdminButton>
            {slot.mediaId && hasImage && (
              <AdminButton
                variant="danger"
                onClick={handleDelete}
                disabled={isPending}
              >
                Delete
              </AdminButton>
            )}
          </div>

          {message && (
            <p className="font-sans text-xs text-[var(--admin-muted)]">{message}</p>
          )}
        </div>
      </AdminCard>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) upload(file);
          event.target.value = "";
        }}
      />

      {previewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6"
          onClick={() => setPreviewOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-4xl overflow-hidden rounded bg-[var(--admin-surface)]"
            onClick={(event) => event.stopPropagation()}
          >
            <MediaImagePreview
              sources={sources}
              alt={slot.alt}
              cacheKey={cacheKey}
              showUploadWhenEmpty={false}
              className="aspect-[16/10]"
            />
            <div className="space-y-2 p-4">
              <p className="font-sans text-sm text-[var(--admin-text)]">{slot.alt}</p>
              <AdminButton variant="secondary" onClick={() => setPreviewOpen(false)}>
                Close
              </AdminButton>
            </div>
          </div>
        </div>
      )}
    </>
  );
}