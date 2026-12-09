// "Get started": a few questions that pick out listings and reading to begin with. The answers
// stay in this browser, like saves do. Nothing here is sent anywhere.
import type { Opportunity } from "../types/opportunity";
import type { Resource } from "../data/resources";
import { inTab, listDate, whoTag } from "./display";

export const interests = [
  { id: "money", label: "Money and banking", topics: ["Monetary Policy", "Banking", "Finance", "Risk"] },
  { id: "policy", label: "Government and policy", topics: ["Public Policy", "Fiscal Policy", "Labour Economics"] },
  { id: "business", label: "Business and start-ups", topics: ["Business", "Entrepreneurship", "Professional Services"] },
  { id: "world", label: "The world economy", topics: ["International Economics", "Development Economics", "Economic History"] },
  { id: "data", label: "Data and AI", topics: ["Data", "AI"] },
] as const;
export type InterestId = (typeof interests)[number]["id"];
export type School = "state" | "private" | "unsaid" | null;
export interface StartChoices {
  interests: InterestId[];
  school: School;
  finished: boolean;
}
export const noChoices: StartChoices = { interests: [], school: null, finished: false };

// The heading over the listings that match: "Matches money and banking", "Matches money and banking
// and data and AI", or for three or more, "Matches what you picked".
export function matchHeading(chosen: InterestId[]): string {
  const names = interests.filter((interest) => chosen.includes(interest.id)).map((interest) => interest.label.charAt(0).toLowerCase() + interest.label.slice(1));
  if (names.length === 0 || names.length > 2) return "Matches what you picked";
  return `Matches ${names.join(" and ")}`;
}

// How many of the chosen interests a listing touches.
export function interestScore(item: Opportunity, chosen: InterestId[]): number {
  return interests.filter((interest) => chosen.includes(interest.id) && interest.topics.some((topic) => item.topics.includes(topic)))
    .length;
}

// Listings to start with: open now, best match for the chosen interests first, then soonest.
// A private-school student isn't shown things only state-school students can enter; a
// state-school student sees those first among equals.
export function suggestListings(items: Opportunity[], choices: StartChoices, today: string, count = 5): Opportunity[] {
  return items
    .filter((item) => inTab(item, "open"))
    .filter((item) => !(choices.school === "private" && whoTag(item) === "state schools only"))
    .map((item) => {
      const at = listDate(item);
      const date = at && !at.lastYear && at.date >= today ? at.date : "9999";
      const stateOnly = choices.school === "state" && whoTag(item) === "state schools only" ? 1 : 0;
      return { item, date, score: interestScore(item, choices.interests) * 2 + stateOnly };
    })
    .sort((a, b) => b.score - a.score || a.date.localeCompare(b.date) || a.item.name.localeCompare(b.item.name))
    .slice(0, count)
    .map(({ item }) => item);
}

// Reading to start with: the easy ways in, a mix of books, podcasts and a free course.
export function suggestReads(all: Resource[], count = 5): Resource[] {
  const easy = all.filter((item) => item.level === "start");
  const take = (kind: Resource["kind"], n: number) => easy.filter((item) => item.kind === kind).slice(0, n);
  return [...take("book", 2), ...take("podcast", 2), ...take("course", 1)].slice(0, count);
}

const key = "your-economics-year:start:v1";
const interestIds = interests.map((interest) => interest.id) as string[];
export const startStore = {
  load(): StartChoices {
    try {
      const value = JSON.parse(localStorage.getItem(key) ?? "null") as Partial<StartChoices> | null;
      if (!value || typeof value !== "object") return noChoices;
      return {
        interests: Array.isArray(value.interests)
          ? (value.interests.filter((id) => interestIds.includes(id as string)) as InterestId[])
          : [],
        school: value.school === "state" || value.school === "private" || value.school === "unsaid" ? value.school : null,
        finished: value.finished === true,
      };
    } catch {
      return noChoices;
    }
  },
  save(choices: StartChoices): boolean {
    try {
      localStorage.setItem(key, JSON.stringify(choices));
      return true;
    } catch {
      return false;
    }
  },
};

// Books, podcasts and courses the student wants to get to (not the same as "done").
const wantKey = "your-economics-year:want-to-read:v1";
export const wantStore = {
  load(): string[] {
    try {
      const value: unknown = JSON.parse(localStorage.getItem(wantKey) ?? "[]");
      return Array.isArray(value) ? [...new Set(value.filter((id): id is string => typeof id === "string"))] : [];
    } catch {
      return [];
    }
  },
  save(ids: string[]): boolean {
    try {
      localStorage.setItem(wantKey, JSON.stringify(ids));
      return true;
    } catch {
      return false;
    }
  },
};
