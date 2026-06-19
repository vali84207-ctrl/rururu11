"use client";

import { useRef, useState, useTransition } from "react";
import { AdminButton } from "@/components/admin/shared/AdminButton";
import { uploadMediaFile } from "@/lib/admin/media-client";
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
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const uploadFile = (file: File | null | undefined) => {
    if (!file) return;

    startTransition(async () => {
      const result = await uploadMediaFile({
        file,
        category,
        alt,
        slotKey,
      });
      setMessage(result.message);
      if (result.success) onComplete?.();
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
        className={`flex min-h-36 cursor-pointer flex-col items-center justify-center rounded border-2 border-dashed px-6 py-8 text-center transition-colors ${
          isDragging
            ? "border-[var(--admin-accent)] bg-[var(--admin-bg)]"
            : "border-[var(--admin-border)] hover:border-[var(--admin-accent)]/50"
        }`}
      >
        <p className="font-sans text-sm text-[var(--admin-text)]">
          Drop an image here or click to browse
        </p>
        <p className="mt-2 font-sans text-xs text-[var(--admin-muted)]">
          JPG, PNG, or WebP · max 10 MB
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(event) => uploadFile(event.target.files?.[0])}
        />
      </div>

      <div className="flex items-center gap-3">
        <AdminButton
          variant="secondary"
          onClick={() => inputRef.current?.click()}
          disabled={isPending}
        >
          {isPending ? "Uploading…" : "Choose file"}
        </AdminButton>
        {slotKey && (
          <span className="font-sans text-xs text-[var(--admin-muted)]">
            Slot: {slotKey}
          </span>
        )}
      </div>

      {message && (
        <p className="font-sans text-xs text-[var(--admin-muted)]">{message}</p>
      )}
    </div>
  );
}