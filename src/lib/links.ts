// A link straight to one listing: <site>/?listing=<id>. The site is static, so this is just a
// query string the app reads on load to open that listing.
const PARAM = "listing";

export const siteUrl = () => `${window.location.origin}${import.meta.env.BASE_URL}`;

export function listingIdFromUrl(search: string): string | null {
  const id = new URLSearchParams(search).get(PARAM);
  return id && /^[a-z0-9-]+$/.test(id) ? id : null;
}

export const listingUrl = (id: string) => `${siteUrl()}?${PARAM}=${encodeURIComponent(id)}`;

// Each page has its own address too: <site>/?view=year (Browse is the bare address), so the
// browser's Back button, a reload and a bookmark all land where the student was.
const VIEW = "view";
const viewIds = ["browse", "year", "read", "teachers"] as const;
export type ViewId = (typeof viewIds)[number];
export function viewFromUrl(search: string): ViewId {
  const view = new URLSearchParams(search).get(VIEW);
  return viewIds.find((id) => id === view) ?? "browse";
}

// The address for a page with (or without) a listing open on it. Other parameters are kept.
export function pageUrl(view: ViewId, listing: string | null, href: string = window.location.href): string {
  const url = new URL(href);
  if (view === "browse") url.searchParams.delete(VIEW);
  else url.searchParams.set(VIEW, view);
  if (listing) url.searchParams.set(PARAM, listing);
  else url.searchParams.delete(PARAM);
  return url.href;
}

// Moving somewhere new adds a history entry, so Back returns to where the student was.
export function pushPage(view: ViewId, listing: string | null): void {
  const href = pageUrl(view, listing);
  if (href !== window.location.href) window.history.pushState({ listing: !!listing }, "", href);
}
// Tidies the address in place (a listing link that no longer exists, or one closed after arriving on it).
export function replacePage(view: ViewId, listing: string | null): void {
  const href = pageUrl(view, listing);
  if (href !== window.location.href) window.history.replaceState(null, "", href);
}
// True when the open listing was opened from inside the site, so Back closes it.
export const listingWasPushed = () => Boolean((window.history.state as { listing?: boolean } | null)?.listing);
