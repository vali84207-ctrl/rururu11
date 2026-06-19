import { Container } from "@/components/shared/Container";

const pillars = [
  {
    title: "Guides who live here",
    description:
      "Our Samarkand guide studied Islamic architecture for twelve years before she ever led a tour. Our Pamir driver grew up on the highway he now drives. These are not scripts — they are people.",
  },
  {
    title: "Small groups, real pace",
    description:
      "Maximum eight travelers. Mornings for monuments, afternoons unscheduled. We build in the wandering — because that is when the road gives you something unplanned.",
  },
  {
    title: "No hidden agenda",
    description:
      "We do not own hotels. We do not take commissions from shops. When we send you to a ceramic workshop in Gijduvan, it is because the master is extraordinary — not because we get a cut.",
  },
];

const voices = [
  {
    quote:
      "I have traveled with a lot of companies. This was the first time I felt like the itinerary was written for a curious human, not a checklist.",
    name: "Sarah W.",
    detail: "Uzbekistan Essential · October 2025",
  },
  {
    quote:
      "My father is from Bukhara. I cried at the Kalon Minaret because our guide knew its history the way my grandmother told stories — from the inside.",
    name: "Dilnoza R.",
    detail: "Bukhara extension · September 2025",
  },
];

export function TrustSection() {
  return (
    <section className="border-t border-border-subtle bg-parchment py-[clamp(5rem,12vw,10rem)]">
      <Container>
        <div className="mb-16 max-w-2xl md:mb-24">
          <p className="mb-4 font-sans text-[0.7rem] font-medium uppercase tracking-[0.3em] text-terracotta">
            Why trust us
          </p>
          <h2 className="font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05] text-ink">
            This road deserves
            <br />
            people who know it
          </h2>
          <p className="mt-6 font-sans text-lg leading-relaxed text-ink-muted">
            You are crossing borders, altitudes, and centuries. You need more
            than a booking confirmation — you need people who have done this
            before and care whether you feel it.
          </p>
        </div>

        <div className="mb-20 grid gap-12 md:grid-cols-3 md:gap-8">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="flex flex-col">
              <h3 className="font-display text-xl text-ink md:text-2xl">
                {pillar.title}
              </h3>
              <p className="mt-4 font-sans text-sm leading-[1.75] text-ink-muted md:text-base">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        <div className="grid gap-8 md:grid-cols-2 md:gap-12">
          {voices.map((voice) => (
            <blockquote
              key={voice.name}
              className="flex flex-col border-l-2 border-terracotta pl-6 md:pl-8"
            >
              <p className="font-display text-lg italic leading-relaxed text-ink md:text-xl">
                &ldquo;{voice.quote}&rdquo;
              </p>
              <footer className="mt-6 font-sans text-sm text-ink-muted">
                <cite className="not-italic font-medium text-ink">
                  {voice.name}
                </cite>
                <span aria-hidden> · </span>
                {voice.detail}
              </footer>
            </blockquote>
          ))}
        </div>
      </Container>
    </section>
  );
}