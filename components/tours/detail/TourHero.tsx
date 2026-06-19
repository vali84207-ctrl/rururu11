import Link from "next/link";
import { Container } from "@/components/shared/Container";
import { ManagedPhoto } from "@/components/shared/ManagedPhoto";
import { tourHeroSlot } from "@/lib/images";
import type { TourDetail } from "@/types/tour";

type TourHeroProps = {
  tour: TourDetail;
};

export async function TourHero({ tour }: TourHeroProps) {
  const facts = [
    { label: "Countries", value: tour.countries.join(" · ") },
    {
      label: "Duration",
      value: `${tour.duration.days} days · ${tour.duration.nights} nights`,
    },
    { label: "Season", value: tour.season },
    {
      label: "Group size",
      value: `${tour.groupSize.min}–${tour.groupSize.max} travelers`,
    },
    { label: "Price", value: tour.price.display },
  ];

  return (
    <section className="relative min-h-[70vh] overflow-hidden bg-ink md:min-h-[75vh]">
      <ManagedPhoto
        slot={tourHeroSlot(tour.slug)}
        alt={tour.imageAlt}
        className="absolute inset-0"
        priority
        sizes="100vw"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/30"
      />

      <Container className="relative flex min-h-[70vh] flex-col justify-end pb-10 pt-28 md:min-h-[75vh] md:pb-14">
        <Link
          href="/tours"
          className="mb-8 inline-flex items-center gap-2 font-sans text-xs tracking-wide text-sand/60 transition-colors hover:text-cream"
        >
          <span aria-hidden>←</span> All journeys
        </Link>

        <p className="mb-3 font-sans text-sm text-terracotta">{tour.subtitle}</p>
        <h1 className="max-w-4xl font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.05] text-cream">
          {tour.title}
        </h1>

        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 lg:grid-cols-5">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="font-sans text-[0.65rem] uppercase tracking-[0.15em] text-sand/50">
                {fact.label}
              </dt>
              <dd className="mt-1 font-sans text-sm font-medium text-cream">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href="#book"
            className="inline-flex items-center justify-center bg-terracotta px-8 py-4 font-sans text-sm font-medium tracking-wide text-cream transition-colors hover:bg-terracotta-deep"
          >
            Book this journey
          </a>
          <a
            href="#itinerary"
            className="inline-flex items-center gap-3 font-sans text-sm tracking-wide text-sand/70 transition-colors hover:text-cream"
          >
            <span className="h-px w-8 bg-sand/30" aria-hidden />
            View itinerary
          </a>
        </div>
      </Container>
    </section>
  );
}