"use client";

import { useState } from "react";
import type { RouteStop } from "@/types/tour";

type TourRouteMapProps = {
  stops: RouteStop[];
};

export function TourRouteMap({ stops }: TourRouteMapProps) {
  const [activeId, setActiveId] = useState(stops[0]?.id ?? "");

  const active = stops.find((s) => s.id === activeId) ?? stops[0];

  const pathD = stops
    .map((stop, i) => `${i === 0 ? "M" : "L"} ${stop.x} ${stop.y}`)
    .join(" ");

  return (
    <section id="route" className="scroll-mt-24">
      <p className="mb-3 font-sans text-[0.7rem] font-medium uppercase tracking-[0.25em] text-terracotta">
        The route
      </p>
      <h2 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] leading-tight text-ink">
        Your path on the map
      </h2>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_240px]">
        <div className="relative aspect-[16/10] border border-border bg-indigo-deep/5 md:aspect-[2/1]">
          <svg
            viewBox="0 0 100 70"
            className="h-full w-full"
            aria-label="Interactive route map"
          >
            <path
              d={pathD}
              fill="none"
              stroke="currentColor"
              strokeWidth="0.4"
              strokeDasharray="2 1.5"
              className="text-terracotta/50"
            />
            {stops.map((stop) => (
              <g key={stop.id}>
                <circle
                  cx={stop.x}
                  cy={stop.y}
                  r={activeId === stop.id ? 2.2 : 1.6}
                  className={`cursor-pointer transition-all ${
                    activeId === stop.id
                      ? "fill-terracotta"
                      : "fill-ink/30 hover:fill-terracotta/60"
                  }`}
                  onClick={() => setActiveId(stop.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      setActiveId(stop.id);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`${stop.name}, ${stop.dayRange}`}
                />
                {activeId === stop.id && (
                  <text
                    x={stop.x}
                    y={stop.y - 3.5}
                    textAnchor="middle"
                    className="fill-ink font-sans text-[3px]"
                  >
                    {stop.name}
                  </text>
                )}
              </g>
            ))}
          </svg>
        </div>

        {active && (
          <div className="border border-border bg-cream p-6">
            <p className="font-sans text-xs uppercase tracking-[0.15em] text-terracotta">
              {active.dayRange}
            </p>
            <p className="mt-2 font-display text-xl text-ink">{active.name}</p>
            <p className="mt-1 font-sans text-sm text-ink-muted">
              {active.country}
            </p>
            <p className="mt-4 font-sans text-xs text-ink-muted">
              Click a point on the map to see each stop.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}