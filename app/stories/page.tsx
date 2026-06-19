import { Container } from "@/components/shared/Container";
import { PageHeader } from "@/components/shared/PageHeader";
import { listPublishedStories } from "@/lib/domain/public";
import { createPageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = createPageMetadata({
  title: "Stories",
  description:
    "Dispatches from the Silk Road — field notes, travel writing, and the kind of detail no brochure includes.",
  path: "/stories",
});

export default async function StoriesPage() {
  const stories = await listPublishedStories();

  return (
    <>
      <PageHeader
        eyebrow="Dispatches"
        title="Stories from the road"
        description="Travel writing that treats the Silk Road as a living place — not a museum exhibit. Written by people who have walked these streets."
      />

      <section className="py-[var(--section-padding-y)]">
        <Container size="narrow">
          <div className="flex flex-col gap-12">
            {stories.map((story) => (
              <article
                key={story.id}
                className="group border-b border-border-subtle pb-12 last:border-0"
              >
                <div className="mb-3 flex items-center gap-3 font-sans text-xs text-ink-muted">
                  <time dateTime={story.publishedAt}>
                    {new Date(story.publishedAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                  <span aria-hidden>·</span>
                  <span>{story.readTimeMinutes} min read</span>
                </div>
                <h2 className="font-display text-2xl leading-snug text-ink transition-colors group-hover:text-terracotta md:text-3xl">
                  <Link href={`/stories/${story.slug}`}>{story.title}</Link>
                </h2>
                <p className="mt-4 font-sans leading-relaxed text-ink-muted">
                  {story.excerpt}
                </p>
                <p className="mt-4 font-sans text-sm text-ink-muted">
                  By {story.author}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}