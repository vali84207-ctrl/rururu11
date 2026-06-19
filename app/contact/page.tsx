import { Container } from "@/components/shared/Container";
import { PageHeader } from "@/components/shared/PageHeader";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact",
  description:
    "Get in touch about Silk Road tours, custom journeys, or general inquiries. We respond within two business days.",
  path: "/contact",
});

const inquiryTypes = [
  { value: "general", label: "General inquiry" },
  { value: "tour", label: "Question about a tour" },
  { value: "custom-journey", label: "Custom journey" },
  { value: "press", label: "Press & media" },
] as const;

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get in Touch"
        title="Start the conversation"
        description="Tell us where you want to go, how long you have, and what kind of traveler you are. No commitment — just a conversation about the road."
      />

      <section className="py-[var(--section-padding-y)]">
        <Container size="narrow">
          <form className="flex flex-col gap-6" action="#" method="post">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="font-sans text-sm text-ink">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className="border border-border bg-cream px-4 py-3 font-sans text-ink outline-none focus:border-terracotta"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="font-sans text-sm text-ink">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="border border-border bg-cream px-4 py-3 font-sans text-ink outline-none focus:border-terracotta"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="inquiry" className="font-sans text-sm text-ink">
                Inquiry type
              </label>
              <select
                id="inquiry"
                name="inquiry"
                className="border border-border bg-cream px-4 py-3 font-sans text-ink outline-none focus:border-terracotta"
              >
                {inquiryTypes.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="font-sans text-sm text-ink">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                required
                placeholder="Where do you want to go? How many days do you have?"
                className="resize-y border border-border bg-cream px-4 py-3 font-sans text-ink outline-none focus:border-terracotta"
              />
            </div>

            <button
              type="submit"
              className="self-start bg-terracotta px-8 py-4 font-sans text-sm font-medium tracking-wide text-cream transition-colors hover:bg-terracotta-deep"
            >
              Send message
            </button>

            <p className="font-sans text-sm text-ink-muted">
              Form submission will be connected when the backend is ready.
            </p>
          </form>
        </Container>
      </section>
    </>
  );
}