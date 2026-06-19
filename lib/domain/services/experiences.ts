import { getState } from "@/lib/domain/store";

export function listExperiences() {
  return getState().experiences;
}