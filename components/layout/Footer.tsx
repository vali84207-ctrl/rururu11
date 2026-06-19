import Link from "next/link";
import { Container } from "@/components/shared/Container";
import { footerNav, siteConfig } from "@/lib/constants";
import { getActiveCorridor } from "@/lib/domain/services/countries";

export async function Footer() {
  const corridor = await getActiveCorridor();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-indigo-deep text-cream">
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="font-display text-2xl text-cream">{siteConfig.name}</p>
            <p className="mt-4 max-w-md font-sans text-sm leading-relaxed text-sand/80">
              {siteConfig.description}
            </p>
          </div>

          <div>
            <p className="mb-4 font-sans text-xs font-medium uppercase tracking-[0.2em] text-gold">
              Explore
            </p>
            <ul className="flex flex-col gap-2">
              {footerNav.explore.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-sans text-sm text-sand/80 transition-colors hover:text-cream"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 font-sans text-xs font-medium uppercase tracking-[0.2em] text-gold">
              Company
            </p>
            <ul className="flex flex-col gap-2">
              {footerNav.company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-sans text-sm text-sand/80 transition-colors hover:text-cream"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-indigo pt-8">
          <p className="mb-3 font-sans text-xs uppercase tracking-[0.2em] text-gold">
            The Corridor
          </p>
          <p className="font-sans text-sm leading-loose text-sand/60">
            {corridor.join(" · ")}
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-indigo pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-sans text-xs text-sand/50">
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <p className="font-sans text-xs text-sand/50">
            Crafted for travelers who follow the road, not the brochure.
          </p>
        </div>
      </Container>
    </footer>
  );
}