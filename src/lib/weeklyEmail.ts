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
  html: string; // the designed version: inline-styled HTML that email apps can show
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

  const addedEntries = added.map((item) => {
    const next = confirmedSteps(item).find((step) => step.date.length === 10 && step.date >= today);
    return { item, step: next ?? null };
  });
  const html = emailHtml({ today, end, closing, happening, opening, added: addedEntries, ahead, subject, site });

  return {
    subject,
    html,
    body: out.join("\n\n") + "\n",
    counts: { closing: closing.length, happening: happening.length, opening: opening.length, added: added.length, ahead: ahead.length },
  };
}

// ---------- The designed email ----------
// Email apps ignore most CSS, so everything is tables and inline styles. Colours are the site's
// (DESIGN.md): paper, ink, pen red, highlighter yellow, pink for "free".
const C = {
  paper: "#faf7f0",
  card: "#ffffff",
  line: "#ece6d8",
  ink: "#16202f",
  muted: "#5b6472",
  red: "#c8102e",
  yellow: "#ffe45c",
  band: "#fff7e0",
  blue: "#eaf0fb",
  pink: "#ffd3ea",
  pinkInk: "#7d1450",
};
const FONT = "'Bricolage Grotesque', 'Segoe UI', Helvetica, Arial, sans-serif";
const esc = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const parts = (date: string) => {
  const d = new Date(`${date}T12:00:00Z`);
  const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-GB", { ...o, timeZone: "UTC" }).format(d);
  return { wd: f({ weekday: "short" }).toUpperCase(), day: f({ day: "numeric" }), mon: f({ month: "short" }).toUpperCase() };
};

function pill(text: string, bg: string, color: string): string {
  return `<span style="display:inline-block;background:${bg};color:${color};font:700 12px/1 ${FONT};padding:6px 9px;border-radius:999px;margin:0 6px 6px 0;">${esc(text)}</span>`;
}

