// How to reach the person who runs the site. The address forwards to their own inbox
// (Cloudflare Email Routing), so their personal address is never shown here.
export const CONTACT_EMAIL = "hello@youreconomicsyear.com";
export const RUN_BY = "Sofien";

export const contactLink = () => `mailto:${CONTACT_EMAIL}`;

// A ready-addressed email for "this date is wrong", naming the listing when there is one.
export function wrongDateLink(listing?: { name: string; id: string }): string {
  const subject = listing ? `Wrong date or detail: ${listing.name}` : "Wrong date or detail";
  const body = listing
    ? `Listing: ${listing.name} (${listing.id})\n\nWhat's wrong, and where you saw the right information:\n`
    : "Which listing, what's wrong, and where you saw the right information:\n";
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

// The privacy note opens from its own address (<site>/#privacy), so it can be linked to.
export const PRIVACY_HASH = "#privacy";
export const privacyRequested = (hash: string) => hash === PRIVACY_HASH;
