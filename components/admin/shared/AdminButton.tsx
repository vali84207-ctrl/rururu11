import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";

type AdminButtonProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  href?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
};

const variants: Record<Variant, string> = {
  primary: "bg-[var(--admin-accent)] text-white hover:bg-[var(--admin-accent-hover)]",
  secondary: "border border-[var(--admin-border)] bg-white text-[var(--admin-text)] hover:bg-[var(--admin-bg)]",
  ghost: "text-[var(--admin-muted)] hover:bg-[var(--admin-bg)] hover:text-[var(--admin-text)]",
  danger: "bg-[var(--admin-danger)] text-white hover:opacity-90",
};

export function AdminButton({
  children,
  variant = "primary",
  className = "",
  href,
  type = "button",
  onClick,
  disabled,
}: AdminButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded px-4 py-2 font-sans text-sm font-medium transition-colors disabled:opacity-50 ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}