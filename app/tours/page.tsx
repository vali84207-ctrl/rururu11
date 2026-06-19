import { Container } from "@/components/shared/Container";
import { PageHeader } from "@/components/shared/PageHeader";
import { TourGrid } from "@/components/tours/TourGrid";
import { listPublishedTours } from "@/lib/domain/public";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Tours",
  description:
    "Curated Silk Road itineraries — fixed routes with local guides, considered pacing, and time to wander on your own.",
  path: "/tours",
});

export default async function ToursPage() {
  const tours = await listPublishedTours();

  return (
    <>
      <PageHeader
        eyebrow="Curated Journeys"
        title="Tours with intention"
        description="These are not package holidays. Each itinerary is built around a specific corridor, a specific rhythm, and the conviction that the road itself is the destination."
      />

      <section className="py-[var(--section-padding-y)]">
        <Container>
          <TourGrid tours={tours} />
        </Container>
      </section>
    </>
  );
}