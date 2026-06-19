"use client";

import { useState, useTransition } from "react";
import { AdminButton } from "@/components/admin/shared/AdminButton";
import { AdminCard } from "@/components/admin/shared/AdminCard";
import { AdminInput } from "@/components/admin/shared/AdminInput";
import { createTour, updateTour } from "@/lib/admin/actions";
import type { AdminTour } from "@/types/admin";

type TourFormProps = {
  tour?: AdminTour;
  mode: "create" | "edit";
};

export function TourForm({ tour, mode }: TourFormProps) {
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState("");

  function handleSubmit(formData: FormData) {
    startTransition(async () => {
      const countries = (formData.get("countries") as string)
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean);
      const included = (formData.get("included") as string)
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean);
      const excluded = (formData.get("excluded") as string)
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean);
      const images = (formData.get("images") as string)
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean);
      const videos = (formData.get("videos") as string)
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean);

      const data = {
        slug: formData.get("slug") as string,
        title: formData.get("title") as string,
        countries,
        durationDays: Number(formData.get("durationDays")),
        durationNights: Number(formData.get("durationNights")),
        season: formData.get("season") as string,
        price: Number(formData.get("price")),
        description: formData.get("description") as string,
        itinerary: tour?.itinerary ?? [],
        included,
        excluded,
        images,
        videos,
        status: (formData.get("status") as AdminTour["status"]) ?? "draft",
      };

      const result =
        mode === "create"
          ? await createTour(data)
          : await updateTour(tour!.id, data);

      setMessage(result.message);
    });
  }

  return (
    <form action={handleSubmit} className="flex flex-col gap-6">
      <AdminCard>
        <h2 className="mb-5 font-sans text-sm font-semibold text-[var(--admin-text)]">
          Basic info
        </h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <AdminInput
            label="Title"
            name="title"
            defaultValue={tour?.title}
            required
          />
          <AdminInput
            label="Slug"
            name="slug"
            defaultValue={tour?.slug}
            hint="URL: /tours/your-slug"
            required
          />
          <AdminInput
            label="Countries"
            name="countries"
            defaultValue={tour?.countries.join(", ")}
            placeholder="Uzbekistan, Kyrgyzstan"
            required
          />
          <AdminInput
            label="Season"
            name="season"
            defaultValue={tour?.season}
            placeholder="March – November"
          />
          <AdminInput
            label="Duration (days)"
            name="durationDays"
            type="number"
            defaultValue={tour?.durationDays}
            required
          />
          <AdminInput
            label="Duration (nights)"
            name="durationNights"
            type="number"
            defaultValue={tour?.durationNights}
            required
          />
          <AdminInput
            label="Price (USD)"
            name="price"
            type="number"
            defaultValue={tour?.price}
            required
          />
          <div>
            <label
              htmlFor="status"
              className="font-sans text-xs font-medium uppercase tracking-wide text-[var(--admin-muted)]"
            >
              Status
            </label>
            <select
              id="status"
              name="status"
              defaultValue={tour?.status ?? "draft"}
              className="mt-1.5 w-full rounded border border-[var(--admin-border)] bg-white px-3 py-2 font-sans text-sm"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="archived">Archived</option>
            </select>
          </div>
        </div>
        <div className="mt-5">
          <AdminInput
            label="Description"
            name="description"
            multiline
            rows={5}
            defaultValue={tour?.description}
            required
          />
        </div>
      </AdminCard>

      <AdminCard>
        <h2 className="mb-5 font-sans text-sm font-semibold text-[var(--admin-text)]">
          Included & excluded
        </h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <AdminInput
            label="Included (one per line)"
            name="included"
            multiline
            rows={6}
            defaultValue={tour?.included.join("\n")}
          />
          <AdminInput
            label="Excluded (one per line)"
            name="excluded"
            multiline
            rows={6}
            defaultValue={tour?.excluded.join("\n")}
          />
        </div>
      </AdminCard>

      <AdminCard>
        <h2 className="mb-5 font-sans text-sm font-semibold text-[var(--admin-text)]">
          Media
        </h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <AdminInput
            label="Image URLs (one per line)"
            name="images"
            multiline
            rows={4}
            defaultValue={tour?.images.join("\n")}
            hint="Connect Supabase Storage for uploads"
          />
          <AdminInput
            label="Video URLs (one per line)"
            name="videos"
            multiline
            rows={4}
            defaultValue={tour?.videos.join("\n")}
          />
        </div>
      </AdminCard>

      {tour && tour.itinerary.length > 0 && (
        <AdminCard>
          <h2 className="mb-3 font-sans text-sm font-semibold text-[var(--admin-text)]">
            Itinerary preview
          </h2>
          <p className="mb-4 font-sans text-xs text-[var(--admin-muted)]">
            Full itinerary editor connects with Supabase. Showing saved days:
          </p>
          <ul className="flex flex-col gap-2">
            {tour.itinerary.map((day) => (
              <li
                key={day.day}
                className="rounded border border-[var(--admin-border)] px-3 py-2 font-sans text-sm"
              >
                <span className="font-medium text-[var(--admin-accent)]">
                  Day {day.day}
                </span>{" "}
                — {day.title} · {day.location}
              </li>
            ))}
          </ul>
        </AdminCard>
      )}

      <div className="flex items-center gap-4">
        <AdminButton type="submit" disabled={pending}>
          {pending ? "Saving…" : mode === "create" ? "Create tour" : "Save changes"}
        </AdminButton>
        {message && (
          <p className="font-sans text-sm text-[var(--admin-success)]">{message}</p>
        )}
      </div>
    </form>
  );
}