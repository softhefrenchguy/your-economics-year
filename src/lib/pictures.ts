// Which drawing goes with a listing, so it looks the same on the home page, in Explore, in My plan
// and when it's opened. Worked out from the listing's kind and topics; a few are picked by hand.
import type { Opportunity, Topic } from "../types/opportunity";

export type PictureId = "bank" | "essay" | "budget" | "college" | "trophy" | "coin" | "globe" | "robot" | "mic" | "shop" | "chart" | "book";

const byHand: Record<string, PictureId | undefined> = {
  "iea-budget-challenge": "budget",
  "fitzwilliam-economics-essay-competition": "college",
  "ucl-masterclass-history-politics-economics": "college",
  "lse-hayek-programme-in-economics-and-liberal-political-econo-2": "coin", // Bitcoin or gold
};

// Some kinds always look the same, whatever the topic.
const byKind: Partial<Record<Opportunity["type"], PictureId>> = {
  Competition: "trophy",
  "Essay competition": "essay",
  "Summer school": "college",
};

// Otherwise the first of these the listing is about.
const byTopic: [PictureId, Topic[]][] = [
  ["globe", ["International Economics", "Development Economics"]],
  ["book", ["Economic History"]],
  ["robot", ["AI"]],
  ["bank", ["Monetary Policy", "Banking"]],
  ["shop", ["Business", "Entrepreneurship"]],
  ["chart", ["Data"]],
];

const fallback: Partial<Record<Opportunity["type"], PictureId>> = {
  "Taster / event": "mic",
  "University programme": "college",
  "Mentoring / development": "college",
};

export function pictureFor(item: Opportunity): PictureId {
  return (
    byHand[item.id] ??
    byKind[item.type] ??
    byTopic.find(([, topics]) => topics.some((topic) => item.topics.includes(topic)))?.[0] ??
    fallback[item.type] ??
    "coin"
  );
}
