import { Photo, type PhotoProps } from "@/components/shared/Photo";
import { ImageManager } from "@/lib/images/server";

type ManagedPhotoProps = Omit<PhotoProps, "src" | "sources" | "alt"> & {
  slot: string;
  alt?: string;
};

export async function ManagedPhoto({
  slot,
  alt,
  className = "",
  fill = true,
  width,
  height,
  sizes,
  priority = false,
}: ManagedPhotoProps) {
  const resolved = await ImageManager.resolve(slot);

  return (
    <Photo
      sources={resolved.sources}
      alt={alt ?? resolved.alt}
      className={className}
      fill={fill}
      width={width}
      height={height}
      sizes={sizes}
      priority={priority}
    />
  );
}