import { Photo } from "@/components/shared/Photo";

type ImagePanelProps = {
  sources: string[];
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

export function ImagePanel({
  sources,
  alt,
  className = "",
  priority = false,
  sizes,
}: ImagePanelProps) {
  return (
    <Photo
      sources={sources}
      alt={alt}
      className={className}
      fill
      priority={priority}
      sizes={sizes}
    />
  );
}