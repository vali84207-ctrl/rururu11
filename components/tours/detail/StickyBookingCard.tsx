"use client";

import Link from "next/link";
import { useState } from "react";
import type { TourDetail } from "@/types/tour";

type StickyBookingCardProps = {
  tour: TourDetail;
};

const months = [
  "March 2026",
  "April 2026",
  "May 2026",
  "June 2026",
  "July 2026",
  "August 2026",
  "September 2026",
  "October 2026",
  "November 2026",
  "Flexible",
];

function BookingForm({
  tour,
  travelers,
  setTravelers,
  departure,
  setDeparture,
}: {
  tour: TourDetail;
  travelers: number;
  setTravelers: (n: number) => void;
  departure: string;
  setDeparture: (v: string) => void;
}) {
  const contactHref = `/contact?inquiry=tour&tour=${tour.slug}&travelers=${travelers}${
    departure ? `&dates=${encodeURIComponent(departure)}` : ""
  }`;

  return (
    <>
      <div className="mt-6 flex flex-col gap-4">
        <div>
          <label
            htmlFor="departure"
            className="font-sans text-xs uppercase tracking-[0.15em] text-ink-muted"
          >
            Preferred dates
          </label>
          <select
            id="departure"
            value={departure}
            onChange={(e) => setDeparture(e.target.value)}
            className="mt-2 w-full border border-border bg-cream px-3 py-2.5 font-sans text-sm text-ink outline-none focus:border-terracotta"
          >
            <option value="">Select month</option>
            {months.map((month) => (
              <option key={month} value={month}>
                {month}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="travelers"
            className="font-sans text-xs uppercase tracking-[0.15em] text-ink-muted"
          >
            Travelers
          </label>
          <select
            id="travelers"
            value={travelers}
            onChange={(e) => setTravelers(Number(e.target.value))}
            className="mt-2 w-full border border-border bg-cream px-3 py-2.5 font-sans text-sm text-ink outline-none focus:border-terracotta"
          >
            {Array.from(
              { length: tour.groupSize.max - tour.groupSize.min + 1 },
              (_, i) => tour.groupSize.min + i
            ).map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "traveler" : "travelers"}
              </option>
            ))}
          </select>
        </div>
      </div>

      <Link
        href={contactHref}
        className="mt-6 flex w-full items-center justify-center bg-terracotta px-6 py-3.5 font-sans text-sm font-medium tracking-wide text-cream transition-colors hover:bg-terracotta-deep"
      >
        Request this journey
      </Link>

      <p className="mt-4 text-center font-sans text-xs leading-relaxed text-ink-muted">
        No payment now. A route expert replies within one business day.
      </p>
    </>
  );
}

export function StickyBookingCard({ tour }: StickyBookingCardProps) {
  const [travelers, setTravelers] = useState(tour.groupSize.min);
  const [departure, setDeparture] = useState("");

  const contactHref = `/contact?inquiry=tour&tour=${tour.slug}&travelers=${travelers}${
    departure ? `&dates=${encodeURIComponent(departure)}` : ""
  }`;

  return (
    <>
      <aside className="hidden lg:block">
        <div
          id="book"
          className="sticky top-24 scroll-mt-24 border border-border bg-cream p-6 shadow-sm"
        >
          <p className="font-display text-2xl text-ink">{tour.price.display}</p>
          <p className="mt-1 font-sans text-xs text-ink-muted">
            per person · {tour.duration.days} days
          </p>
          <BookingForm
            tour={tour}
            travelers={travelers}
            setTravelers={setTravelers}
            departure={departure}
            setDeparture={setDeparture}
          />
        </div>
      </aside>

      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-cream/95 p-4 backdrop-blur-sm lg:hidden">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-display text-lg text-ink">{tour.price.display}</p>
            <p className="font-sans text-xs text-ink-muted">per person</p>
          </div>
          <Link
            href={contactHref}
            className="shrink-0 bg-terracotta px-6 py-3 font-sans text-sm font-medium text-cream"
          >
            Request journey
          </Link>
        </div>
      </div>

      <div className="h-20 lg:hidden" aria-hidden />
    </>
  );
}