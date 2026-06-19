import Link from "next/link";
import { ImagePanel } from "@/components/home/ImagePanel";
import { Container } from "@/components/shared/Container";

const journeys = [
  {
    slug: "uzbekistan-essential",
    title: "Uzbekistan Essential",
    subtitle: "Samarkand · Bukhara · Khiva",
    duration: "12 days",
    countries: "Uzbekistan",
    season: "Mar – Nov",
    groupSize: "Max 8",
    price: "From $2,450",
    pullQuote:
      "The first trip that makes people cancel their return flight and book another week.",
    description:
      "High-speed rail between cities. Dawn at the Registan. Afternoons lost in mahallas nobody puts on maps. The introduction that ruins you for ordinary travel.",
    variant: "tilework" as const,
  },
  {
    slug: "pamir-highway",
    title: "The Pamir Highway",
    subtitle: "Dushanbe to Osh · the Roof of the World",
    duration: "14 days",
    countries: "Tajikistan · Kyrgyzstan",
    season: "Jun – Sep",
    groupSize: "Max 6",
    price: "From $3,200",
    pullQuote:
      "You will remember the homestay in Murghab more than any monument.",
    description:
      "Overland through Gorno-Badakhshan. Homestays above 3,600 meters. Border crossings that feel like crossing into another century. Not comfortable. Unforgettable.",
    variant: "mountain-pass" as const,
  },
  {
    slug: "silk-road-crossing",
    title: "The Full Crossing",
    subtitle: "Kyrgyzstan · China · Uzbekistan",
    duration: "21 days",
    countries: "3 countries",
    season: "May – Oct",
    groupSize: "Max 8",
    price: "From $4,800",
    pullQuote: "Three countries. One road. Zero regrets.",
    description:
      "For travelers who want the whole arc — yurt camps on Song-Kul, Kashgar's Sunday market, then west through the Fergana Valley into tilework and tea.",
    variant: "caravan" as const,
  },
];

function JourneyFacts({
  duration,
  countries,
  season,
  groupSize,
  price,
}: {
  duration: string;
  countries: string;
  season: string;
  groupSize: string;
  price: string;
}) {
  const items = [
    { label: "Duration", value: duration },
    { label: "Countries", value: countries },
    { label: "Season", value: season },
    { label: "Group size", value: groupSize },
    { label: "Price", value: price },
  ];

  return (
    <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border-subtle pt-6 sm:grid-cols-3 lg:grid-cols-5">
      {items.map((item) => (
        <div key={item.label}>
          <dt className="font-sans text-[0.65rem] uppercase tracking-[0.15em] text-ink-muted">
            {item.label}
          </dt>
          <dd className="mt-1 font-sans text-sm font-medium text-ink">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function FeaturedJourneys() {
  return (
    <section className="bg-parchment py-[clamp(5rem,12vw,10rem)]">
      <Container>
        <div className="mb-16 flex flex-col gap-6 md:mb-24 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="mb-4 font-sans text-[0.7rem] font-medium uppercase tracking-[0.3em] text-terracotta">
              Curated routes
            </p>
            <h2 className="font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05] text-ink">
              Journeys people
              <br />
              actually take
            </h2>
          </div>
          <Link
            href="/tours"
            className="inline-flex items-center gap-2 font-sans text-sm font-medium tracking-wide text-terracotta transition-colors hover:text-terracotta-deep"
          >
            All journeys
            <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="flex flex-col gap-16 md:gap-24">
          {journeys.map((journey, index) => (
            <article
              key={journey.slug}
              className="group grid gap-0 overflow-hidden border border-border bg-cream md:grid-cols-[1.1fr_1fr]"
            >
              <ImagePanel
                variant={journey.variant}
                label={journey.title}
                className={`aspect-[16/10] md:aspect-auto md:min-h-[28rem] ${
                  index % 2 === 1 ? "md:order-2" : ""
                }`}
              />

              <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16">
                <div className="mb-2 font-sans text-xs uppercase tracking-[0.2em] text-ink-muted">
                  {journey.subtitle}
                </div>

                <h3 className="font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-tight text-ink transition-colors group-hover:text-terracotta">
                  <Link href={`/tours/${journey.slug}`}>{journey.title}</Link>
                </h3>

                <JourneyFacts
                  duration={journey.duration}
                  countries={journey.countries}
                  season={journey.season}
                  groupSize={journey.groupSize}
                  price={journey.price}
                />

                <blockquote className="mt-6 border-l-2 border-terracotta pl-5 font-display text-xl italic leading-snug text-ink/80">
                  &ldquo;{journey.pullQuote}&rdquo;
                </blockquote>

                <p className="mt-6 font-sans text-base leading-[1.75] text-ink-muted">
                  {journey.description}
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center bg-terracotta px-6 py-3 font-sans text-sm font-medium tracking-wide text-cream transition-colors hover:bg-terracotta-deep"
                  >
                    Request this journey
                  </Link>
                  <Link
                    href={`/tours/${journey.slug}`}
                    className="inline-flex items-center gap-2 font-sans text-sm font-medium tracking-wide text-terracotta transition-colors hover:text-terracotta-deep"
                  >
                    Full itinerary
                    <span aria-hidden>→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}