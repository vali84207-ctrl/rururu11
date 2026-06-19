"use client";

import { useState } from "react";
import type { TourFAQ as TourFAQType } from "@/types/tour";

type TourFAQProps = {
  items: TourFAQType[];
};

export function TourFAQ({ items }: TourFAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section>
      <p className="mb-3 font-sans text-[0.7rem] font-medium uppercase tracking-[0.25em] text-terracotta">
        Before you book
      </p>
      <h2 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] leading-tight text-ink">
        Questions about this journey
      </h2>

      <dl className="mt-8 flex flex-col gap-0">
        {items.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={item.question}
              className="border-t border-border-subtle last:border-b"
            >
              <dt>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-display text-base text-ink md:text-lg">
                    {item.question}
                  </span>
                  <span
                    aria-hidden
                    className={`shrink-0 text-ink-muted transition-transform ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
              </dt>
              {isOpen && (
                <dd className="pb-5 font-sans text-sm leading-relaxed text-ink-muted md:text-base">
                  {item.answer}
                </dd>
              )}
            </div>
          );
        })}
      </dl>
    </section>
  );
}