function card(item: Opportunity, step: PlanStep | null, site: string): string {
  const talk = kindWord(item) === "Talk";
  const label = !step
    ? "New on the site"
    : { deadline: "Closes", event: talk ? "Talk" : "Happening", opens: talk ? "Tickets open" : "Applications open", ends: "Ends" }[step.kind];
  const tint = !step ? C.band : { deadline: "#ffe6ea", event: C.band, opens: C.blue, ends: C.band }[step.kind];
  const details: string[] = [];
  if (step?.kind === "event" && item.eventTime) details.push(item.eventTime);
  if (step?.kind === "opens" && talk && item.eventStart?.length === 10) details.push(`the talk is ${shortDay(item.eventStart)}`);
  const provider = shortProvider(item) !== item.name ? shortProvider(item) : "";
  const where = [provider, placeLabel(item)].filter(Boolean).join(" · ");
  const cost = costInline(item);
  const free = item.costType === "free";
  const pills = [
    pill(free ? "Free" : cost[0].toUpperCase() + cost.slice(1), free ? C.pink : "#f1ede4", free ? C.pinkInk : C.ink),
    whoTag(item) ? pill(whoTag(item)!, "#f1ede4", C.ink) : "",
    needsTeacher(item) ? pill("Teacher signs you up", "#f1ede4", C.ink) : "",
  ].join("");
  const link = listingLink(item, site);
  const date = step
    ? (() => {
        const p = parts(step.date);
        return `<table role="presentation" cellpadding="0" cellspacing="0" width="58" style="width:58px;background:${tint};border-radius:12px;">
<tr><td align="center" style="padding:9px 0 8px;">
<div style="font:800 11px/1 ${FONT};letter-spacing:.06em;color:${C.red};">${p.wd}</div>
<div style="font:800 26px/1.15 ${FONT};color:${C.ink};">${p.day}</div>
<div style="font:700 11px/1 ${FONT};letter-spacing:.06em;color:${C.muted};">${p.mon}</div>
</td></tr></table>`;
      })()
    : `<table role="presentation" cellpadding="0" cellspacing="0" width="58" style="width:58px;background:${tint};border-radius:12px;"><tr><td align="center" style="padding:16px 0;font:800 13px/1 ${FONT};color:${C.ink};">NEW</td></tr></table>`;
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:separate;background:${C.card};border:1px solid ${C.line};border-radius:16px;margin:0 0 12px;">
<tr>
<td width="74" valign="top" style="width:74px;padding:16px 0 16px 16px;">${date}</td>
<td valign="top" style="padding:15px 18px 12px 14px;">
<div style="font:800 12px/1.2 ${FONT};letter-spacing:.05em;text-transform:uppercase;color:${C.red};margin:0 0 5px;">${esc(label)}${details.length ? `<span style="color:${C.muted};font-weight:700;text-transform:none;letter-spacing:0;"> · ${esc(details.join(" · "))}</span>` : ""}</div>
<a href="${link}" style="font:800 18px/1.3 ${FONT};color:${C.ink};text-decoration:none;"><span style="color:${C.ink};">${esc(item.name)}</span></a>
<div style="font:400 14px/1.45 ${FONT};color:${C.muted};margin:4px 0 10px;">${esc(kindWord(item))}${where ? ` · ${esc(where)}` : ""}</div>
<div>${pills}</div>
<a href="${link}" style="display:inline-block;margin:4px 0 4px;background:${C.ink};color:#ffffff;font:700 14px/1 ${FONT};text-decoration:none;padding:11px 16px;border-radius:999px;"><span style="color:#ffffff;">See details &rarr;</span></a>
</td>
</tr></table>`;
}

function section(title: string, note: string, rows: string[]): string {
  if (!rows.length) return "";
  return `<tr><td style="padding:22px 0 10px;">
<div style="font:800 20px/1.25 ${FONT};color:${C.ink};">${esc(title)}</div>
${note ? `<div style="font:400 14px/1.4 ${FONT};color:${C.muted};margin-top:3px;">${esc(note)}</div>` : ""}
</td></tr>
<tr><td>${rows.join("\n")}</td></tr>`;
}

interface HtmlParts {
  today: string;
  end: string;
  closing: Entry[];
  happening: Entry[];
  opening: Entry[];
  added: { item: Opportunity; step: PlanStep | null }[];
  ahead: Entry[];
  subject: string;
  site: string;
}

function emailHtml(p: HtmlParts): string {
  const range = `${longDay(p.today)} to ${longDay(p.end)}`;
  const quiet = !p.closing.length && !p.happening.length && !p.opening.length && !p.added.length;
  const counts = [
    p.closing.length && `${p.closing.length} closing`,
    p.happening.length && `${p.happening.length} ${p.happening.length === 1 ? "talk" : "talks and events"}`,
    p.opening.length && `${p.opening.length} opening`,
    p.added.length && `${p.added.length} new`,
  ].filter(Boolean) as string[];
  const rows = (entries: Entry[]) => entries.map((e) => card(e.item, e.step, p.site));
  return `<!-- Your Economics Year weekly email -->
<div style="background:${C.paper};padding:0;margin:0;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.paper};">
<tr><td align="center" style="padding:24px 14px 32px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;">

<tr><td style="padding:0 0 18px;">
<a href="${p.site}/" style="text-decoration:none;color:${C.ink};">
<span style="display:inline-block;font:700 26px/1 Georgia, 'Times New Roman', serif;color:${C.ink};border-bottom:3px solid ${C.red};padding:0 2px 1px;vertical-align:middle;">E</span>
<span style="font:800 16px/1 ${FONT};color:${C.ink};vertical-align:middle;margin-left:8px;">Your Economics Year</span>
</a>
</td></tr>

<tr><td style="background:${C.band};border-radius:20px;padding:24px 22px 22px;">
<div style="font:700 13px/1.2 ${FONT};letter-spacing:.06em;text-transform:uppercase;color:${C.red};">This week's email</div>
<div style="font:800 30px/1.15 ${FONT};color:${C.ink};margin:8px 0 10px;">Your next <span style="background:${C.yellow};padding:0 4px;">two weeks</span></div>
<div style="font:400 16px/1.5 ${FONT};color:${C.ink};">What's on from ${esc(range)}, in date order.${counts.length ? ` <strong>${esc(counts.join(", "))}.</strong>` : ""}</div>
</td></tr>

${quiet ? `<tr><td style="padding:22px 0 0;font:400 16px/1.5 ${FONT};color:${C.ink};">Nothing closes or happens in the next two weeks. It's a good week for a book or a podcast: <a href="${p.site}/explore/" style="color:${C.ink};font-weight:700;"><span style="color:${C.ink};">there are some on Explore</span></a>.</td></tr>` : ""}
${section("Closing soon", "Get these in before the date.", rows(p.closing))}
${section("Talks and events", "", rows(p.happening))}
${section("Opening soon", "Put these in your calendar.", rows(p.opening))}
${section("New on the site", "Added this week.", p.added.map((a) => card(a.item, a.step, p.site)))}
${section("Further ahead", "The next deadlines after these two weeks.", rows(p.ahead))}

<tr><td style="padding:18px 0 0;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f1ede4;border-radius:16px;">
<tr><td style="padding:18px 20px;font:400 14px/1.55 ${FONT};color:${C.ink};">
<strong>Check the official page before you apply.</strong> Every date here comes from the organiser, but things change. Spot a wrong date? Email <a href="mailto:hello@youreconomicsyear.com" style="color:${C.ink};"><span style="color:${C.ink};">hello@youreconomicsyear.com</span></a> and we'll fix it.
</td></tr></table>
</td></tr>

<tr><td align="center" style="padding:22px 10px 0;">
<a href="${p.site}/explore/" style="display:inline-block;background:${C.yellow};color:${C.ink};font:800 15px/1 ${FONT};text-decoration:none;padding:13px 20px;border-radius:999px;"><span style="color:${C.ink};">See everything on the site</span></a>
<div style="font:400 12px/1.5 ${FONT};color:${C.muted};margin-top:16px;">You're getting this because you signed up for the weekly deadline email on youreconomicsyear.com. It's the only email we send.</div>
</td></tr>

</table>
</td></tr></table>
</div>`;
}
