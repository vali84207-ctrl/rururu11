import { createInitialState } from "@/lib/domain/seed";
import type { DomainState } from "@/lib/domain/types";

let state: DomainState = createInitialState();

export function getState(): DomainState {
  return state;
}

export function updateState(mutator: (current: DomainState) => DomainState): DomainState {
  state = mutator(structuredClone(state));
  return state;
}

/** Reset store — useful for tests; replace with Supabase reads in production */
export function resetState(): void {
  state = createInitialState();
}