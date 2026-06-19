import Link from "next/link";
import { ManagedPhoto } from "@/components/shared/ManagedPhoto";
import { tourHeroSlot } from "@/lib/images";
import type { Tour } from "@/types";

type TourCardProps = {
  tour: Tour;
};

const difficultyLabels: Record<Tour["difficulty"], string> = {
  gentle: "Gentle pace",
  moderate: "Moderate",
  adventurous: "Adventurous",
};

export async function TourCard({ tour }: TourCardProps) {
  return (
    <article className="group flex flex-col border border-border bg-cream transition-colors hover:border-terracotta/40">
      <ManagedPhoto
        slot={tourHeroSlot(tour.slug)}
        alt={tour.imageAlt}
        className="aspect-[16/10]"
        sizes="(max-width: 768px) 100vw, 33vw"
      />
      <div className="flex flex-1 flex-col p-6 md:p-8">
        <div className="mb-3 flex items-center gap-3 font-sans text-xs uppercase tracking-[0.15em] text-ink-muted">
          <span>
            {tour.duration.days} days · {tour.duration.nights} nights
          </span>
          <span aria-hidden>·</span>
          <span>{difficultyLabels[tour.difficulty]}</span>
        </div>

        <h3 className="font-display text-xl leading-snug text-ink transition-colors group-hover:text-terracotta">
          <Link href={`/tours/${tour.slug}`}>{tour.title}</Link>
        </h3>
        <p className="mt-1 font-sans text-sm text-terracotta">{tour.subtitle}</p>
        <p className="mt-4 flex-1 font-sans text-sm leading-relaxed text-ink-muted">
          {tour.summary}
        </p>

        <Link
          href={`/tours/${tour.slug}`}
          className="mt-6 inline-flex items-center gap-2 font-sans text-sm font-medium text-terracotta transition-colors hover:text-terracotta-deep"
        >
          View itinerary
          <span aria-hidden>→</span>
        </Link>
      </div>
    </article>
  );
}