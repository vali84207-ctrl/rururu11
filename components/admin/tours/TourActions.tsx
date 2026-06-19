"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { AdminButton } from "@/components/admin/shared/AdminButton";
import {
  deleteTour,
  duplicateTour,
  updateTourStatus,
} from "@/lib/admin/actions";
import type { TourStatus } from "@/types/admin";

type TourActionsProps = {
  tourId: string;
  status: TourStatus;
};

export function TourActions({ tourId, status }: TourActionsProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function run(action: () => Promise<{ success: boolean }>, redirect?: string) {
    startTransition(async () => {
      await action();
      if (redirect) router.push(redirect);
      else router.refresh();
    });
  }

  return (
    <div className="flex flex-wrap gap-2">
      {status !== "published" && (
        <AdminButton
          variant="secondary"
          disabled={pending}
          onClick={() => run(() => updateTourStatus(tourId, "published"))}
        >
          Publish
        </AdminButton>
      )}
      {status === "published" && (
        <AdminButton
          variant="secondary"
          disabled={pending}
          onClick={() => run(() => updateTourStatus(tourId, "archived"))}
        >
          Archive
        </AdminButton>
      )}
      <AdminButton
        variant="secondary"
        disabled={pending}
        onClick={() =>
          run(async () => {
            const r = await duplicateTour(tourId);
            return r;
          })
        }
      >
        Duplicate
      </AdminButton>
      <AdminButton
        variant="danger"
        disabled={pending}
        onClick={() => {
          if (confirm("Delete this tour? This cannot be undone.")) {
            run(() => deleteTour(tourId), "/admin/tours");
          }
        }}
      >
        Delete
      </AdminButton>
    </div>
  );
}