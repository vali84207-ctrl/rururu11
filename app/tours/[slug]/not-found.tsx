import Link from "next/link";
import { Container } from "@/components/shared/Container";

export default function TourNotFound() {
  return (
    <section className="py-[clamp(5rem,12vw,10rem)]">
      <Container size="narrow" className="text-center">
        <p className="mb-4 font-sans text-xs uppercase tracking-[0.2em] text-terracotta">
          Journey not found
        </p>
        <h1 className="font-display text-3xl text-ink md:text-4xl">
          This route does not exist yet
        </h1>
        <p className="mt-4 font-sans text-ink-muted">
          The journey you are looking for may have moved or is still being
          mapped.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/tours"
            className="inline-flex bg-terracotta px-6 py-3 font-sans text-sm font-medium text-cream"
          >
            Browse all journeys
          </Link>
          <Link
            href="/contact"
            className="inline-flex border border-border px-6 py-3 font-sans text-sm font-medium text-ink"
          >
            Ask about a custom route
          </Link>
        </div>
      </Container>
    </section>
  );
}