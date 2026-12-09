import { describe, expect, it } from "vitest";
import { opportunities } from "../data/opportunities";
import type { Opportunity } from "../types/opportunity";
import { availableInLondon, withEffectiveStatus } from "./opportunities";
import { weeklyEmail } from "./weeklyEmail";

const today = "2026-12-13";
const live = withEffectiveStatus(opportunities.filter(availableInLondon), today);

describe("weekly email", () => {
  const email = weeklyEmail(live, today);

  it("only links to listings on the site", () => {
    const links = [...email.body.matchAll(/\]\((https:[^)]+)\)/g)].map((m) => m[1]);
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) expect(link.startsWith("https://youreconomicsyear.com/")).toBe(true);
    const ids = new Set(live.map((item) => item.id));
    for (const link of links.filter((l) => l.includes("listing="))) expect(ids.has(new URL(link).searchParams.get("listing")!)).toBe(true);
  });

  it("never lists last year's or expected dates", () => {
    const unconfirmed = live.filter((item) => item.dateConfidence !== "confirmed");
    for (const item of unconfirmed) expect(email.body).not.toContain(`listing=${item.id})`);
  });

  it("keeps to the next two weeks, plus at most three deadlines further ahead", () => {
    const [soon, ahead = ""] = email.body.split("## Further ahead");
    expect(soon).not.toMatch(/closes (Mon|Tue|Wed|Thu|Fri|Sat|Sun) \d+ (Jan|Feb|Mar)/);
    expect((ahead.match(/^- /gm) ?? []).length).toBeLessThanOrEqual(3);
    expect(email.counts.ahead).toBeGreaterThan(0);
  });

  it("has a subject, the wrong-date address and the unsubscribe line", () => {
    expect(email.subject.length).toBeGreaterThan(10);
    expect(email.body).toContain("hello@youreconomicsyear.com");
    expect(email.body).toContain("unsubscribe");
  });

  it("the designed version has the same listings, links only to the site and pins link colours", () => {
    const hrefs = [...email.html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
    for (const href of hrefs) expect(href.startsWith("https://youreconomicsyear.com/") || href.startsWith("mailto:hello@")).toBe(true);
    const ids = (text: string) => new Set([...text.matchAll(/listing=([a-z0-9-]+)/g)].map((m) => m[1]));
    expect([...ids(email.html)].sort()).toEqual([...ids(email.body)].sort());
    // Buttondown recolours links, so every link's text sits in a span with its own colour.
    for (const m of email.html.matchAll(/<a [^>]*>([\s\S]*?)<\/a>/g)) expect(m[1]).toMatch(/<span style="[^"]*color:/);
    expect(email.html).not.toContain("<script");
  });

  it("says so when nothing is on", () => {
    const quiet = weeklyEmail([] as Opportunity[], today);
    expect(quiet.subject).toBe("Next two weeks in Year 12 economics");
    expect(quiet.body).toContain("Nothing closes or happens");
  });
});
