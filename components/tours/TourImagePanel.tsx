import { Photo } from "@/components/shared/Photo";

type TourImagePanelProps = {
  sources: string[];
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

export function TourImagePanel({
  sources,
  alt,
  className = "",
  priority = false,
  sizes,
}: TourImagePanelProps) {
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