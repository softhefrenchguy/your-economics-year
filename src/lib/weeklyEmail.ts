// The weekly deadline email (sent through Buttondown, see alerts.ts). Drafted from the site's own
// listings by scripts/draft-weekly-email.mjs; a person reads every draft before it's sent.
//
// Rules, so the email never says more than the site does:
// - only dates the organiser has confirmed (dateConfidence "confirmed"); "last year" and expected
//   dates never appear as upcoming
// - only what the site shows (pass in the London / online / UK-wide list with live statuses)
// - every item links to its listing on the site, which links to the official page
// - nothing sponsored, nothing personal: everyone on the list gets the same email
import type { Opportunity } from "../types/opportunity";
import { confirmedSteps, type PlanStep } from "./plan";
import { costInline, kindWord, needsTeacher, placeLabel, shortProvider, whoTag } from "./display";
import { NEW_FOR_DAYS } from "./fresh";

export const SITE = "https://youreconomicsyear.com";
export const WINDOW_DAYS = 14;

const addDays = (date: string, days: number) =>
  new Date(Date.parse(`${date}T12:00:00Z`) + days * 86400000).toISOString().slice(0, 10);

// "Fri 18 Dec"
export const shortDay = (date: string) =>
  new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).format(
    new Date(`${date}T12:00:00Z`),
  );
const longDay = (date: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));

export const listingLink = (item: Opportunity, site = SITE) => `${site}/explore/?listing=${encodeURIComponent(item.id)}`;

interface Entry {
  item: Opportunity;
  step: PlanStep;
}

export interface WeeklyEmail {
  subject: string;
  body: string; // Markdown, as Buttondown takes it
  counts: { closing: number; happening: number; opening: number; added: number; ahead: number };
}

// One line per thing: what it is, who runs it, where, what it costs, and who can do it.
function meta(item: Opportunity): string {
  const parts = [kindWord(item), shortProvider(item) !== item.name ? shortProvider(item) : null, placeLabel(item), costInline(item)];
  const who = whoTag(item);
  if (who) parts.push(who);
  if (needsTeacher(item)) parts.push("your teacher signs you up");
  return parts.filter(Boolean).join(" · ");
}

function line(entry: Entry, site: string): string {
  const { item, step } = entry;
  const time = step.kind === "event" && item.eventTime ? `, ${item.eventTime}` : "";
  // A talk's "opens" date is when tickets come out; say when the talk itself is too.
  const talkDay = kindWord(item) === "Talk" && item.eventStart?.length === 10 ? ` (the talk is ${shortDay(item.eventStart)})` : "";
  const opens = kindWord(item) === "Talk" ? `tickets open ${shortDay(step.date)}${talkDay}` : `opens ${shortDay(step.date)}`;
  const when = { deadline: `closes ${shortDay(step.date)}`, event: `${shortDay(step.date)}${time}`, opens, ends: `ends ${shortDay(step.date)}` }[step.kind];
  return `- **[${item.name}](${listingLink(item, site)})**, ${when}  \n  ${meta(item)}`;
}

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

export function weeklyEmail(items: Opportunity[], today: string, site = SITE): WeeklyEmail {
  const end = addDays(today, WINDOW_DAYS - 1);
  const shown = items.filter((item) => item.status !== "closed" && item.dateConfidence === "confirmed");
  const inWindow = (date: string) => date.length === 10 && date >= today && date <= end;
  const steps: Entry[] = shown.flatMap((item) => confirmedSteps(item).map((step) => ({ item, step })));
  const byDate = (a: Entry, b: Entry) => a.step.date.localeCompare(b.step.date) || a.item.name.localeCompare(b.item.name);

  const closing = steps.filter((e) => e.step.kind === "deadline" && inWindow(e.step.date)).sort(byDate);
  const happening = steps.filter((e) => e.step.kind === "event" && inWindow(e.step.date)).sort(byDate);
  const opening = steps.filter((e) => e.step.kind === "opens" && inWindow(e.step.date)).sort(byDate);
  // New on the site this week, and not already listed above.
  const listed = new Set([...closing, ...happening, ...opening].map((e) => e.item.id));
  const weekAgo = addDays(today, -NEW_FOR_DAYS);
  const added = shown
    .filter((item) => item.addedOn && item.addedOn > weekAgo && item.addedOn <= today && !listed.has(item.id))
    .sort((a, b) => a.name.localeCompare(b.name));

  const out: string[] = [];
  out.push(
    `Here's what's on from ${longDay(today)} to ${longDay(end)}. Every date comes from the organiser's own page, so check it there before you apply.`,
  );
  const section = (title: string, entries: Entry[]) => {
    if (!entries.length) return;
    out.push(`## ${title}`, entries.map((e) => line(e, site)).join("\n"));
  };
  section("Closing in the next two weeks", closing);
  section("Talks and events in the next two weeks", happening);
  section("Opening in the next two weeks", opening);
  if (added.length) {
    out.push(
      "## New on the site this week",
      added
        .map((item) => {
          const next = confirmedSteps(item).find((step) => step.date.length === 10 && step.date >= today);
          return next ? line({ item, step: next }, site) : `- **[${item.name}](${listingLink(item, site)})**  \n  ${meta(item)}`;
        })
        .join("\n"),
    );
  }
  // Further ahead: the next few deadlines after the two weeks, so a quiet week still helps.
  const ahead = steps.filter((e) => e.step.kind === "deadline" && e.step.date.length === 10 && e.step.date > end).sort(byDate).slice(0, 3);
  if (!closing.length && !happening.length && !opening.length && !added.length) {
    out.push(`Nothing closes or happens in the next two weeks. It's a good week for a book or a podcast: there are some on [Explore](${site}/explore/).`);
  }
  if (ahead.length) out.push("## Further ahead: the next deadlines", ahead.map((e) => line(e, site)).join("\n"));
  out.push(
    "---",
    `Everything else, open now or opening later, is on [youreconomicsyear.com](${site}/explore/). Spot a wrong date? Email hello@youreconomicsyear.com and we'll fix it.`,
    "You're getting this because you signed up for the weekly deadline email on youreconomicsyear.com. It's the only email we send, and there's an unsubscribe link at the bottom.",
  );

  const bits = [
    closing.length && plural(closing.length, "deadline"),
    happening.length && plural(happening.length, happening.every((e) => kindWord(e.item) === "Talk") ? "talk" : "event"),
    opening.length && `${opening.length} opening`,
  ].filter(Boolean) as string[];
  const subject = bits.length ? `Next two weeks: ${bits.join(", ")}` : "Next two weeks in Year 12 economics";

  return {
    subject,
    body: out.join("\n\n") + "\n",
    counts: { closing: closing.length, happening: happening.length, opening: opening.length, added: added.length, ahead: ahead.length },
  };
}
