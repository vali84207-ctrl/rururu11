"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

export type PhotoProps = {
  sources?: string[];
  src?: string;
  alt: string;
  className?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
};

function PhotoFallback({ alt, className = "" }: { alt: string; className?: string }) {
  return (
    <div
      className={`relative overflow-hidden bg-parchment ${className}`}
      role="img"
      aria-label={alt}
    >
      <div className="absolute inset-0 animate-pulse bg-sand/30" aria-hidden />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-4 text-center">
        <svg
          aria-hidden
          className="h-6 w-6 text-ink-muted/30"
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
        <span className="font-sans text-[0.6rem] uppercase tracking-[0.2em] text-ink-muted/50">
          Photo pending
        </span>
      </div>
    </div>
  );
}

function isExternalSource(source: string): boolean {
  return source.startsWith("http://") || source.startsWith("https://");
}

export function Photo({
  sources,
  src,
  alt,
  className = "",
  fill = true,
  width,
  height,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
}: PhotoProps) {
  const allSources = useMemo(
    () => sources ?? (src ? [src] : []),
    [sources, src]
  );

  const [sourceIndex, setSourceIndex] = useState(0);
  const [status, setStatus] = useState<"loading" | "loaded" | "exhausted">(
    "loading"
  );

  const currentSrc = allSources[sourceIndex];

  useEffect(() => {
    setSourceIndex(0);
    setStatus(allSources.length > 0 ? "loading" : "exhausted");
  }, [allSources]);

  if (!currentSrc || status === "exhausted") {
    return <PhotoFallback alt={alt} className={className} />;
  }

  const handleError = () => {
    if (sourceIndex < allSources.length - 1) {
      setSourceIndex((index) => index + 1);
      setStatus("loading");
      return;
    }
    setStatus("exhausted");
  };

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {status === "loading" && (
        <div className="absolute inset-0 z-10 animate-pulse bg-sand/25" aria-hidden />
      )}
      <Image
        key={currentSrc}
        src={currentSrc}
        alt={alt}
        fill={fill}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        sizes={sizes}
        priority={priority}
        unoptimized={isExternalSource(currentSrc)}
        className={`object-cover transition-opacity duration-500 ${
          status === "loaded" ? "opacity-100" : "opacity-0"
        }`}
        onLoad={() => setStatus("loaded")}
        onError={handleError}
      />
    </div>
  );
}