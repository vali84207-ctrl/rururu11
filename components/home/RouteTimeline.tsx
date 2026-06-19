import Link from "next/link";
import { Container } from "@/components/shared/Container";

const timeline = [
  {
    era: "200 BCE",
    place: "Chang'an",
    modern: "Xi'an, China",
    story:
      "The Han Dynasty opens the western frontier. Silk leaves China for the first time as diplomatic gift — and never stops moving.",
  },
  {
    era: "1st century",
    place: "Dunhuang",
    modern: "Gansu, China",
    story:
      "Buddhist monks carve caves into desert cliffs. Merchants rest here between the Chinese heartland and the Taklamakan's emptiness.",
  },
  {
    era: "8th century",
    place: "Kashgar",
    modern: "Xinjiang, China",
    story:
      "The Sunday bazaar becomes the last great trading crossroads before the Pamirs. Cultures meet here and refuse to separate.",
  },
  {
    era: "14th century",
    place: "Samarkand",
    modern: "Uzbekistan",
    story:
      "Timur builds an empire and a city to match. The Registan square is born — still the most arresting public space on earth.",
  },
  {
    era: "16th century",
    place: "Isfahan",
    modern: "Iran",
    story:
      "Safavid Persia makes Isfahan half the world. Caravanserais fill with merchants who have walked a thousand days to arrive.",
  },
  {
    era: "Today",
    place: "The full corridor",
    modern: "7,000 km · still traveled",
    story:
      "The empires are gone. The road is not. Traders, pilgrims, and travelers still cross the same passes — and the silence between cities still hums.",
  },
];

export function RouteTimeline() {
  return (
    <section className="overflow-hidden bg-indigo-deep py-[clamp(5rem,12vw,10rem)] text-cream">
      <Container>
        <div className="mb-16 md:mb-24 md:max-w-xl">
          <p className="mb-4 font-sans text-[0.7rem] font-medium uppercase tracking-[0.3em] text-gold">
            The corridor
          </p>
          <h2 className="font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05]">
            Two thousand years.
            <br />
            One continuous road.
          </h2>
          <p className="mt-6 font-sans text-lg leading-relaxed text-sand/70">
            Every city on this route earned its place. You are not visiting
            stops on a tour — you are walking through time.
          </p>
        </div>

        <div className="relative">
          <div
            aria-hidden
            className="absolute bottom-0 left-0 top-0 hidden w-px bg-sand/20 md:block"
            style={{ left: "7.5rem" }}
          />

          <ol className="flex flex-col gap-0">
            {timeline.map((point, index) => (
              <li
                key={point.place}
                className="group grid gap-6 border-t border-sand/10 py-10 md:grid-cols-[7.5rem_1fr] md:gap-16 md:py-14"
              >
                <div className="relative">
                  <time className="font-sans text-sm tracking-wide text-gold">
                    {point.era}
                  </time>
                  <span
                    aria-hidden
                    className="absolute -left-[calc(0.5rem+1px)] top-1 hidden h-2 w-2 rounded-full bg-terracotta md:block"
                    style={{ left: "7.5rem", transform: "translateX(-50%)" }}
                  />
                </div>

                <div className="md:pl-8">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                    <h3 className="font-display text-2xl text-cream transition-colors group-hover:text-sand md:text-3xl">
                      {point.place}
                    </h3>
                    <span className="font-sans text-sm text-sand/50">
                      {point.modern}
                    </span>
                  </div>
                  <p className="mt-4 max-w-2xl font-sans text-base leading-[1.75] text-sand/65 md:text-lg">
                    {point.story}
                  </p>
                  {index === timeline.length - 1 && (
                    <Link
                      href="/destinations"
                      className="mt-6 inline-flex items-center gap-2 font-sans text-sm font-medium tracking-wide text-terracotta transition-colors hover:text-sand"
                    >
                      See every destination
                      <span aria-hidden>→</span>
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}