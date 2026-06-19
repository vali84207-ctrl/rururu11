import type { TourDetail } from "@/types/tour";

type TourInclusionsProps = {
  included: TourDetail["included"];
  notIncluded: TourDetail["notIncluded"];
};

export function TourInclusions({ included, notIncluded }: TourInclusionsProps) {
  return (
    <section>
      <p className="mb-3 font-sans text-[0.7rem] font-medium uppercase tracking-[0.25em] text-terracotta">
        What to expect
      </p>
      <h2 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] leading-tight text-ink">
        Included & not included
      </h2>

      <div className="mt-8 grid gap-10 md:grid-cols-2">
        <div>
          <h3 className="font-sans text-sm font-medium uppercase tracking-[0.15em] text-ink">
            Included
          </h3>
          <ul className="mt-4 flex flex-col gap-3">
            {included.map((item) => (
              <li
                key={item}
                className="flex gap-3 font-sans text-sm leading-relaxed text-ink-muted"
              >
                <span className="shrink-0 text-terracotta" aria-hidden>
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-sans text-sm font-medium uppercase tracking-[0.15em] text-ink">
            Not included
          </h3>
          <ul className="mt-4 flex flex-col gap-3">
            {notIncluded.map((item) => (
              <li
                key={item}
                className="flex gap-3 font-sans text-sm leading-relaxed text-ink-muted"
              >
                <span className="shrink-0 text-ink-muted/50" aria-hidden>
                  —
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}