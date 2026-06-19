import Link from "next/link";
import { Container } from "@/components/shared/Container";
import { ManagedPhoto } from "@/components/shared/ManagedPhoto";
import { cultureImages } from "@/lib/images";

const categories = [
  {
    slug: "culture",
    title: "Culture",
    question: "What does it feel like to sit in a mahalla courtyard while your host pours tea?",
    description:
      "Pamiri homestays, Sufi music in Bukhara, Uyghur bread baked in tandoor pits — lived culture, not performances for tourists.",
    imageSlot: cultureImages.culture,
    href: "/experiences",
  },
  {
    slug: "landscape",
    title: "Landscape",
    question: "Have you ever driven above the clouds for three straight days?",
    description:
      "The Pamir Highway, the Taklamakan's edge, the Fergana Valley at harvest — landscapes that rearrange how you see the world.",
    imageSlot: cultureImages.landscape,
    href: "/experiences",
  },
  {
    slug: "history",
    title: "History",
    question: "What happens when you enter the Registan before anyone else arrives?",
    description:
      "Empires rose and fell along this corridor. The monuments remain — and at dawn, they still take your breath away.",
    imageSlot: cultureImages.history,
    href: "/experiences",
  },
  {
    slug: "craft",
    title: "Craft",
    question: "Who still dyes silk by hand in the Fergana Valley?",
    description:
      "Atlas weaving, ceramic workshops, paper pressed in Samarkand — artisans working methods unchanged for centuries.",
    imageSlot: cultureImages.craft,
    href: "/experiences",
  },
  {
    slug: "cuisine",
    title: "Cuisine",
    question: "What does pilaf taste like when a grandmother makes it over an open fire?",
    description:
      "Lagman pulled by hand, apricots dried on rooftops, spices traded the same way caravans carried them — food as memory.",
    imageSlot: cultureImages.cuisine,
    href: "/experiences",
  },
];

export async function ExperienceCategories() {
  return (
    <section className="bg-cream py-[clamp(5rem,12vw,10rem)]">
      <Container>
        <div className="mb-16 max-w-2xl md:mb-24">
          <p className="mb-4 font-sans text-[0.7rem] font-medium uppercase tracking-[0.3em] text-terracotta">
            Why travel here
          </p>
          <h2 className="font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05] text-ink">
            Not sights.
            <br />
            Sensations.
          </h2>
          <p className="mt-6 font-sans text-lg leading-relaxed text-ink-muted">
            The Silk Road is not a checklist of monuments. It is a collection
            of moments that stay with you — the kind you tell people about years
            later, voice still changed.
          </p>
        </div>

        <div className="flex flex-col gap-20 md:gap-28">
          {categories.map((category, index) => {
            const isReversed = index % 2 === 1;

            return (
              <article
                key={category.slug}
                className={`grid items-center gap-8 md:grid-cols-2 md:gap-16 ${
                  isReversed ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                <ManagedPhoto
                  slot={category.imageSlot}
                  alt={category.title}
                  className="aspect-[4/5] w-full md:aspect-[3/4]"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />

                <div className="flex flex-col justify-center">
                  <span className="mb-4 font-sans text-[0.7rem] uppercase tracking-[0.25em] text-ink-muted">
                    {String(index + 1).padStart(2, "0")} — {category.title}
                  </span>
                  <h3 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-tight text-ink">
                    {category.question}
                  </h3>
                  <p className="mt-6 font-sans text-base leading-[1.75] text-ink-muted md:text-lg">
                    {category.description}
                  </p>
                  <Link
                    href={category.href}
                    className="mt-8 inline-flex items-center gap-2 font-sans text-sm font-medium tracking-wide text-terracotta transition-colors hover:text-terracotta-deep"
                  >
                    Explore {category.title.toLowerCase()}
                    <span aria-hidden>→</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}