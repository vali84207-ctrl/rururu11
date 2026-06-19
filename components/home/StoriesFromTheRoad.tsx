import Link from "next/link";
import { ImagePanel } from "@/components/home/ImagePanel";
import { Container } from "@/components/shared/Container";

const stories = [
  {
    slug: "dawn-at-registan",
    title: "Dawn at the Registan, before the gates open",
    excerpt:
      "Samarkand at 5 AM is a different city. Empty squares. Call to prayer echoing off turquoise domes. The first light hitting Ulugbek's madrasa like it has every morning for six hundred years.",
    author: "Nargiza K.",
    role: "Guide · Samarkand",
    readTime: 6,
    variant: "dawn" as const,
    featured: true,
  },
  {
    slug: "kashgar-sunday-market",
    title: "The last great Sunday market",
    excerpt:
      "Uyghur traders, Kyrgyz horsemen, Pakistani merchants. The livestock market in Kashgar is not a tourist attraction — it is Tuesday.",
    author: "Elena M.",
    role: "Traveler · 2025",
    readTime: 8,
    variant: "bazaar" as const,
    featured: false,
  },
  {
    slug: "crossing-the-pamirs",
    title: "Three days above the clouds",
    excerpt:
      "Hairpin turns at 4,600 meters. A Pamiri family who fed us apricot pilaf and asked nothing in return. Landscapes that refuse to be photographed.",
    author: "James T.",
    role: "Traveler · 2025",
    readTime: 12,
    variant: "mountain-pass" as const,
    featured: false,
  },
];

export function StoriesFromTheRoad() {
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
          <ImagePanel
            variant={featured.variant}
            label={featured.title}
            className="aspect-[16/10] md:aspect-auto md:min-h-[24rem]"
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
              <ImagePanel
                variant={story.variant}
                label={story.title}
                className="mb-6 aspect-[16/9] w-full"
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