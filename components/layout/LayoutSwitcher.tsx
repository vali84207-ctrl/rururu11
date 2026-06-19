"use client";

import { usePathname } from "next/navigation";
import { SiteLayout } from "@/components/layout/SiteLayout";

type LayoutSwitcherProps = {
  children: React.ReactNode;
};

export function LayoutSwitcher({ children }: LayoutSwitcherProps) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return <>{children}</>;
  }

  return <SiteLayout>{children}</SiteLayout>;
}