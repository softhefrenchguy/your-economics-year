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
