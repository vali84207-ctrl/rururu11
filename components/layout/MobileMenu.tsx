"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Navigation } from "@/components/layout/Navigation";
import { secondaryNav } from "@/lib/constants";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex h-10 w-10 items-center justify-center border border-border text-ink"
      >
        <span className="sr-only">Menu</span>
        <span aria-hidden className="flex flex-col gap-1.5">
          <span
            className={`block h-px w-5 bg-ink transition-transform ${isOpen ? "translate-y-[7px] rotate-45" : ""}`}
          />
          <span
            className={`block h-px w-5 bg-ink transition-opacity ${isOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-px w-5 bg-ink transition-transform ${isOpen ? "-translate-y-[7px] -rotate-45" : ""}`}
          />
        </span>
      </button>

      {isOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 top-[4.5rem] z-40 bg-cream px-5 py-8"
        >
          <Navigation onNavigate={() => setIsOpen(false)} />
          <ul className="mt-8 flex flex-col gap-3 border-t border-border-subtle pt-8">
            {secondaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="font-sans text-sm text-ink-muted hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}