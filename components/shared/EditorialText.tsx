import type { ReactNode } from "react";

type EditorialTextProps = {
  children: ReactNode;
  size?: "body" | "lead" | "caption";
  className?: string;
};

const sizeClasses = {
  body: "text-[var(--text-body)] leading-relaxed",
  lead: "text-lg md:text-xl leading-relaxed",
  caption: "text-[var(--text-caption)] uppercase tracking-[0.15em]",
};

export function EditorialText({
  children,
  size = "body",
  className = "",
}: EditorialTextProps) {
  return (
    <p
      className={`font-sans text-ink-muted ${sizeClasses[size]} ${className}`}
    >
      {children}
    </p>
  );
}