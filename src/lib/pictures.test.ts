import { describe, expect, it } from "vitest";
import { opportunities } from "../data/opportunities";
import { pictureFor } from "./pictures";

const pic = (id: string) => pictureFor(opportunities.find((item) => item.id === id)!);

describe("pictureFor", () => {
  it("keeps the pictures picked by hand", () => {
    expect(pic("iea-budget-challenge")).toBe("budget");
    expect(pic("fitzwilliam-economics-essay-competition")).toBe("college");
  });
  it("goes by kind for essays and competitions, whatever the topic", () => {
    expect(pic("harvard-international-economics-essay-contest")).toBe("essay");
    expect(pic("cambridge-economics-challenge")).toBe("trophy");
  });
  it("goes by topic for talks, with a microphone when none fits", () => {
    expect(pic("lse-centre-for-macroeconomics-money-the-inside-story")).toBe("bank");
    expect(pic("lse-ai-death-of-behavioural-science")).toBe("robot");
    expect(pic("gresham-romantic-history-of-copyright")).toBe("book");
    expect(pic("lse-martin-lewis-understand-causes")).toBe("mic");
  });
});
