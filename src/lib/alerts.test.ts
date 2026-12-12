import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ALERTS_USERNAME, alertsAction, alertsEnabled, alertsReturnFromUrl, countAlertSignup } from "./alerts";

const g = globalThis as { goatcounter?: unknown };

describe("deadline email sign-up", () => {
  afterEach(() => {
    delete g.goatcounter;
  });

  it("is off until a Buttondown username is set", () => {
    expect(alertsEnabled("")).toBe(false);
    expect(alertsEnabled("youreconomicsyear")).toBe(true);
    expect(alertsEnabled("not a username/../x")).toBe(false);
    expect(alertsEnabled()).toBe(ALERTS_USERNAME !== "");
  });

  it("posts to Buttondown's form endpoint for that username", () => {
    expect(alertsAction("youreconomicsyear")).toBe(
      "https://buttondown.com/api/emails/embed-subscribe/youreconomicsyear",
    );
  });

  it("counts a sign-up as one event and sends no email address", () => {
    const count = vi.fn();
    g.goatcounter = { count };
    countAlertSignup();
    expect(count).toHaveBeenCalledWith({ path: "alerts/signup", title: "Deadline email sign-up", event: true });
  });

  it("reads where Buttondown sent the person back from, and ignores anything else", () => {
    expect(alertsReturnFromUrl("?alerts=sent")).toBe("sent");
    expect(alertsReturnFromUrl("?listing=abc&alerts=confirmed")).toBe("confirmed");
    expect(alertsReturnFromUrl("?alerts=<script>")).toBeNull();
    expect(alertsReturnFromUrl("")).toBeNull();
  });
});

// The script in index.html that runs before the counters, run here against a pretend address bar.
describe("the email address Buttondown adds to the return link", () => {
  const html = readFileSync(resolve(import.meta.dirname, "../../index.html"), "utf8");
  const script = /<script id="strip-email">([\s\S]*?)<\/script>/.exec(html)![1];

  const visit = (address: string) => {
    const url = new URL(address, "https://youreconomicsyear.com");
    const replace = vi.fn();
    let shown = url.pathname + url.search + url.hash;
    const location = { pathname: url.pathname, search: url.search, hash: url.hash, replace };
    const history = { replaceState: (_: unknown, __: string, next: string) => (shown = next) };
    new Function("location", "history", "window", script)(location, history, { stop: vi.fn() });
    return { shown, loads: replace.mock.calls.map(([to]) => to) };
  };

  it("is taken out, and the sent / confirmed message works again", () => {
    for (const value of ["sent", "confirmed"] as const) {
      for (const extra of ["?email_address=a%40b.com", "?email_address=a@b.com", "%3Femail_address%3Da%40b.com", "&email_address=a%40b.com", "&email=a%40b.com"]) {
        const { shown, loads } = visit(`/?alerts=${value}${extra}`);
        expect(shown).toBe(`/?alerts=${value}`);
        expect(loads).toEqual([`/?alerts=${value}`]);
        expect(alertsReturnFromUrl(new URL(shown, "https://x.com").search)).toBe(value);
      }
    }
  });

  it("is taken out wherever it sits, and the rest of the address is kept", () => {
    expect(visit("/explore/?email_address=a%40b.com&listing=abc").shown).toBe("/explore/?listing=abc");
    expect(visit("/?listing=abc&email_address=a%40b.com").shown).toBe("/?listing=abc");
  });

  it("leaves every other address alone, with no extra load", () => {
    for (const address of ["/", "/?alerts=sent", "/explore/?listing=seo-empower&utm_source=story", "/#privacy"]) {
      expect(visit(address)).toEqual({ shown: address, loads: [] });
    }
  });

  it("runs before either counter", () => {
    expect(html.indexOf('id="strip-email"')).toBeLessThan(html.indexOf("gc.zgo.at"));
    expect(html.indexOf("<script")).toBe(html.indexOf('<script id="strip-email"'));
  });
});
