import Link from "next/link";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Navigation } from "@/components/layout/Navigation";
import { Container } from "@/components/shared/Container";
import { siteConfig } from "@/lib/constants";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border-subtle bg-cream/95 backdrop-blur-sm">
      <Container className="flex h-[4.5rem] items-center justify-between">
        <Link
          href="/"
          className="group flex flex-col gap-0.5"
          aria-label={`${siteConfig.name} — Home`}
        >
          <span className="font-display text-xl tracking-tight text-ink transition-colors group-hover:text-terracotta md:text-2xl">
            {siteConfig.name}
          </span>
          <span className="hidden font-sans text-[0.65rem] uppercase tracking-[0.25em] text-ink-muted sm:block">
            The Ancient Route
          </span>
        </Link>

        <div className="hidden lg:block">
          <Navigation />
        </div>

        <MobileMenu />
      </Container>
    </header>
  );
}