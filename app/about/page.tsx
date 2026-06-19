import { Container } from "@/components/shared/Container";
import { PageHeader } from "@/components/shared/PageHeader";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About",
  description:
    "Silk Road Journeys is a travel company built for people who want to understand the route — not just photograph it.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Who We Are"
        title="Built for travelers who read the map"
        description="We are not a luxury brand and we are not a booking engine. We are editors, route-planners, and people who have spent years on this road."
      />

      <section className="py-[var(--section-padding-y)]">
        <Container size="narrow">
          <div className="flex flex-col gap-8 font-sans text-ink-muted leading-relaxed">
            <p className="text-lg">
              The Silk Road is one of the most written-about routes in history —
              and one of the least understood by the people who travel it. Most
              visitors see the monuments. We want you to see the context.
            </p>
            <p>
              Silk Road Journeys started with a simple conviction: the corridor
              from Chang&apos;an to the Mediterranean deserves the same editorial
              care that great travel writing gives to any great place. That means
              considered itineraries, local guides who are historians as much as
              escorts, and enough unscheduled time to get lost in a mahalla.
            </p>
            <p>
              We work in Uzbekistan, Tajikistan, Kyrgyzstan, western China, and
              Iran — regions connected by trade routes that outlasted every empire
              that tried to control them. Our tours are fixed itineraries for
              travelers who want a clear path. Our journey builder is for those
              who want to draw their own.
            </p>
            <p>
              Neither option is a product on a shelf. Both are conversations that
              start with one question: how do you want to move through this road?
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}