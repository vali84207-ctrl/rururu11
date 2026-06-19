import { toHomeStory, toPublicStory } from "@/lib/domain/mappers";
import { getState } from "@/lib/domain/store";
export function listPublishedStories() {
  return getState()
    .stories.filter((s) => s.status === "published")
    .map(toPublicStory);
}

export function getHomeStories() {
  return getState()
    .stories.filter((s) => s.status === "published")
    .slice(0, 3)
    .map((s, i) => toHomeStory(s, i));
}

export function listStoriesAdmin() {
  return [...getState().stories].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
}