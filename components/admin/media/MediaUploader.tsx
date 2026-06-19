"use client";

import { useRef, useState, useTransition } from "react";
import { AdminButton } from "@/components/admin/shared/AdminButton";
import { MediaImagePreview } from "@/components/admin/media/MediaImagePreview";
import { uploadMediaFile } from "@/lib/admin/media-client";
import { useObjectUrl } from "@/lib/admin/use-object-url";
import { validateImageFile } from "@/lib/images/validation";
import type { MediaCategory } from "@/types/media";

type MediaUploaderProps = {
  category: MediaCategory;
  slotKey?: string;
  alt?: string;
  onComplete?: () => void;
};

export function MediaUploader({
  category,
  slotKey,
  alt = "",
  onComplete,
}: MediaUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const previewUrl = useObjectUrl(pendingFile);

  const uploadFile = (file: File | null | undefined) => {
    if (!file) return;

    const validation = validateImageFile(file);
    if (!validation.valid) {
      setError(validation.error);
      return;
    }

    setError(null);
    setPendingFile(file);

    startTransition(async () => {
      const result = await uploadMediaFile({
        file,
        category,
        alt,
        slotKey,
      });
      setMessage(result.message);
      if (result.success) {
        setPendingFile(null);
        onComplete?.();
      }
    });
  };

  return (
    <div className="space-y-3">
      <div
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            inputRef.current?.click();
          }
        }}
        onClick={() => inputRef.current?.click()}
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setIsDragging(false);
          uploadFile(event.dataTransfer.files[0]);
        }}
        className={`overflow-hidden rounded border-2 border-dashed transition-colors ${
          isDragging
            ? "border-[var(--admin-accent)] bg-[var(--admin-bg)]"
            : "border-[var(--admin-border)] hover:border-[var(--admin-accent)]/50"
        }`}
      >
        {previewUrl ? (
          <MediaImagePreview
            sources={[]}
            alt={alt || "Upload preview"}
            previewUrl={previewUrl}
            showUploadWhenEmpty={false}
          />
        ) : (
          <div className="flex min-h-36 flex-col items-center justify-center px-6 py-8 text-center">
            <p className="font-sans text-sm text-[var(--admin-text)]">
              Drop an image here or click to browse
            </p>
            <p className="mt-2 font-sans text-xs text-[var(--admin-muted)]">
              JPG, PNG, or WebP · max 10 MB
            </p>
          </div>
        )}
      </div>

      <div className="flex items-center gap-3">
        <AdminButton
          variant="secondary"
          onClick={() => inputRef.current?.click()}
          disabled={isPending}
        >
          {isPending ? "Uploading…" : "Upload image"}
        </AdminButton>
        {slotKey && (
          <span className="font-sans text-xs text-[var(--admin-muted)]">
            Slot: {slotKey}
          </span>
        )}
      </div>

      {error && <p className="font-sans text-xs text-red-600">{error}</p>}
      {message && (
        <p className="font-sans text-xs text-[var(--admin-muted)]">{message}</p>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(event) => uploadFile(event.target.files?.[0])}
      />
    </div>
  );
}