import { Container } from "@/components/shared/Container";

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description: string;
  align?: "left" | "center";
};

export function PageHeader({
  eyebrow,
  title,
  description,
  align = "left",
}: PageHeaderProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <header className="border-b border-border-subtle bg-cream pb-12 pt-16 md:pb-16 md:pt-24">
      <Container size="narrow" className={alignClass}>
        {eyebrow && (
          <p className="mb-4 font-sans text-xs font-medium uppercase tracking-[0.2em] text-terracotta">
            {eyebrow}
          </p>
        )}
        <h1 className="font-display text-[var(--text-headline)] leading-[1.1] text-ink">
          {title}
        </h1>
        <p className="mt-6 font-sans text-lg leading-relaxed text-ink-muted">
          {description}
        </p>
      </Container>
    </header>
  );
}