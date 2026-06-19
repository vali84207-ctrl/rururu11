"use client";

import { useRef, useState, useTransition } from "react";
import { ImageDropzone } from "@/components/admin/media/ImageDropzone";
import { MediaImagePreview } from "@/components/admin/media/MediaImagePreview";
import { AdminButton } from "@/components/admin/shared/AdminButton";
import { AdminCard } from "@/components/admin/shared/AdminCard";
import {
  deleteMediaFile,
  updateMediaAltText,
  uploadMediaFile,
} from "@/lib/admin/media-client";
import type { MediaAsset } from "@/types/media";

type MediaCardProps = {
  asset: MediaAsset;
  sources: string[];
  statusLabel: string;
  onUpdated?: () => void;
};

export function MediaCard({
  asset,
  sources,
  statusLabel,
  onUpdated,
}: MediaCardProps) {
  const replaceRef = useRef<HTMLInputElement>(null);
  const [alt, setAlt] = useState(asset.alt);
  const [cacheKey, setCacheKey] = useState(0);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const localSources = sources.filter((source) => source.startsWith("/"));
  const hasImage = localSources.length > 0;

  const upload = (file: File) => {
    startTransition(async () => {
      const result = await uploadMediaFile({
        file,
        category: asset.category,
        alt,
        slotKey: asset.slotKey,
        replaceId: asset.id,
      });
      setMessage(result.message);
      if (result.success) {
        setCacheKey(Date.now());
        onUpdated?.();
      }
    });
  };

  const handleDelete = () => {
    startTransition(async () => {
      const result = await deleteMediaFile(asset.id);
      setMessage(result.message);
      if (result.success) {
        setCacheKey(Date.now());
        onUpdated?.();
      }
    });
  };

  const handleAltSave = () => {
    startTransition(async () => {
      const result = await updateMediaAltText(asset.id, alt);
      setMessage(result.message);
      if (result.success) onUpdated?.();
    });
  };

  return (
    <>
      <AdminCard padding={false} className="overflow-hidden">
        <ImageDropzone
          sources={localSources}
          alt={asset.alt}
          cacheKey={cacheKey}
          disabled={isPending}
          onFileSelected={upload}
        />

        <div className="space-y-3 p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-sans text-sm font-medium text-[var(--admin-text)]">
                {asset.filename}
              </p>
              <p className="mt-1 font-sans text-xs text-[var(--admin-muted)]">
                {asset.category} · {statusLabel}
              </p>
            </div>
            <span className="rounded bg-[var(--admin-bg)] px-2 py-1 font-sans text-[0.65rem] uppercase tracking-[0.1em] text-[var(--admin-muted)]">
              {asset.slotKey ? "Slot" : "Upload"}
            </span>
          </div>

          <label className="block">
            <span className="mb-1 block font-sans text-xs text-[var(--admin-muted)]">
              Alt text
            </span>
            <input
              value={alt}
              onChange={(event) => setAlt(event.target.value)}
              className="w-full rounded border border-[var(--admin-border)] bg-[var(--admin-surface)] px-3 py-2 font-sans text-sm text-[var(--admin-text)]"
            />
          </label>

          <p className="font-sans text-[0.65rem] text-[var(--admin-muted)]">
            {asset.filepath}
          </p>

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
              onClick={() => replaceRef.current?.click()}
              disabled={isPending}
            >
              {hasImage ? "Replace" : "Upload image"}
            </AdminButton>
            <AdminButton
              variant="secondary"
              onClick={handleAltSave}
              disabled={isPending}
            >
              Save alt
            </AdminButton>
            {hasImage && (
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
        ref={replaceRef}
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
              sources={localSources}
              alt={asset.alt}
              cacheKey={cacheKey}
              showUploadWhenEmpty={false}
              className="aspect-[16/10]"
            />
            <div className="space-y-2 p-4">
              <p className="font-sans text-sm text-[var(--admin-text)]">{asset.alt}</p>
              <p className="font-sans text-xs text-[var(--admin-muted)]">
                Uploaded {new Date(asset.uploadedAt).toLocaleString()}
              </p>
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