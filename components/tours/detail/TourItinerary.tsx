"use client";

import { useState } from "react";
import type { ItineraryDay } from "@/types/tour";

type TourItineraryProps = {
  days: ItineraryDay[];
};

export function TourItinerary({ days }: TourItineraryProps) {
  const [expanded, setExpanded] = useState<number | null>(1);

  return (
    <section id="itinerary" className="scroll-mt-24">
      <p className="mb-3 font-sans text-[0.7rem] font-medium uppercase tracking-[0.25em] text-terracotta">
        Day by day
      </p>
      <h2 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] leading-tight text-ink">
        Your itinerary
      </h2>
      <p className="mt-3 max-w-xl font-sans text-sm text-ink-muted">
        {days.length} days mapped. Expand each day for details.
      </p>

      <ol className="mt-10 flex flex-col gap-0">
        {days.map((day) => {
          const isOpen = expanded === day.day;

          return (
            <li
              key={day.day}
              className="border-t border-border-subtle last:border-b"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() =>
                  setExpanded(isOpen ? null : day.day)
                }
                className="flex w-full items-start gap-4 py-5 text-left transition-colors hover:bg-parchment/50 md:gap-6 md:py-6"
              >
                <span className="shrink-0 font-sans text-xs tracking-[0.2em] text-terracotta">
                  {String(day.day).padStart(2, "0")}
                </span>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-display text-lg text-ink md:text-xl">
                        {day.title}
                      </p>
                      <p className="mt-1 font-sans text-xs text-ink-muted">
                        {day.location}
                      </p>
                    </div>
                    <span
                      aria-hidden
                      className={`mt-1 shrink-0 font-sans text-lg text-ink-muted transition-transform duration-200 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </div>

                  {isOpen && (
                    <div className="mt-4">
                      <p className="font-sans text-sm leading-relaxed text-ink-muted md:text-base">
                        {day.description}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {day.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="border border-border-subtle px-2.5 py-1 font-sans text-xs text-ink-muted"
                          >
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}