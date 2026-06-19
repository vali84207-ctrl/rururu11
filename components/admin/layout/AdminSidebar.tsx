"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { label: "Dashboard", href: "/admin", icon: "◈" },
  { label: "Tours", href: "/admin/tours", icon: "◇" },
  { label: "Bookings", href: "/admin/bookings", icon: "○" },
  { label: "Travelers", href: "/admin/travelers", icon: "◎" },
  { label: "Calendar", href: "/admin/calendar", icon: "▣" },
  { label: "Countries", href: "/admin/countries", icon: "◉" },
  { label: "Stories", href: "/admin/stories", icon: "◫" },
  { label: "Gallery", href: "/admin/gallery", icon: "▦" },
  { label: "Messages", href: "/admin/messages", icon: "◌" },
  { label: "Settings", href: "/admin/settings", icon: "◆" },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-[var(--admin-sidebar)] shrink-0 flex-col border-r border-[var(--admin-border)] bg-[var(--admin-surface)]">
      <div className="border-b border-[var(--admin-border)] px-5 py-5">
        <Link href="/admin" className="block">
          <span className="font-sans text-sm font-semibold text-[var(--admin-text)]">
            Silk Road
          </span>
          <span className="mt-0.5 block font-sans text-[0.65rem] uppercase tracking-[0.2em] text-[var(--admin-muted)]">
            Workspace
          </span>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="flex flex-col gap-0.5">
          {nav.map((item) => {
            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 rounded px-3 py-2.5 font-sans text-sm transition-colors ${
                    isActive
                      ? "bg-[var(--admin-bg)] font-medium text-[var(--admin-accent)]"
                      : "text-[var(--admin-muted)] hover:bg-[var(--admin-bg)] hover:text-[var(--admin-text)]"
                  }`}
                >
                  <span aria-hidden className="text-xs opacity-60">
                    {item.icon}
                  </span>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-[var(--admin-border)] px-5 py-4">
        <Link
          href="/"
          target="_blank"
          className="font-sans text-xs text-[var(--admin-muted)] transition-colors hover:text-[var(--admin-accent)]"
        >
          View website →
        </Link>
      </div>
    </aside>
  );
}