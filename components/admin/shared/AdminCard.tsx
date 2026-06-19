import type { ReactNode } from "react";

type AdminCardProps = {
  children: ReactNode;
  className?: string;
  padding?: boolean;
};

export function AdminCard({
  children,
  className = "",
  padding = true,
}: AdminCardProps) {
  return (
    <div
      className={`rounded-lg border border-[var(--admin-border)] bg-[var(--admin-surface)] ${padding ? "p-5" : ""} ${className}`}
    >
      {children}
    </div>
  );
}