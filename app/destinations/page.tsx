import { Container } from "@/components/shared/Container";
import { ManagedPhoto } from "@/components/shared/ManagedPhoto";
import { PageHeader } from "@/components/shared/PageHeader";
import { getActiveDestinations } from "@/lib/domain/public";
import { countrySlot } from "@/lib/images";
import { createPageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = createPageMetadata({
  title: "Destinations",
  description:
    "Explore cities and regions along the Silk Road — from Samarkand and Bukhara to Kashgar and beyond.",
  path: "/destinations",
});

export default async function DestinationsPage() {
  const destinations = await getActiveDestinations();

  return (
    <>
      <PageHeader
        eyebrow="The Route"
        title="Destinations along the corridor"
        description="Each city on the Silk Road earned its place through trade, conquest, and culture. These are the places worth slowing down for."
      />

      <section className="py-[var(--section-padding-y)]">
        <Container>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {destinations.map((destination) => (
              <article
                key={destination.id}
                className="group flex flex-col border border-border bg-cream"
              >
                <ManagedPhoto
                  slot={countrySlot(destination.slug)}
                  alt={destination.imageAlt}
                  className="aspect-[4/3]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="flex flex-1 flex-col p-6 md:p-8">
                  <p className="font-sans text-xs uppercase tracking-[0.15em] text-terracotta">
                    {destination.region.replace("-", " ")}
                  </p>
                  <h2 className="mt-2 font-display text-2xl text-ink transition-colors group-hover:text-terracotta">
                    <Link href={`/destinations/${destination.slug}`}>
                      {destination.name}
                    </Link>
                  </h2>
                  <p className="mt-1 font-sans text-sm italic text-ink-muted">
                    {destination.tagline}
                  </p>
                  <p className="mt-4 flex-1 font-sans text-sm leading-relaxed text-ink-muted">
                    {destination.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {destination.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="border border-border-subtle px-2 py-1 font-sans text-xs text-ink-muted"
                      >
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}