import { TourImagePanel } from "@/components/tours/TourImagePanel";
import { ImageManager } from "@/lib/images/server";
import type { TourGalleryItem } from "@/types/tour";

type TourGalleryProps = {
  items: TourGalleryItem[];
};

export async function TourGallery({ items }: TourGalleryProps) {
  const resolvedItems = await Promise.all(
    items.map(async (item) => ({
      item,
      image: await ImageManager.resolve(item.slotKey),
    }))
  );

  return (
    <section>
      <p className="mb-3 font-sans text-[0.7rem] font-medium uppercase tracking-[0.25em] text-terracotta">
        On the road
      </p>
      <h2 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] leading-tight text-ink">
        Gallery
      </h2>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {resolvedItems.map(({ item, image }, index) => (
          <TourImagePanel
            key={item.id}
            sources={image.sources}
            alt={item.alt}
            className={`aspect-[4/3] ${
              index === 0 ? "sm:col-span-2 sm:row-span-1 sm:aspect-[2/1]" : ""
            }`}
            sizes={
              index === 0
                ? "(max-width: 640px) 100vw, 66vw"
                : "(max-width: 640px) 100vw, 33vw"
            }
          />
        ))}
      </div>
    </section>
  );
}