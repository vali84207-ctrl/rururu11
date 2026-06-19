import { getState, updateState } from "@/lib/domain/store";
import type { TimelineEntry } from "@/lib/domain/types";

const corridorByCountry: Record<string, string[]> = {
  "c-1": ["Samarkand", "Bukhara", "Khiva"],
  "c-2": ["Dushanbe", "Khorog", "Murghab"],
  "c-3": ["Bishkek", "Osh", "Song-Kul"],
  "c-4": ["Xi'an", "Dunhuang", "Kashgar"],
  "c-5": ["Isfahan", "Tabriz"],
  "c-6": ["Almaty"],
  "c-7": ["Ashgabat", "Merv"],
};

export function listCountries() {
  return [...getState().countries].sort((a, b) => a.name.localeCompare(b.name));
}

export function listActiveCountries() {
  return listCountries().filter((c) => c.isActive);
}

export function getActiveCountryNames(): string[] {
  return listActiveCountries().map((c) => c.name);
}

export function getActiveCorridor(): string[] {
  const state = getState();
  const activeIds = new Set(
    state.countries.filter((c) => c.isActive).map((c) => c.id)
  );

  const cities: string[] = [];
  for (const [countryId, countryCities] of Object.entries(corridorByCountry)) {
    if (activeIds.has(countryId)) {
      cities.push(...countryCities);
    }
  }

  return cities.length > 0 ? cities : state.corridor;
}

export function getActiveTimeline(): TimelineEntry[] {
  const state = getState();
  const activeIds = new Set(
    state.countries.filter((c) => c.isActive).map((c) => c.id)
  );

  return state.timeline
    .filter((entry) => activeIds.has(entry.countryId) || entry.era === "Today")
    .sort((a, b) => a.order - b.order);
}

export function toggleCountryActive(id: string): boolean {
  let found = false;
  updateState((s) => ({
    ...s,
    countries: s.countries.map((c) => {
      if (c.id !== id) return c;
      found = true;
      return { ...c, isActive: !c.isActive };
    }),
  }));
  return found;
}

export function getActiveDestinations() {
  const activeNames = new Set(
    getState().countries.filter((c) => c.isActive).map((c) => c.name)
  );

  return getState().destinations.filter((d) => activeNames.has(d.countryName));
}

export function getJourneyBuilderCountries() {
  return listActiveCountries().map((c) => ({
    name: c.name,
    code: c.code,
    region: c.region,
    tourCount: getState().tours.filter(
      (t) =>
        t.status === "published" &&
        t.countries.some((cn) => cn.toLowerCase() === c.name.toLowerCase())
    ).length,
  }));
}