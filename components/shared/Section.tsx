import type { ReactNode } from "react";

type SectionProps = {
  children: ReactNode;
  id?: string;
  className?: string;
  background?: "default" | "parchment" | "indigo" | "cream";
};

const backgroundClasses = {
  default: "bg-transparent",
  parchment: "bg-parchment",
  indigo: "bg-indigo-deep text-cream",
  cream: "bg-cream",
};

export function Section({
  children,
  id,
  className = "",
  background = "default",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-[var(--section-padding-y)] ${backgroundClasses[background]} ${className}`}
    >
      {children}
    </section>
  );
}