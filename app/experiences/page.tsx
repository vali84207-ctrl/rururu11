import { Container } from "@/components/shared/Container";
import { PageHeader } from "@/components/shared/PageHeader";
import { listExperiences } from "@/lib/domain/public";
import { createPageMetadata } from "@/lib/seo";
import Link from "next/link";

const categoryLabels: Record<string, string> = {
  culture: "Culture",
  landscape: "Landscape",
  craft: "Craft",
  cuisine: "Cuisine",
  history: "History",
};

export const metadata = createPageMetadata({
  title: "Experiences",
  description:
    "The moments that define a Silk Road journey — dawn at a madrasa, a night in a mountain homestay, silk woven on ancient looms.",
  path: "/experiences",
});

export default async function ExperiencesPage() {
  const experiences = await listExperiences();

  return (
    <>
      <PageHeader
        eyebrow="On the Ground"
        title="Experiences worth the detour"
        description="A Silk Road trip is made of specific moments — not checklists. These are the ones we keep returning to, and the ones travelers remember years later."
      />

      <section className="py-[var(--section-padding-y)]">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {experiences.map((experience) => (
              <article
                key={experience.id}
                className="group border border-border bg-cream p-6 md:p-8"
              >
                <p className="font-sans text-xs uppercase tracking-[0.15em] text-terracotta">
                  {categoryLabels[experience.category]}
                </p>
                <h2 className="mt-3 font-display text-xl text-ink transition-colors group-hover:text-terracotta">
                  <Link href={`/experiences/${experience.slug}`}>
                    {experience.title}
                  </Link>
                </h2>
                <p className="mt-1 font-sans text-sm text-ink-muted">
                  {experience.location}
                </p>
                <p className="mt-4 font-sans text-sm leading-relaxed text-ink-muted">
                  {experience.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}