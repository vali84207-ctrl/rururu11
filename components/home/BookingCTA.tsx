import Link from "next/link";
import { Container } from "@/components/shared/Container";

type BookingCTAProps = {
  variant?: "light" | "warm";
};

const copy = {
  light: {
    headline: "Ready to take the next step?",
    body: "Tell us your dates and how you travel. A route expert replies within one business day — no deposit, no pressure.",
  },
  warm: {
    headline: "Your corridor is one conversation away.",
    body: "Share where you want to go and how many days you have. We send a draft route you can change until it feels right.",
  },
};

export function BookingCTA({ variant = "light" }: BookingCTAProps) {
  const text = copy[variant];

  return (
    <section
      aria-label="Book your journey"
      className={
        variant === "warm"
          ? "border-y border-border bg-parchment"
          : "border-y border-border-subtle bg-cream"
      }
    >
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 py-10 md:flex-row md:items-center md:py-12">
          <div className="max-w-xl">
            <p className="font-display text-xl text-ink md:text-2xl">
              {text.headline}
            </p>
            <p className="mt-2 font-sans text-sm leading-relaxed text-ink-muted md:text-base">
              {text.body}
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link
              href="/build-your-journey"
              className="inline-flex items-center justify-center bg-terracotta px-6 py-3 font-sans text-sm font-medium tracking-wide text-cream transition-colors hover:bg-terracotta-deep"
            >
              Plan my journey
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center border border-border px-6 py-3 font-sans text-sm font-medium tracking-wide text-ink transition-colors hover:border-ink-muted hover:bg-parchment"
            >
              Talk to an expert
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}