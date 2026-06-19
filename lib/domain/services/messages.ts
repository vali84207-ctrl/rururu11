import { getState, updateState } from "@/lib/domain/store";

export function listMessages() {
  return [...getState().messages].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
}

export function updateMessageStatus(id: string, status: string) {
  let found = false;
  updateState((s) => ({
    ...s,
    messages: s.messages.map((m) => {
      if (m.id !== id) return m;
      found = true;
      return { ...m, status: status as typeof m.status };
    }),
  }));
  return found;
}