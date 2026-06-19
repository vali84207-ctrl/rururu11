"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { MediaCard } from "@/components/admin/media/MediaCard";
import { MediaUploader } from "@/components/admin/media/MediaUploader";
import { AdminCard } from "@/components/admin/shared/AdminCard";
import type { MediaAsset, MediaCategory } from "@/types/media";
import type { MediaSlotStatus } from "@/lib/domain/services/media";

type MediaManagerProps = {
  assets: MediaAsset[];
  slots: MediaSlotStatus[];
  resolvedSources: Record<string, string[]>;
};

const categories: MediaCategory[] = [
  "hero",
  "tours",
  "countries",
  "culture",
  "travelers",
  "stories",
  "gallery",
];

export function MediaManager({
  assets,
  slots,
  resolvedSources,
}: MediaManagerProps) {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState<MediaCategory>("hero");
  const [selectedSlot, setSelectedSlot] = useState<string>("");

  const refresh = () => router.refresh();

  const categoryAssets = useMemo(
    () => assets.filter((asset) => asset.category === activeCategory),
    [assets, activeCategory]
  );

  const categorySlots = useMemo(
    () => slots.filter((slot) => slot.category === activeCategory),
    [slots, activeCategory]
  );

  const statusLabel = (asset: MediaAsset) => {
    const sources = resolvedSources[asset.id] ?? [];
    if (sources.length > 0) return "Available";
    if (asset.externalUrl) return "External fallback";
    return "Awaiting file";
  };

  return (
    <div className="space-y-8">
      <AdminCard>
        <h2 className="font-sans text-sm font-semibold text-[var(--admin-text)]">
          Upload media
        </h2>
        <p className="mt-2 font-sans text-xs text-[var(--admin-muted)]">
          Files are stored locally in <code>public/images/</code>. Metadata is
          saved to <code>data/media.json</code> until Supabase Storage is
          connected.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                setActiveCategory(category);
                setSelectedSlot("");
              }}
              className={`rounded px-3 py-1.5 font-sans text-xs capitalize transition-colors ${
                activeCategory === category
                  ? "bg-[var(--admin-accent)] text-white"
                  : "bg-[var(--admin-bg)] text-[var(--admin-muted)] hover:text-[var(--admin-text)]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {categorySlots.length > 0 && (
          <label className="mt-4 block">
            <span className="mb-1 block font-sans text-xs text-[var(--admin-muted)]">
              Assign to slot (optional)
            </span>
            <select
              value={selectedSlot}
              onChange={(event) => setSelectedSlot(event.target.value)}
              className="w-full rounded border border-[var(--admin-border)] bg-[var(--admin-surface)] px-3 py-2 font-sans text-sm text-[var(--admin-text)]"
            >
              <option value="">General upload</option>
              {categorySlots.map((slot) => (
                <option key={slot.slotKey} value={slot.slotKey}>
                  {slot.slotKey} · {slot.hasLocalFile ? "local" : "missing"}
                </option>
              ))}
            </select>
          </label>
        )}

        <div className="mt-4">
          <MediaUploader
            category={activeCategory}
            slotKey={selectedSlot || undefined}
            alt={
              categorySlots.find((slot) => slot.slotKey === selectedSlot)?.alt ??
              ""
            }
            onComplete={refresh}
          />
        </div>
      </AdminCard>

      <section>
        <h2 className="font-sans text-sm font-semibold text-[var(--admin-text)]">
          Registered slots
        </h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {categorySlots.map((slot) => (
            <AdminCard key={slot.slotKey}>
              <p className="font-sans text-sm font-medium text-[var(--admin-text)]">
                {slot.slotKey}
              </p>
              <p className="mt-1 font-sans text-xs text-[var(--admin-muted)]">
                {slot.filepath}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="rounded bg-[var(--admin-bg)] px-2 py-1 font-sans text-[0.65rem] text-[var(--admin-muted)]">
                  {slot.hasLocalFile ? "Local file" : "No local file"}
                </span>
                <span className="rounded bg-[var(--admin-bg)] px-2 py-1 font-sans text-[0.65rem] text-[var(--admin-muted)]">
                  {slot.hasUpload ? "Uploaded" : "Not uploaded"}
                </span>
                {slot.hasExternal && (
                  <span className="rounded bg-[var(--admin-bg)] px-2 py-1 font-sans text-[0.65rem] text-[var(--admin-muted)]">
                    External fallback
                  </span>
                )}
              </div>
            </AdminCard>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-sans text-sm font-semibold text-[var(--admin-text)]">
          Media library
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categoryAssets.map((asset) => (
            <MediaCard
              key={asset.id}
              asset={asset}
              sources={resolvedSources[asset.id] ?? [asset.filepath]}
              statusLabel={statusLabel(asset)}
              onUpdated={refresh}
            />
          ))}
        </div>
        {categoryAssets.length === 0 && (
          <p className="mt-4 font-sans text-sm text-[var(--admin-muted)]">
            No media metadata in this category yet.
          </p>
        )}
      </section>
    </div>
  );
}