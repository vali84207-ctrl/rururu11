import Link from "next/link";
import { Container } from "@/components/shared/Container";
import { ManagedPhoto } from "@/components/shared/ManagedPhoto";
import { IMAGE_SLOTS } from "@/lib/images";

export async function HeroSection() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-ink">
      <ManagedPhoto
        slot={IMAGE_SLOTS.HERO_DAWN}
        className="absolute inset-0"
        priority
        sizes="100vw"
      />

      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/20"
      />

      <Container className="relative flex min-h-[100svh] flex-col justify-end pb-12 pt-28 md:pb-20 md:pt-32">
        <div className="max-w-3xl">
          <p className="mb-8 font-sans text-[0.7rem] font-medium uppercase tracking-[0.35em] text-sand/70">
            The ancient route · still alive
          </p>

          <h1 className="font-display text-[clamp(3rem,8vw,6.5rem)] leading-[0.95] tracking-tight text-cream">
            You were not
            <br />
            meant to read
            <br />
            <span className="text-sand/80">about this road.</span>
          </h1>

          <p className="mt-10 max-w-lg font-sans text-lg leading-[1.7] text-sand/75 md:text-xl">
            Somewhere between a desert dawn in Dunhuang and the call to prayer
            over Samarkand, the Silk Road stops being history — and starts being
            yours.
          </p>

          <div className="mt-12 flex flex-col gap-5 sm:flex-row sm:items-center">
            <Link
              href="/build-your-journey"
              className="inline-flex items-center justify-center bg-terracotta px-8 py-4 font-sans text-sm font-medium tracking-wide text-cream transition-colors hover:bg-terracotta-deep"
            >
              Begin your journey
            </Link>
            <Link
              href="/destinations"
              className="inline-flex items-center gap-3 font-sans text-sm tracking-wide text-sand/80 transition-colors hover:text-cream"
            >
              <span className="h-px w-8 bg-sand/40" aria-hidden />
              Explore the corridor
            </Link>
          </div>
        </div>

        <div className="mt-20 flex items-center gap-6">
          <div className="h-px flex-1 bg-sand/15" aria-hidden />
          <p className="font-sans text-[0.65rem] uppercase tracking-[0.3em] text-sand/40">
            Scroll to walk the route
          </p>
          <div className="h-px flex-1 bg-sand/15" aria-hidden />
        </div>
      </Container>
    </section>
  );
}