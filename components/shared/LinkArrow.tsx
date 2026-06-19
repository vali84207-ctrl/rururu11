import Link from "next/link";

type LinkArrowProps = {
  href: string;
  children: string;
  className?: string;
};

export function LinkArrow({ href, children, className = "" }: LinkArrowProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 font-sans text-sm font-medium tracking-wide text-terracotta transition-colors hover:text-terracotta-deep ${className}`}
    >
      <span>{children}</span>
      <span
        aria-hidden
        className="transition-transform duration-[var(--duration-normal)] group-hover:translate-x-1"
      >
        →
      </span>
    </Link>
  );
}