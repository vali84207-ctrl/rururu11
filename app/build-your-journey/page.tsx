import { JourneyBuilderPreview } from "@/components/journey/JourneyBuilderPreview";
import { Container } from "@/components/shared/Container";
import { PageHeader } from "@/components/shared/PageHeader";
import {
  getJourneyBuilderCountries,
  getPublishedToursForBooking,
} from "@/lib/domain/public";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Build Your Journey",
  description:
    "Design a custom Silk Road itinerary — choose your corridor, define the experiences, and set your own pace.",
  path: "/build-your-journey",
});

export default async function BuildYourJourneyPage() {
  const countries = await getJourneyBuilderCountries();
  const tours = await getPublishedToursForBooking();

  return (
    <>
      <PageHeader
        eyebrow="Custom Routes"
        title="Build your journey"
        description="Not every traveler fits a fixed itinerary. Tell us your corridor, your pace, and the moments that matter — we map the rest."
        align="center"
      />

      <section className="py-[var(--section-padding-y)]">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="font-display text-2xl text-ink">
                A route shaped around how you travel
              </h2>
              <div className="mt-6 flex flex-col gap-4 font-sans text-ink-muted leading-relaxed">
                <p>
                  The journey builder is for travelers who know what they want —
                  or know what they don&apos;t want. Maybe you have three weeks and
                  want to cross from Kyrgyzstan into western China. Maybe you want
                  two countries, not four. Maybe you need a gentler pace.
                </p>
                <p>
                  We start with a conversation, then a draft itinerary, then
                  revisions until the route feels right. No algorithm. No
                  upselling. Just a map drawn by people who know the road.
                </p>
              </div>
            </div>

            <JourneyBuilderPreview countries={countries} tours={tours} />
          </div>
        </Container>
      </section>
    </>
  );
}