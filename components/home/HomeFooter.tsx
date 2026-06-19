import Link from "next/link";
import { Container } from "@/components/shared/Container";

const links = [
  { label: "Destinations", href: "/destinations" },
  { label: "Tours", href: "/tours" },
  { label: "Experiences", href: "/experiences" },
  { label: "Stories", href: "/stories" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function HomeFooter() {
  return (
    <section className="bg-indigo-deep py-[clamp(4rem,10vw,8rem)] text-cream">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-6 font-sans text-[0.7rem] font-medium uppercase tracking-[0.35em] text-gold">
            The road is waiting
          </p>

          <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.1]">
            You will come back
            <br />
            <span className="text-sand/70">a different person.</span>
          </h2>

          <p className="mx-auto mt-8 max-w-lg font-sans text-base leading-[1.75] text-sand/60 md:text-lg">
            Every traveler we have sent on this road has said the same thing:
            they did not expect to feel this much. The Silk Road is not a
            destination. It is a before-and-after.
          </p>

          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/build-your-journey"
              className="inline-flex items-center justify-center bg-terracotta px-10 py-4 font-sans text-sm font-medium tracking-wide text-cream transition-colors hover:bg-terracotta-deep"
            >
              Build your journey
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center border border-sand/25 px-10 py-4 font-sans text-sm font-medium tracking-wide text-sand/80 transition-colors hover:border-sand/50 hover:text-cream"
            >
              Talk to us first
            </Link>
          </div>
        </div>

        <nav
          aria-label="Homepage footer navigation"
          className="mt-20 border-t border-sand/10 pt-10"
        >
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-sans text-sm text-sand/50 transition-colors hover:text-cream"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </section>
  );
}