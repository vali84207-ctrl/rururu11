import Link from "next/link";
import { Container } from "@/components/shared/Container";
import { Photo } from "@/components/shared/Photo";
import type { HomeStory } from "@/lib/domain/types";

type StoriesFromTheRoadProps = {
  stories: HomeStory[];
};

export function StoriesFromTheRoad({ stories }: StoriesFromTheRoadProps) {
  if (stories.length === 0) return null;

  const [featured, ...rest] = stories;

  return (
    <section className="bg-cream py-[clamp(5rem,12vw,10rem)]">
      <Container>
        <div className="mb-16 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="mb-4 font-sans text-[0.7rem] font-medium uppercase tracking-[0.3em] text-terracotta">
              Dispatches
            </p>
            <h2 className="font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05] text-ink">
              Stories from
              <br />
              people who went
            </h2>
            <p className="mt-6 font-sans text-lg leading-relaxed text-ink-muted">
              Not marketing copy. Field notes from guides and travelers who
              walked this road and came back changed.
            </p>
          </div>
          <Link
            href="/stories"
            className="inline-flex items-center gap-2 font-sans text-sm font-medium tracking-wide text-terracotta transition-colors hover:text-terracotta-deep"
          >
            All stories
            <span aria-hidden>→</span>
          </Link>
        </div>

        <article className="group mb-12 grid overflow-hidden border border-border md:grid-cols-2">
          <Photo
            sources={featured.imageSources}
            alt={featured.imageAlt}
            className="aspect-[16/10] md:aspect-auto md:min-h-[24rem]"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="flex flex-col justify-center p-8 md:p-12">
            <span className="font-sans text-xs uppercase tracking-[0.2em] text-ink-muted">
              Featured · {featured.readTime} min read
            </span>
            <h3 className="mt-4 font-display text-[clamp(1.5rem,3vw,2.25rem)] leading-tight text-ink transition-colors group-hover:text-terracotta">
              <Link href={`/stories/${featured.slug}`}>{featured.title}</Link>
            </h3>
            <p className="mt-5 font-sans text-base leading-[1.75] text-ink-muted">
              {featured.excerpt}
            </p>
            <p className="mt-6 font-sans text-sm text-ink-muted">
              {featured.author} · {featured.role}
            </p>
          </div>
        </article>

        <div className="grid gap-8 md:grid-cols-2">
          {rest.map((story) => (
            <article
              key={story.slug}
              className="group flex flex-col border-t-2 border-terracotta/30 pt-8"
            >
              <Photo
                sources={story.imageSources}
                alt={story.imageAlt}
                className="mb-6 aspect-[16/9] w-full"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <span className="font-sans text-xs text-ink-muted">
                {story.readTime} min read
              </span>
              <h3 className="mt-3 font-display text-xl leading-snug text-ink transition-colors group-hover:text-terracotta">
                <Link href={`/stories/${story.slug}`}>{story.title}</Link>
              </h3>
              <p className="mt-3 flex-1 font-sans text-sm leading-relaxed text-ink-muted">
                {story.excerpt}
              </p>
              <p className="mt-4 font-sans text-xs text-ink-muted">
                {story.author} · {story.role}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}