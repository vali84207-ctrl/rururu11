import Link from "next/link";
import { TourImagePanel } from "@/components/tours/TourImagePanel";
import { ImageManager } from "@/lib/images/server";
import { tourHeroSlot } from "@/lib/images";
import type { TourListItem } from "@/types/tour";

type SimilarJourneysProps = {
  tours: TourListItem[];
};

export async function SimilarJourneys({ tours }: SimilarJourneysProps) {
  if (tours.length === 0) return null;

  const resolvedTours = await Promise.all(
    tours.map(async (tour) => ({
      tour,
      image: await ImageManager.resolve(tourHeroSlot(tour.slug)),
    }))
  );

  return (
    <section className="border-t border-border-subtle bg-parchment py-[clamp(4rem,10vw,7rem)]">
      <div className="mx-auto max-w-[var(--container-max)] px-5 sm:px-8 lg:px-12">
        <p className="mb-3 font-sans text-[0.7rem] font-medium uppercase tracking-[0.25em] text-terracotta">
          More routes
        </p>
        <h2 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] leading-tight text-ink">
          Similar journeys
        </h2>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {resolvedTours.map(({ tour, image }) => (
            <article
              key={tour.slug}
              className="group flex flex-col overflow-hidden border border-border bg-cream"
            >
              <TourImagePanel
                sources={image.sources}
                alt={tour.title}
                className="aspect-[16/10]"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="flex flex-1 flex-col p-6">
                <p className="font-sans text-xs uppercase tracking-[0.15em] text-ink-muted">
                  {tour.duration.days} days · {tour.countries.join(" · ")}
                </p>
                <h3 className="mt-2 font-display text-xl text-ink transition-colors group-hover:text-terracotta">
                  <Link href={`/tours/${tour.slug}`}>{tour.title}</Link>
                </h3>
                <p className="mt-1 font-sans text-sm text-terracotta">
                  {tour.subtitle}
                </p>
                <p className="mt-3 flex-1 font-sans text-sm leading-relaxed text-ink-muted">
                  {tour.summary}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-sans text-sm font-medium text-ink">
                    {tour.price.display}
                  </span>
                  <Link
                    href={`/tours/${tour.slug}`}
                    className="font-sans text-sm font-medium text-terracotta transition-colors hover:text-terracotta-deep"
                  >
                    View →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}