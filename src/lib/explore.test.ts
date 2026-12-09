import { describe, expect, it } from "vitest";
import { opportunities } from "../data/opportunities";
import { resources } from "../data/resources";
import { availableInLondon, emptyFilters, filterOpportunities, placesOf, withEffectiveStatus } from "./opportunities";
import { expectedLine, inTab, listDate, whoTag } from "./display";
import { forYouPicks, freeSoon, matchesResource, readSampler } from "./explore";
import { interestScore, noChoices } from "./start";

const today = "2026-12-09";
const live = withEffectiveStatus(opportunities.filter(availableInLondon), today);

describe("Where", () => {
  it("puts every listing we show in at least one place, so ticking all three hides nothing", () => {
    for (const item of live) expect(placesOf(item).length, item.id).toBeGreaterThan(0);
    const all = filterOpportunities(live, { ...emptyFilters, places: ["london", "online", "uk"] });
    expect(all.length).toBe(live.length);
  });

  it("narrows to one place", () => {
    const online = filterOpportunities(live, { ...emptyFilters, places: ["online"] });
    expect(online.length).toBeGreaterThan(0);
    expect(online.length).toBeLessThan(live.length);
    for (const item of online) expect(placesOf(item)).toContain("online");
  });
});

describe("For you", () => {
  it("is empty until interests are picked", () => {
    expect(forYouPicks(live, noChoices)).toEqual([]);
  });

  it("only picks open listings that match, best match first", () => {
    const choices = { ...noChoices, interests: ["money", "data"] as const };
    const picks = forYouPicks(live, { ...choices, interests: [...choices.interests] });
    expect(picks.length).toBeGreaterThan(0);
    expect(picks.length).toBeLessThanOrEqual(4);
    const scores = picks.map((item) => interestScore(item, ["money", "data"]));
    for (const item of picks) expect(inTab(item, "open")).toBe(true);
    expect(Math.min(...scores)).toBeGreaterThan(0);
    expect([...scores].sort((a, b) => b - a)).toEqual(scores);
  });

  it("leaves out state-school-only listings for a private-school student", () => {
    const picks = forYouPicks(live, { interests: ["money", "policy", "business", "world", "data"], school: "private", finished: true }, 50);
    for (const item of picks) expect(whoTag(item)).not.toBe("state schools only");
  });
});

describe("Free and coming up soon", () => {
  it("lists free things with a real date from today, soonest first, skipping the ones asked", () => {
    const picks = freeSoon(live, today, new Set());
    expect(picks.length).toBe(3);
    const dates = picks.map((item) => listDate(item)!.date);
    expect([...dates].sort()).toEqual(dates);
    for (const item of picks) {
      expect(item.costType).toBe("free");
      expect(listDate(item)!.date >= today).toBe(true);
    }
    const skipped = freeSoon(live, today, new Set([picks[0].id]));
    expect(skipped.map((item) => item.id)).not.toContain(picks[0].id);
  });
});

describe("Reading in Explore", () => {
  it("offers a book, a podcast and a site or course", () => {
    expect(readSampler(resources).map((item) => item.kind)).toEqual(["book", "podcast", expect.stringMatching(/website|course/)]);
  });
  it("finds reading by words in the title or author", () => {
    const harford = resources.find((item) => item.by.includes("Harford"))!;
    expect(matchesResource(harford, "harford")).toBe(true);
    expect(matchesResource(harford, "nothing-like-this")).toBe(false);
  });
});

describe("Expected cards", () => {
  it("say what happened last year and that the date isn't confirmed", () => {
    const prize = live.find((item) => item.id === "iea-monetary-policy-essay")!;
    expect(expectedLine(prize)).toBe("Last year it closed on 31 August. We'll update this when they announce 2027's dates.");
    const confirmed = live.find((item) => listDate(item) && !listDate(item)!.lastYear)!;
    expect(expectedLine(confirmed)).toBeNull();
  });
});
