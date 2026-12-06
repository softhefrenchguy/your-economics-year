import { describe, expect, it } from "vitest";
import { pagePath, pageUrl, viewFromLocation } from "./links";

const at = (pathname: string, search = "", hash = "") => viewFromLocation({ pathname, search, hash }, "/");

describe("page addresses", () => {
  it("reads the page from its folder, with or without the last slash", () => {
    expect(at("/")).toBe("home");
    expect(at("/opportunities/")).toBe("browse");
    expect(at("/opportunities")).toBe("browse");
    expect(at("/about/index.html")).toBe("about");
    expect(at("/your-year/")).toBe("year");
    expect(at("/privacy/")).toBe("privacy");
    expect(at("/start/")).toBe("start");
  });

  it("sends an address it doesn't know to the home page", () => {
    expect(at("/nope/")).toBe("home");
  });

  it("still opens links from before pages had their own addresses", () => {
    expect(at("/", "?view=teachers")).toBe("teachers");
    expect(at("/", "?listing=kings-k-plus&utm_source=story")).toBe("browse");
    expect(at("/", "", "#privacy")).toBe("privacy");
    expect(at("/", "?alerts=sent")).toBe("home");
  });

  it("builds a page's address, keeping other parameters and dropping the old ones", () => {
    expect(pagePath("contact", "/")).toBe("/contact/");
    expect(pageUrl("browse", "kings-k-plus", "https://x.test/?view=year&utm_source=story#privacy", "/")).toBe(
      "https://x.test/opportunities/?utm_source=story&listing=kings-k-plus",
    );
    expect(pageUrl("home", null, "https://x.test/opportunities/?listing=a", "/")).toBe("https://x.test/");
  });
});
