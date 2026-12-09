// "Add to calendar". Each confirmed date gets one-tap links that open Google Calendar or Outlook
// with the event filled in, and a standard .ics file (made in the browser) for Apple Calendar and
// any other app. Only the event's name, date and official link go into these; nothing about the
// student. Month-only dates are left out (there's no day to put them on).
import type { Opportunity } from "../types/opportunity";
import { confirmedSteps, type PlanStep } from "./plan";

// Reminder lead time before each kind of date.
const ALARM: Record<PlanStep["kind"], string> = { deadline: "-P3D", opens: "-P1D", event: "-P1D", ends: "-P1D" };

const escapeText = (value: string) =>
  value.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

// RFC 5545 lines are at most 75 octets; longer ones continue on a line starting with a space.
function fold(line: string): string {
  const bytes = new TextEncoder();
  const parts: string[] = [];
  let current = "";
  for (const char of line) {
    if (bytes.encode(current + char).length > (parts.length ? 74 : 75)) {
      parts.push(current);
      current = "";
    }
    current += char;
  }
  parts.push(current);
  return parts.join("\r\n ");
}

const compact = (date: string) => date.replace(/-/g, "");
const nextDay = (date: string) => new Date(Date.parse(`${date}T12:00:00Z`) + 86400000).toISOString().slice(0, 10);

function summary(item: Opportunity, step: PlanStep): string {
  if (step.kind === "deadline") return `Deadline: ${item.name}`;
  if (step.kind === "opens") return `Applications open: ${item.name}`;
  if (step.kind === "ends") return `Ends: ${item.name}`;
  return item.name;
}

export interface CalendarDate {
  item: Opportunity;
  step: PlanStep;
  title: string;
}

// Every full date from `today` onwards, in the order the items come.
export function calendarDates(items: Opportunity[], today: string): CalendarDate[] {
  return items.flatMap((item) =>
    confirmedSteps(item)
      .filter((step) => step.date.length === 10 && step.date >= today)
      .map((step) => ({ item, step, title: summary(item, step) })),
  );
}

function details({ item, step }: CalendarDate): string {
  const time = step.kind === "event" && item.eventTime ? `${item.eventTime}. ` : "";
  return `${item.provider}. ${time}Check the official page for times and details: ${item.officialUrl}`;
}

export function googleLink(entry: CalendarDate): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: entry.title,
    dates: `${compact(entry.step.date)}/${compact(nextDay(entry.step.date))}`,
    details: details(entry),
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

export function outlookLink(entry: CalendarDate): string {
  const params = new URLSearchParams({
    path: "/calendar/action/compose",
    rru: "addevent",
    subject: entry.title,
    startdt: entry.step.date,
    enddt: nextDay(entry.step.date),
    allday: "true",
    body: details(entry),
  });
  return `https://outlook.live.com/calendar/0/deeplink/compose?${params}`;
}

// `now` is a full ISO timestamp, used for DTSTAMP.
export function icsFor(entries: CalendarDate[], now: string): string {
  const stamp = now.replace(/[-:]/g, "").replace(/\.\d+/, "").slice(0, 15) + "Z";
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Your Economics Year//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH"];
  for (const entry of entries) {
    const { item, step, title } = entry;
    lines.push(
      "BEGIN:VEVENT",
      `UID:${item.id}-${step.kind}-${step.date}@your-economics-year`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${compact(step.date)}`,
      `DTEND;VALUE=DATE:${compact(nextDay(step.date))}`,
      `SUMMARY:${escapeText(title)}`,
      `DESCRIPTION:${escapeText(details(entry))}`,
      `URL:${item.officialUrl}`,
      "TRANSP:TRANSPARENT",
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      `DESCRIPTION:${escapeText(title)}`,
      `TRIGGER:${ALARM[step.kind]}`,
      "END:VALARM",
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}

// The whole plan as one file. Only dates from `today` onwards go in.
export function buildCalendar(items: Opportunity[], today: string, now: string): { ics: string; count: number } {
  const entries = calendarDates(items, today);
  return { ics: icsFor(entries, now), count: entries.length };
}
