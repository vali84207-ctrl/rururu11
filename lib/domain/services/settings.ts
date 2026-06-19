import { toContactConfig } from "@/lib/domain/mappers";
import { getState, updateState } from "@/lib/domain/store";
import type { AdminSettings } from "@/types/admin";

export function getSettings(): AdminSettings {
  return { ...getState().settings };
}

export function getContactConfig() {
  return toContactConfig(getState().settings);
}

export function updateSettings(data: Partial<AdminSettings>): AdminSettings {
  let updated: AdminSettings = getState().settings;
  updateState((s) => {
    updated = { ...s.settings, ...data };
    return { ...s, settings: updated };
  });
  return updated;
}