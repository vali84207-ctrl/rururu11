import type { TourDetail } from "@/types/tour";

const difficultyLabels = {
  gentle: "Gentle",
  moderate: "Moderate",
  adventurous: "Adventurous",
};

type TourQuickSummaryProps = {
  tour: TourDetail;
};

export function TourQuickSummary({ tour }: TourQuickSummaryProps) {
  const items = [
    { label: "Travel style", value: tour.quickSummary.travelStyle },
    {
      label: "Difficulty",
      value: difficultyLabels[tour.quickSummary.difficulty],
    },
    { label: "Best for", value: tour.quickSummary.bestFor },
    { label: "Accommodation", value: tour.quickSummary.accommodation },
    { label: "Transport", value: tour.quickSummary.transport },
  ];

  return (
    <section className="border-b border-border-subtle bg-cream">
      <div className="mx-auto max-w-[var(--container-max)] px-5 py-10 sm:px-8 lg:px-12">
        <p className="mb-6 font-sans text-[0.7rem] font-medium uppercase tracking-[0.25em] text-terracotta">
          At a glance
        </p>
        <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {items.map((item) => (
            <div key={item.label}>
              <dt className="font-sans text-[0.65rem] uppercase tracking-[0.15em] text-ink-muted">
                {item.label}
              </dt>
              <dd className="mt-2 font-sans text-sm leading-relaxed text-ink">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}