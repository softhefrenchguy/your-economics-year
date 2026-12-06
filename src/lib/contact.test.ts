import { describe, expect, it } from "vitest";
import { CONTACT_EMAIL, privacyRequested, wrongDateLink } from "./contact";

describe("contact links", () => {
  it("addresses a wrong-date report to the site's own address and names the listing", () => {
    const link = wrongDateLink({ name: "K+ at King's", id: "kings-k-plus" });
    expect(link.startsWith(`mailto:${CONTACT_EMAIL}?subject=`)).toBe(true);
    expect(decodeURIComponent(link)).toContain("Wrong date or detail: K+ at King's");
    expect(decodeURIComponent(link)).toContain("(kings-k-plus)");
  });

  it("still works with no listing", () => {
    expect(decodeURIComponent(wrongDateLink())).toContain("subject=Wrong date or detail&");
  });

  it("opens the privacy note only for its own address", () => {
    expect(privacyRequested("#privacy")).toBe(true);
    expect(privacyRequested("")).toBe(false);
    expect(privacyRequested("#main")).toBe(false);
  });
});
