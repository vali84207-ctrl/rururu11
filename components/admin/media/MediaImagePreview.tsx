"use client";

import { useEffect, useState } from "react";
import { AdminButton } from "@/components/admin/shared/AdminButton";

type MediaImagePreviewProps = {
  sources: string[];
  alt: string;
  className?: string;
  previewUrl?: string | null;
  cacheKey?: string | number;
  onUploadClick?: () => void;
  uploadLabel?: string;
  showUploadWhenEmpty?: boolean;
};

export function MediaImagePreview({
  sources,
  alt,
  className = "",
  previewUrl = null,
  cacheKey = 0,
  onUploadClick,
  uploadLabel = "Upload image",
  showUploadWhenEmpty = true,
}: MediaImagePreviewProps) {
  const [failed, setFailed] = useState(false);
  const localSource = sources.find((source) => source.startsWith("/"));

  const displaySrc =
    previewUrl ??
    (localSource ? `${localSource}${cacheKey ? `?v=${cacheKey}` : ""}` : null);

  useEffect(() => {
    setFailed(false);
  }, [displaySrc, cacheKey]);

  const showUpload = showUploadWhenEmpty && (!displaySrc || failed);

  if (showUpload) {
    return (
      <div
        className={`relative flex aspect-[4/3] flex-col items-center justify-center gap-3 border border-dashed border-[var(--admin-border)] bg-[var(--admin-bg)] px-4 text-center ${className}`}
      >
        <svg
          aria-hidden
          className="h-8 w-8 text-[var(--admin-muted)]/50"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
        <p className="font-sans text-xs text-[var(--admin-muted)]">No image yet</p>
        {onUploadClick && (
          <AdminButton variant="secondary" onClick={onUploadClick}>
            {uploadLabel}
          </AdminButton>
        )}
      </div>
    );
  }

  return (
    <div className={`relative aspect-[4/3] overflow-hidden bg-[var(--admin-bg)] ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={displaySrc ?? undefined}
        alt={alt}
        className="h-full w-full object-cover"
        onError={() => setFailed(true)}
      />
    </div>
  );
}