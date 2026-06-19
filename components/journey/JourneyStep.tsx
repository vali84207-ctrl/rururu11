import type { JourneyStep as JourneyStepType } from "@/types";

type JourneyStepProps = {
  step: JourneyStepType;
  isActive?: boolean;
};

export function JourneyStep({ step, isActive = false }: JourneyStepProps) {
  return (
    <div
      className={`flex gap-4 border-l-2 pl-6 transition-colors ${
        isActive ? "border-terracotta" : "border-border"
      }`}
    >
      <div className="flex-1 pb-8">
        <span className="font-sans text-xs uppercase tracking-[0.2em] text-ink-muted">
          Step {step.order}
        </span>
        <h3
          className={`mt-2 font-display text-lg ${isActive ? "text-terracotta" : "text-ink"}`}
        >
          {step.title}
        </h3>
        <p className="mt-2 font-sans text-sm leading-relaxed text-ink-muted">
          {step.description}
        </p>
      </div>
    </div>
  );
}