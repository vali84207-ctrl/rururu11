import { TourImagePanel } from "@/components/tours/TourImagePanel";
import type { TourGalleryItem } from "@/types/tour";

type TourGalleryProps = {
  items: TourGalleryItem[];
};

export function TourGallery({ items }: TourGalleryProps) {
  return (
    <section>
      <p className="mb-3 font-sans text-[0.7rem] font-medium uppercase tracking-[0.25em] text-terracotta">
        On the road
      </p>
      <h2 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] leading-tight text-ink">
        Gallery
      </h2>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <TourImagePanel
            key={item.id}
            variant={item.variant}
            label={item.alt}
            className={`aspect-[4/3] ${
              index === 0 ? "sm:col-span-2 sm:row-span-1 sm:aspect-[2/1]" : ""
            }`}
          />
        ))}
      </div>
    </section>
  );
}