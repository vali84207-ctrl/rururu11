"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { toggleCountryActive } from "@/lib/admin/actions";

type CountryToggleProps = {
  countryId: string;
  isActive: boolean;
};

export function CountryToggle({ countryId, isActive }: CountryToggleProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => {
        startTransition(async () => {
          await toggleCountryActive(countryId);
          router.refresh();
        });
      }}
      className={`rounded px-3 py-1 font-sans text-xs font-medium uppercase transition-colors ${
        isActive
          ? "bg-[#dce8df] text-[#3d5c47] hover:opacity-80"
          : "bg-[#ebe4d8] text-[#8a8075] hover:opacity-80"
      }`}
    >
      {isActive ? "Active" : "Inactive"}
    </button>
  );
}