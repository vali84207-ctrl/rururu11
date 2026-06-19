import Link from "next/link";
import { Container } from "@/components/shared/Container";

const steps = [
  {
    number: "01",
    title: "Choose a route",
    description:
      "Pick a curated journey or tell us the corridor you have in mind — countries, pace, and season.",
  },
  {
    number: "02",
    title: "Talk to an expert",
    description:
      "A 20-minute call or WhatsApp chat with someone who has walked this road. We answer every practical question.",
  },
  {
    number: "03",
    title: "Receive your itinerary",
    description:
      "A day-by-day draft within 48 hours — hotels, guides, transfers, and unscheduled time built in.",
  },
  {
    number: "04",
    title: "Travel",
    description:
      "We handle logistics on the ground. You handle being present. Support stays with you 24/7 during the trip.",
  },
];

export function HowItWorks() {
  return (
    <section className="border-t border-border-subtle bg-cream py-[clamp(4rem,10vw,7rem)]">
      <Container>
        <div className="mb-12 max-w-xl md:mb-16">
          <p className="mb-3 font-sans text-[0.7rem] font-medium uppercase tracking-[0.3em] text-terracotta">
            How it works
          </p>
          <h2 className="font-display text-[clamp(1.75rem,4vw,2.75rem)] leading-tight text-ink">
            From first message to first step
          </h2>
          <p className="mt-4 font-sans text-base leading-relaxed text-ink-muted">
            Four steps. No booking portals. No hidden fees. Just a clear path
            from curiosity to confirmation.
          </p>
        </div>

        <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((step) => (
            <li key={step.number} className="border-t border-terracotta/30 pt-6">
              <span className="font-sans text-xs tracking-[0.2em] text-terracotta">
                {step.number}
              </span>
              <h3 className="mt-3 font-display text-xl text-ink">
                {step.title}
              </h3>
              <p className="mt-3 font-sans text-sm leading-relaxed text-ink-muted">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-12 border-t border-border-subtle pt-8">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 font-sans text-sm font-medium tracking-wide text-terracotta transition-colors hover:text-terracotta-deep"
          >
            Start with a free consultation
            <span aria-hidden>→</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}