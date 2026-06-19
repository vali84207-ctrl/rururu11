import { getState } from "@/lib/domain/store";

export function listCalendarEntries() {
  return [...getState().calendar].sort((a, b) => a.date.localeCompare(b.date));
}