import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/shared/Container";
import { PageHeader } from "@/components/shared/PageHeader";
import { getPublishedToursForBooking } from "@/lib/domain/public";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact",
  description:
    "Get in touch about Silk Road tours, custom journeys, or general inquiries. We respond within two business days.",
  path: "/contact",
});

type PageProps = {
  searchParams: Promise<{
    inquiry?: string;
    tour?: string;
    travelers?: string;
    dates?: string;
  }>;
};

export default async function ContactPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const tours = await getPublishedToursForBooking();

  return (
    <>
      <PageHeader
        eyebrow="Get in Touch"
        title="Start the conversation"
        description="Tell us where you want to go, how long you have, and what kind of traveler you are. No commitment — just a conversation about the road."
      />

      <section className="py-[var(--section-padding-y)]">
        <Container size="narrow">
          <ContactForm
            tours={tours}
            defaults={{
              inquiry: params.inquiry,
              tour: params.tour,
              travelers: params.travelers,
              dates: params.dates,
            }}
          />
        </Container>
      </section>
    </>
  );
}