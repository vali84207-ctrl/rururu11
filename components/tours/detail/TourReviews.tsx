import type { TourReview } from "@/types/tour";

type TourReviewsProps = {
  reviews: TourReview[];
};

function Stars({ rating }: { rating: number }) {
  return (
    <span aria-label={`${rating} out of 5 stars`} className="text-terracotta">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} aria-hidden>
          {i < rating ? "★" : "☆"}
        </span>
      ))}
    </span>
  );
}

export function TourReviews({ reviews }: TourReviewsProps) {
  const average = (
    reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
  ).toFixed(1);

  return (
    <section>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-3 font-sans text-[0.7rem] font-medium uppercase tracking-[0.25em] text-terracotta">
            Traveler voices
          </p>
          <h2 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] leading-tight text-ink">
            Reviews
          </h2>
        </div>
        <p className="font-display text-2xl text-ink">
          {average}
          <span className="ml-2 font-sans text-sm text-ink-muted">
            / 5 · {reviews.length} reviews
          </span>
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-8">
        {reviews.map((review) => (
          <blockquote
            key={review.id}
            className="border-l-2 border-terracotta/40 pl-6"
          >
            <Stars rating={review.rating} />
            <p className="mt-3 font-sans text-sm leading-relaxed text-ink-muted md:text-base">
              &ldquo;{review.text}&rdquo;
            </p>
            <footer className="mt-4 font-sans text-xs text-ink-muted">
              <cite className="not-italic font-medium text-ink">
                {review.author}
              </cite>
              <span aria-hidden> · </span>
              {review.location}
              <span aria-hidden> · </span>
              <time dateTime={review.date}>
                {new Date(review.date).toLocaleDateString("en-US", {
                  month: "long",
                  year: "numeric",
                })}
              </time>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}