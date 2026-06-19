"use client";

import { useEffect, useRef, useState } from "react";
import { AdminButton } from "@/components/admin/shared/AdminButton";
import { MediaImagePreview } from "@/components/admin/media/MediaImagePreview";
import { useObjectUrl } from "@/lib/admin/use-object-url";
import { validateImageFile } from "@/lib/images/validation";

type ImageDropzoneProps = {
  sources: string[];
  alt: string;
  cacheKey?: number;
  disabled?: boolean;
  compact?: boolean;
  onFileSelected: (file: File) => void;
};

export function ImageDropzone({
  sources,
  alt,
  cacheKey = 0,
  disabled = false,
  compact = false,
  onFileSelected,
}: ImageDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const previewUrl = useObjectUrl(pendingFile);

  useEffect(() => {
    if (cacheKey) setPendingFile(null);
  }, [cacheKey]);

  const handleFile = (file: File | null | undefined) => {
    if (!file || disabled) return;

    const validation = validateImageFile(file);
    if (!validation.valid) {
      setError(validation.error);
      return;
    }

    setError(null);
    setPendingFile(file);
    onFileSelected(file);
  };

  const hasImage = Boolean(previewUrl || sources.length > 0);

  return (
    <div className="space-y-2">
      <div
        onDragOver={(event) => {
          event.preventDefault();
          if (!disabled) setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setIsDragging(false);
          handleFile(event.dataTransfer.files[0]);
        }}
        className={`relative overflow-hidden rounded border-2 transition-colors ${
          isDragging
            ? "border-[var(--admin-accent)]"
            : "border-transparent"
        }`}
      >
        <MediaImagePreview
          sources={sources}
          alt={alt}
          previewUrl={previewUrl}
          cacheKey={cacheKey}
          onUploadClick={() => inputRef.current?.click()}
          className={compact ? "aspect-[16/10]" : "aspect-[4/3]"}
        />

        {hasImage && !disabled && (
          <div className="absolute inset-x-0 bottom-0 flex justify-end gap-2 bg-gradient-to-t from-black/50 to-transparent p-3">
            <AdminButton
              variant="secondary"
              onClick={() => inputRef.current?.click()}
            >
              Replace
            </AdminButton>
          </div>
        )}
      </div>

      {!hasImage && !disabled && (
        <p className="font-sans text-[0.65rem] text-[var(--admin-muted)]">
          Drag and drop an image, or use Upload image.
        </p>
      )}

      {error && (
        <p className="font-sans text-xs text-red-600">{error}</p>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(event) => {
          handleFile(event.target.files?.[0]);
          event.target.value = "";
        }}
      />
    </div>
  );
}