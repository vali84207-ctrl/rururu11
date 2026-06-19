import { JourneyStep } from "@/components/journey/JourneyStep";
import type { JourneyStep as JourneyStepType } from "@/types";

const baseSteps: JourneyStepType[] = [
  {
    id: "destinations",
    type: "destination",
    order: 1,
    title: "Choose your corridor",
    description:
      "Select the regions and cities you want to traverse — from the Taklamakan's edge to the Registan's center.",
  },
  {
    id: "experiences",
    type: "experience",
    order: 2,
    title: "Define the moments",
    description:
      "Add the experiences that matter to you: a dawn visit to a madrasa, a homestay in a Pamiri village, a day in a bazaar.",
  },
  {
    id: "duration",
    type: "duration",
    order: 3,
    title: "Set your rhythm",
    description:
      "Two weeks or six. Fast-moving or slow. We shape the route around how you actually travel.",
  },
  {
    id: "travel-style",
    type: "travel-style",
    order: 4,
    title: "Tell us how you move",
    description:
      "Solo, pair, small group. Overland or mixed. Your preferences shape every segment of the itinerary.",
  },
];

type JourneyBuilderPreviewProps = {
  countries?: { name: string; tourCount: number }[];
  tours?: { slug: string; title: string }[];
};

export function JourneyBuilderPreview({
  countries = [],
  tours = [],
}: JourneyBuilderPreviewProps) {
  const corridorNames =
    countries.length > 0
      ? countries.map((c) => c.name).join(", ")
      : "the Silk Road corridor";

  const builderSteps = baseSteps.map((step) =>
    step.id === "destinations"
      ? {
          ...step,
          description: `Select from ${corridorNames}${
            tours.length > 0
              ? ` — or start from a curated route like ${tours[0].title}.`
              : "."
          }`,
        }
      : step
  );

  return (
    <div className="border border-border bg-cream p-6 md:p-10">
      <p className="mb-8 font-sans text-xs font-medium uppercase tracking-[0.2em] text-terracotta">
        How it works
      </p>
      {builderSteps.map((step, index) => (
        <JourneyStep key={step.id} step={step} isActive={index === 0} />
      ))}
    </div>
  );
}