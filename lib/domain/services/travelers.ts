import { getState } from "@/lib/domain/store";

export function listTravelers() {
  return [...getState().travelers].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
}

export function getTravelerById(id: string) {
  return getState().travelers.find((t) => t.id === id) ?? null;
}