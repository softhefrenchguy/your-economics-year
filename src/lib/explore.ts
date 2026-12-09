// Explore: the picks at the top of the list. Everything here is worked out from the listings and
// the student's own Get started answers on this device; nothing is sent anywhere, and nothing is
// ever placed here because someone paid for it.
import type { Opportunity } from "../types/opportunity";
import type { Resource, ResourceKind } from "../data/resources";
import { inTab, listDate, whoTag } from "./display";
import { interestScore, type StartChoices } from "./start";

// "For you": open listings that touch at least one of the interests picked, best match first,
// then soonest (last year's dates and "any time" go last). A private-school student isn't shown
// things only state-school students can enter.
export function forYouPicks(items: Opportunity[], choices: StartChoices, count = 4): Opportunity[] {
  if (!choices.interests.length) return [];
  return items
    .filter((item) => inTab(item, "open"))
    .filter((item) => !(choices.school === "private" && whoTag(item) === "state schools only"))
    .map((item, index) => {
      const at = listDate(item);
      return { item, index, date: at && !at.lastYear ? at.date : "9999", score: interestScore(item, choices.interests) };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.date.localeCompare(b.date) || a.index - b.index)
    .slice(0, count)
    .map((entry) => entry.item);
}

// "Free and coming up soon": the next free things with a real date from today on, soonest first.
// Our own pick by date, so it's never an advert.
export function freeSoon(items: Opportunity[], today: string, skip: Set<string>, count = 3): Opportunity[] {
  return items
    .filter((item) => inTab(item, "open") && item.costType === "free" && !skip.has(item.id))
    .map((item) => ({ item, at: listDate(item) }))
    .filter(({ at }) => at && !at.lastYear && at.date.length === 10 && at.date >= today)
    .sort((a, b) => a.at!.date.localeCompare(b.at!.date))
    .slice(0, count)
    .map(({ item }) => item);
}

// The tabs at the top of Explore: things to do, or one kind of reading.
export type ExploreTab = "all" | "do" | "book" | "podcast" | "learn";
export const readKinds: Record<Exclude<ExploreTab, "all" | "do">, ResourceKind[]> = {
  book: ["book"],
  podcast: ["podcast"],
  learn: ["course", "website"],
};

// Three easy ways in for the "weeks when nothing's on" row: a book, a podcast and a site or course.
export function readSampler(all: Resource[]): Resource[] {
  const easy = all.filter((item) => item.level === "start");
  const first = (kinds: ResourceKind[]) => easy.find((item) => kinds.includes(item.kind));
  return [first(["book"]), first(["podcast"]), first(["website", "course"])].filter((item): item is Resource => Boolean(item));
}

// Search for reading, the same way as for listings: every word has to appear somewhere.
export function matchesResource(item: Resource, query: string): boolean {
  const fold = (text: string) => text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/['’]/g, "");
  const words = fold(query).split(/[^a-z0-9£$+]+/).filter(Boolean);
  const text = fold(`${item.title} ${item.by} ${item.why} ${item.kind}`);
  return words.every((word) => text.includes(word));
}
