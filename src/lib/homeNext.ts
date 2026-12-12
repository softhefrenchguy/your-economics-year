// "Coming up first" on the home page: the soonest talk plus the next things a student can enter,
// each with its date and how long is left. The dates, cost and who can apply always come from the
// listing, so a card moves on or drops off by itself. Pure: "today" is passed in.
import type { Opportunity } from "../types/opportunity";
import { isTalk, kindWord, needsTeacher, placeLabel, shortProvider, whenLabel } from "./display";
import { confirmedSteps, type PlanStep } from "./plan";

// A plain-words line for the listings most likely to show. No dates and no prices
// in here. Anything not listed gets a line made from its data.
const details: Record<string, { line: string; opens?: string } | undefined> = {
  "lse-centre-for-macroeconomics-money-the-inside-story": {
    line: "Two Bank of England advisers speak at LSE",
    opens: "Tickets open",
  },
  "lse-martin-lewis-understand-causes": {
    line: "Martin Lewis speaks at LSE, in person or online",
    opens: "Ticket ballot opens",
  },
  "harvard-international-economics-essay-contest": { line: "Up to 1,500 words, entered online" },
  "iea-budget-challenge": { line: "Write a budget for the UK as a team" },
  "fitzwilliam-economics-essay-competition": { line: "Fitzwilliam College, Cambridge" },
};

export interface NextCard {
  item: Opportunity;
  when: string; // "Closes Tue 5 Jan,"
  left: string; // "24 days left", or empty on the day itself
  line: string; // "Up to 1,500 words, entered online"
}

const daysUntil = (date: string, today: string) =>
  Math.round((Date.parse(`${date}T12:00:00Z`) - Date.parse(`${today}T12:00:00Z`)) / 86400000);

const shortDay = (date: string) =>
  new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" })
    .format(new Date(`${date}T12:00:00Z`))
    .replace(",", "");

// The next thing a student has to do or turn up for, with a real day on it.
function nextStep(item: Opportunity, today: string): PlanStep | null {
  if (item.status === "closed" || (item.applicationDeadline && item.applicationDeadline < today)) return null;
  return confirmedSteps(item).find((step) => step.kind !== "ends" && step.date.length === 10 && step.date >= today) ?? null;
}

function toCard(item: Opportunity, step: PlanStep | null, today: string): NextCard {
  const detail = details[item.id];
  const line = `${detail?.line ?? `${kindWord(item)} by ${shortProvider(item)}, ${placeLabel(item)}`}`;
  const teacher = needsTeacher(item) ? ". Your teacher enters you" : "";
  // Only a month, or no date at all: say what we know and don't count days.
  if (!step) return { item, when: whenLabel(item), left: "", line: line + teacher };
  const days = daysUntil(step.date, today);
  const verb = step.kind === "deadline" ? "Closes" : step.kind === "event" ? "On" : (detail?.opens ?? (isTalk(item) ? "Booking opens" : "Opens"));
  const left = step.kind === "deadline" ? `${days} ${days === 1 ? "day" : "days"} left` : days === 1 ? "tomorrow" : `in ${days} days`;
  const when = days === 0 ? `${verb === "On" ? "It's on" : verb} today` : `${verb} ${shortDay(step.date)},`;
  // A card about tickets or a deadline still says which day a talk is.
  const talkDay = isTalk(item) && step.kind !== "event" && item.eventStart?.length === 10 ? `, ${shortDay(item.eventStart).replace(/ /g, "\u00a0")}` : "";
  return {
    item,
    when,
    left: days === 0 ? "" : left,
    line: line + talkDay + teacher,
  };
}

export function nextCards(items: Opportunity[], today: string, count = 4): NextCard[] {
  const dated = items
    .map((item) => ({ item, step: nextStep(item, today) }))
    .filter((entry): entry is { item: Opportunity; step: PlanStep } => entry.step !== null)
    .sort((a, b) => a.step.date.localeCompare(b.step.date) || a.item.name.localeCompare(b.item.name));
  const talk = dated.filter(({ item }) => isTalk(item)).slice(0, 1);
  // Things a student can enter today, not ones that open later.
  const rest = dated.filter(({ item, step }) => !isTalk(item) && step.kind === "deadline").slice(0, count - talk.length);
  // Short of those: fill up with whatever else is next.
  const picked = [...talk, ...rest];
  for (const entry of dated) if (picked.length < count && !picked.includes(entry)) picked.push(entry);
  return picked
    .sort((a, b) => a.step.date.localeCompare(b.step.date))
    .map(({ item, step }) => toCard(item, step, today));
}

// The same card for one listing, whatever its date looks like.
export const cardFor = (item: Opportunity, today: string): NextCard => toCard(item, nextStep(item, today), today);
