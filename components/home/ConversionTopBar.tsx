import type { ContactConfig } from "@/lib/domain/types";

type ConversionTopBarProps = {
  contact: ContactConfig;
};

export function ConversionTopBar({ contact }: ConversionTopBarProps) {
  return (
    <div className="sticky top-[4.5rem] z-40 border-b border-border-subtle bg-cream/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[var(--container-wide)] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-2.5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-sans text-xs text-ink-muted">
          <a
            href={contact.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-terracotta"
          >
            WhatsApp · {contact.whatsapp.display}
          </a>
          <span aria-hidden className="hidden text-border sm:inline">
            |
          </span>
          <a
            href={contact.email.href}
            className="transition-colors hover:text-terracotta"
          >
            {contact.email.address}
          </a>
          <span aria-hidden className="hidden text-border md:inline">
            |
          </span>
          <span className="hidden md:inline">{contact.support}</span>
        </div>

        <div className="flex items-center gap-2 font-sans text-xs text-ink-muted">
          <span className="uppercase tracking-[0.15em]">Languages</span>
          <span aria-hidden>·</span>
          <span>{contact.languages.join(" · ")}</span>
        </div>
      </div>
    </div>
  );
}