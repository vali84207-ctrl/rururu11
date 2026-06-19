import Link from "next/link";
import { Container } from "@/components/shared/Container";
import { ManagedPhoto } from "@/components/shared/ManagedPhoto";
import { IMAGE_SLOTS } from "@/lib/images";

const steps = [
  {
    number: "01",
    title: "Tell us where you want to feel alive",
    detail:
      "Samarkand at dawn? The Pamirs at altitude? A week in one city instead of four? Start with what moves you.",
  },
  {
    number: "02",
    title: "We draw the route together",
    detail:
      "No algorithm. A conversation with people who have walked these streets for years — then a draft itinerary you can reshape.",
  },
  {
    number: "03",
    title: "You walk it at your pace",
    detail:
      "Fast or slow. Solo or with family. Overland or mixed. The road adapts to how you actually travel.",
  },
];

export async function BuildYourJourney() {
  return (
    <section className="relative overflow-hidden bg-ink text-cream">
      <ManagedPhoto
        slot={IMAGE_SLOTS.HERO_BUILD_JOURNEY}
        className="absolute inset-0 opacity-40"
        sizes="100vw"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/70"
      />

      <Container className="relative py-[clamp(5rem,12vw,10rem)]">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="mb-4 font-sans text-[0.7rem] font-medium uppercase tracking-[0.3em] text-gold">
              Your road
            </p>
            <h2 className="font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05]">
              The route that
              <br />
              does not exist yet
            </h2>
            <p className="mt-8 font-sans text-lg leading-[1.75] text-sand/75">
              Fixed tours are for travelers who want a clear path. The journey
              builder is for everyone else — the ones who know they want the
              Silk Road but cannot find their version on a brochure.
            </p>
            <p className="mt-6 font-sans text-base leading-[1.75] text-sand/60">
              Why travel here on someone else&apos;s schedule? You have one life.
              This road has waited two thousand years. Take the time you need.
            </p>

            <Link
              href="/build-your-journey"
              className="mt-10 inline-flex items-center justify-center border border-sand/30 px-8 py-4 font-sans text-sm font-medium tracking-wide text-cream transition-colors hover:border-cream hover:bg-cream/10"
            >
              Start building your journey
            </Link>
          </div>

          <div className="flex flex-col gap-0">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className={`border-t border-sand/15 py-8 ${
                  index === steps.length - 1 ? "border-b" : ""
                }`}
              >
                <span className="font-sans text-xs tracking-[0.2em] text-terracotta">
                  {step.number}
                </span>
                <h3 className="mt-3 font-display text-xl text-cream md:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-3 font-sans text-sm leading-relaxed text-sand/60 md:text-base">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}