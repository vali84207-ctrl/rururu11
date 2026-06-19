import Link from "next/link";
import { Container } from "@/components/shared/Container";

const faqs = [
  {
    question: "How far in advance should I book?",
    answer:
      "Most travelers confirm 2–4 months ahead for peak season (April–June, September–October). Shoulder season trips can often be arranged in 4–6 weeks. We always tell you honestly what is still possible.",
  },
  {
    question: "What is included in the price?",
    answer:
      "Every quote breaks down clearly: accommodations, local guides, private transfers, entrance fees, and listed meals. International flights, visas, and personal expenses are separate — never buried in fine print.",
  },
  {
    question: "Do I need a visa for every country?",
    answer:
      "It depends on your passport and route. Uzbekistan, Kyrgyzstan, and Kazakhstan offer visa-free or e-visa entry for many nationalities. China and Iran require advance visas — we send a checklist and timeline after your consultation.",
  },
  {
    question: "How small are the groups?",
    answer:
      "Curated tours run with a maximum of 8 travelers. Private journeys are fully custom — solo, couples, families, or your own group. You choose.",
  },
  {
    question: "What if I need to change dates after booking?",
    answer:
      "Life happens. We rebook hotels and guides where possible and explain any supplier costs upfront. No automated penalties — a human handles your case.",
  },
  {
    question: "Is it safe to travel the Silk Road now?",
    answer:
      "We operate only in regions we assess continuously and where we have trusted local partners. Before you commit, we share current conditions for your specific route — honestly, not optimistically.",
  },
];

export function FAQ() {
  return (
    <section className="bg-cream py-[clamp(4rem,10vw,7rem)]">
      <Container size="narrow">
        <div className="mb-12 md:mb-16">
          <p className="mb-3 font-sans text-[0.7rem] font-medium uppercase tracking-[0.3em] text-terracotta">
            Before you book
          </p>
          <h2 className="font-display text-[clamp(1.75rem,4vw,2.75rem)] leading-tight text-ink">
            Questions travelers ask us
          </h2>
          <p className="mt-4 font-sans text-base leading-relaxed text-ink-muted">
            Practical answers — the kind you need before you send a deposit.
          </p>
        </div>

        <dl className="flex flex-col gap-8">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="border-b border-border-subtle pb-8 last:border-0"
            >
              <dt className="font-display text-lg text-ink md:text-xl">
                {faq.question}
              </dt>
              <dd className="mt-3 font-sans text-sm leading-relaxed text-ink-muted md:text-base">
                {faq.answer}
              </dd>
            </div>
          ))}
        </dl>

        <p className="mt-10 font-sans text-sm text-ink-muted">
          Still unsure?{" "}
          <Link
            href="/contact"
            className="font-medium text-terracotta transition-colors hover:text-terracotta-deep"
          >
            Ask us directly
          </Link>{" "}
          — we reply within one business day.
        </p>
      </Container>
    </section>
  );
}