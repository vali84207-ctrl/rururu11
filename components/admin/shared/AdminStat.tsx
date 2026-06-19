import Link from "next/link";

type AdminStatProps = {
  label: string;
  value: string | number;
  href?: string;
  highlight?: boolean;
};

export function AdminStat({ label, value, href, highlight }: AdminStatProps) {
  const content = (
    <div
      className={`rounded-lg border border-[var(--admin-border)] bg-[var(--admin-surface)] p-5 transition-colors ${href ? "hover:border-[var(--admin-accent)]" : ""}`}
    >
      <p className="font-sans text-xs uppercase tracking-wide text-[var(--admin-muted)]">
        {label}
      </p>
      <p
        className={`mt-2 font-sans text-2xl font-semibold ${highlight ? "text-[var(--admin-accent)]" : "text-[var(--admin-text)]"}`}
      >
        {value}
      </p>
    </div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
}