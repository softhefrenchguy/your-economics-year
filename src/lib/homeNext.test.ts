import { describe, expect, it } from "vitest";
import { opportunities } from "../data/opportunities";
import { quiz } from "../data/quiz";
import type { Opportunity } from "../types/opportunity";
import { nextCards } from "./homeNext";

const fixture = (overrides: Partial<Opportunity>): Opportunity => ({
  ...opportunities[0],
  type: "Competition",
  status: "open",
  applicationsOpen: null,
  applicationDeadline: null,
  eventStart: null,
  eventEnd: null,
  previousCycle: null,
  requiresTeacher: false,
  requiresSchoolNomination: false,
  costType: "free",
  ...overrides,
});
const today = "2026-12-12";

describe("coming up first", () => {
  it("shows the soonest talk and the soonest things to enter, in date order", () => {
    const cards = nextCards(
      [
        fixture({ id: "late", applicationDeadline: "2027-03-01" }),
        fixture({ id: "soon", applicationDeadline: "2027-01-05" }),
        fixture({ id: "not-open-yet", applicationsOpen: "2026-12-20", eventStart: "2027-07-01" }),
        fixture({ id: "talk-b", type: "Taster / event", eventStart: "2027-01-12" }),
        fixture({ id: "talk-a", type: "Taster / event", applicationsOpen: "2026-12-14", eventStart: "2027-01-21" }),
      ],
      today,
      3,
    );
    expect(cards.map((card) => [card.item.id, `${card.when} ${card.left}`])).toEqual([
      ["talk-a", "Booking opens Mon 14 Dec, in 2 days"],
      ["soon", "Closes Tue 5 Jan, 24 days left"],
      ["late", "Closes Mon 1 Mar, 79 days left"],
    ]);
    expect(cards[0].line).toMatch(/, Thu\u00a021\u00a0Jan$/);
  });

  it("leaves out closed things, past dates, last year's dates and months with no day", () => {
    const cards = nextCards(
      [
        fixture({ id: "closed", status: "closed", applicationDeadline: "2027-01-05" }),
        fixture({ id: "missed", applicationDeadline: "2026-12-11", eventStart: "2027-02-02" }),
        fixture({ id: "watch", status: "watchlist", applicationDeadline: "2027-01-05" }),
        fixture({ id: "month", applicationDeadline: "2027-01" }),
        fixture({ id: "ok", applicationDeadline: "2026-12-12" }),
      ],
      today,
    );
    expect(cards.map((card) => [card.item.id, card.when])).toEqual([["ok", "Closes today"]]);
  });

  it("moves on to the day itself once tickets have opened, and says tomorrow for one day away", () => {
    const talk = fixture({ type: "Taster / event", applicationsOpen: "2026-12-11", eventStart: "2026-12-13" });
    expect(nextCards([talk], today)[0]).toMatchObject({ when: "On Sun 13 Dec,", left: "tomorrow" });
  });

  it("says when a teacher has to enter you, and one day left, not one days", () => {
    const [card] = nextCards([fixture({ applicationDeadline: "2026-12-13", requiresTeacher: true })], today);
    expect(card.line).toMatch(/Your teacher enters you$/);
    expect(card.left).toBe("1 day left");
  });

  it("every question has two options and a right one", () => {
    for (const question of quiz) expect(question.options[question.right]).toBeTruthy();
    expect(new Set(quiz.map((question) => question.id)).size).toBe(quiz.length);
  });
});
