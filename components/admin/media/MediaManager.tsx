"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { MediaCard } from "@/components/admin/media/MediaCard";
import { MediaUploader } from "@/components/admin/media/MediaUploader";
import { SlotMediaCard } from "@/components/admin/media/SlotMediaCard";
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

  const slotSources = (slot: MediaSlotStatus) => {
    if (slot.mediaId) {
      return (resolvedSources[slot.mediaId] ?? []).filter((source) =>
        source.startsWith("/")
      );
    }

    return slot.hasLocalFile ? [slot.filepath] : [];
  };

  const statusLabel = (asset: MediaAsset) => {
    const sources = (resolvedSources[asset.id] ?? []).filter((source) =>
      source.startsWith("/")
    );
    if (sources.length > 0) return "Available";
    return "Awaiting upload";
  };

  return (
    <div className="space-y-8">
      <AdminCard>
        <h2 className="font-sans text-sm font-semibold text-[var(--admin-text)]">
          Upload media
        </h2>
        <p className="mt-2 font-sans text-xs text-[var(--admin-muted)]">
          Images are saved to <code>public/images/</code>. Previews use your
          browser — no Sharp required.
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
                  {slot.slotKey} ·{" "}
                  {slot.hasLocalFile ? "has file" : "needs upload"}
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
          Image slots
        </h2>
        <p className="mt-1 font-sans text-xs text-[var(--admin-muted)]">
          Upload directly to each slot. Missing images show an Upload image
          button — the interface stays usable.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categorySlots.map((slot) => (
            <SlotMediaCard
              key={slot.slotKey}
              slot={slot}
              sources={slotSources(slot)}
              onUpdated={refresh}
            />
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
              sources={(resolvedSources[asset.id] ?? []).filter((source) =>
                source.startsWith("/")
              )}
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