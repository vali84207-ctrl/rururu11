"use client";

import { useActionState } from "react";
import { submitBookingRequest } from "@/lib/domain/actions/booking";

type ContactFormProps = {
  tours: { slug: string; title: string }[];
  defaults?: {
    inquiry?: string;
    tour?: string;
    travelers?: string;
    dates?: string;
  };
};

export function ContactForm({ tours, defaults }: ContactFormProps) {
  const [state, action, pending] = useActionState(
    async (_prev: unknown, formData: FormData) => submitBookingRequest(formData),
    null
  );

  return (
    <form action={action} className="flex flex-col gap-6">
      {defaults?.tour && (
        <input type="hidden" name="tour" value={defaults.tour} />
      )}
      {defaults?.travelers && (
        <input type="hidden" name="travelers" value={defaults.travelers} />
      )}
      {defaults?.dates && (
        <input type="hidden" name="dates" value={defaults.dates} />
      )}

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
          defaultValue={defaults?.inquiry ?? "general"}
          className="border border-border bg-cream px-4 py-3 font-sans text-ink outline-none focus:border-terracotta"
        >
          <option value="general">General inquiry</option>
          <option value="tour">Question about a tour</option>
          <option value="custom-journey">Custom journey</option>
          <option value="press">Press & media</option>
        </select>
      </div>

      {tours.length > 0 && !defaults?.tour && (
        <div className="flex flex-col gap-2">
          <label htmlFor="tour-select" className="font-sans text-sm text-ink">
            Journey (optional)
          </label>
          <select
            id="tour-select"
            name="tour"
            className="border border-border bg-cream px-4 py-3 font-sans text-ink outline-none focus:border-terracotta"
          >
            <option value="">Select a journey</option>
            {tours.map((t) => (
              <option key={t.slug} value={t.slug}>
                {t.title}
              </option>
            ))}
          </select>
        </div>
      )}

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
        disabled={pending}
        className="self-start bg-terracotta px-8 py-4 font-sans text-sm font-medium tracking-wide text-cream transition-colors hover:bg-terracotta-deep disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send message"}
      </button>

      {state && (
        <p
          className={`font-sans text-sm ${state.success ? "text-sage" : "text-terracotta-deep"}`}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}