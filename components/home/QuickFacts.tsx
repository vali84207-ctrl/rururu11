import { Container } from "@/components/shared/Container";

const facts = [
  { value: "10+", label: "Years on the road" },
  { value: "500+", label: "Travelers guided" },
  { value: "7", label: "Countries covered" },
  { value: "4.9/5", label: "Average review" },
];

export function QuickFacts() {
  return (
    <section
      aria-label="Company credentials"
      className="border-b border-border-subtle bg-cream"
    >
      <Container>
        <ul className="grid grid-cols-2 gap-6 py-8 md:grid-cols-4 md:gap-8 md:py-10">
          {facts.map((fact) => (
            <li key={fact.label} className="text-center md:text-left">
              <p className="font-display text-2xl text-ink md:text-3xl">
                {fact.value}
              </p>
              <p className="mt-1 font-sans text-xs uppercase tracking-[0.15em] text-ink-muted">
                {fact.label}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}