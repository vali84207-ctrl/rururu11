"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ctaNav, primaryNav } from "@/lib/constants";

type NavigationProps = {
  onNavigate?: () => void;
};

export function Navigation({ onNavigate }: NavigationProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary navigation">
      <ul className="flex flex-col gap-1 lg:flex-row lg:items-center lg:gap-8">
        {primaryNav.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                className={`block py-2 font-sans text-sm tracking-wide transition-colors lg:py-0 ${
                  isActive
                    ? "text-terracotta"
                    : "text-ink hover:text-terracotta"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
        <li className="lg:ml-2">
          <Link
            href={ctaNav.href}
            onClick={onNavigate}
            className="mt-2 inline-flex border border-terracotta px-5 py-2.5 font-sans text-sm font-medium tracking-wide text-terracotta transition-colors hover:bg-terracotta hover:text-cream lg:mt-0"
          >
            {ctaNav.label}
          </Link>
        </li>
      </ul>
    </nav>
  );
}