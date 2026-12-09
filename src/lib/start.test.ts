import { describe, expect, it } from "vitest";
import { opportunities } from "../data/opportunities";
import { resources } from "../data/resources";
import { availableInLondon, withEffectiveStatus } from "./opportunities";
import { inTab, whoTag } from "./display";
import { interestScore, matchHeading, noChoices, suggestListings, suggestReads } from "./start";

const today = "2026-12-06";
const live = withEffectiveStatus(opportunities.filter(availableInLondon), today);

describe("get started", () => {
  it("suggests only listings that are open, and up to five", () => {
    const picks = suggestListings(live, noChoices, today);
    expect(picks.length).toBeGreaterThan(0);
    expect(picks.length).toBeLessThanOrEqual(5);
    expect(picks.every((item) => inTab(item, "open"))).toBe(true);
  });

  it("puts listings that match the chosen interests first", () => {
    const picks = suggestListings(live, { ...noChoices, interests: ["money"] }, today);
    const scores = picks.map((item) => interestScore(item, ["money"]));
    expect(scores[0]).toBeGreaterThan(0);
    expect([...scores].sort((a, b) => b - a)).toEqual(scores);
  });

  it("never shows a private-school student something only state schools can enter", () => {
    const picks = suggestListings(live, { ...noChoices, school: "private" }, today, 50);
    expect(picks.some((item) => whoTag(item) === "state schools only")).toBe(false);
  });

  it("suggests easy reading of more than one kind", () => {
    const picks = suggestReads(resources);
    expect(picks.length).toBeGreaterThanOrEqual(3);
    expect(picks.every((item) => item.level === "start")).toBe(true);
    expect(new Set(picks.map((item) => item.kind)).size).toBeGreaterThan(1);
  });
});

describe("matchHeading", () => {
  it("names one or two interests in plain words", () => {
    expect(matchHeading(["money"])).toBe("Matches money and banking");
    expect(matchHeading(["money", "data"])).toBe("Matches money and banking and data and AI");
  });
  it("falls back to a short heading for three or more", () => {
    expect(matchHeading(["money", "data", "policy"])).toBe("Matches what you picked");
  });
});
