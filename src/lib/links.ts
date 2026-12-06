// Addresses. Every page has its own: <site>/ is the home page, <site>/opportunities/ the list,
// <site>/about/ and so on. A listing is <site>/opportunities/?listing=<id>. The site is static, so
// the build writes a copy of index.html into a folder for each page (vite.config.ts) and the app
// reads the address on load to decide what to show.
const PARAM = "listing";

export const siteUrl = () => `${window.location.origin}${import.meta.env.BASE_URL}`;

export function listingIdFromUrl(search: string): string | null {
  const id = new URLSearchParams(search).get(PARAM);
  return id && /^[a-z0-9-]+$/.test(id) ? id : null;
}

// Each page and the folder it lives in. Keep in step with the list in vite.config.ts.
export const pagePaths = {
  home: "",
  start: "start/",
  browse: "opportunities/",
  year: "your-year/",
  read: "read/",
  teachers: "teachers/",
  about: "about/",
  privacy: "privacy/",
  contact: "contact/",
} as const;
export type ViewId = keyof typeof pagePaths;
const viewIds = Object.keys(pagePaths) as ViewId[];

// The address of a page, from the site's root: "/about/".
export const pagePath = (view: ViewId, base: string = import.meta.env.BASE_URL) => `${base}${pagePaths[view]}`;

export const listingUrl = (id: string) => `${siteUrl()}${pagePaths.browse}?${PARAM}=${encodeURIComponent(id)}`;

// Which page an address names. Older links still work: <site>/?view=year, <site>/?listing=<id>
// (from before pages had their own addresses, and in every reel and story) and <site>/#privacy.
const OLD_VIEW = "view";
export function viewFromLocation(
  location: { pathname: string; search: string; hash: string },
  base: string = import.meta.env.BASE_URL,
): ViewId {
  const rest = location.pathname.startsWith(base) ? location.pathname.slice(base.length) : location.pathname;
  const folder = rest.replace(/(^|\/)index\.html$/, "").replace(/^\/+|\/+$/g, "");
  const byPath = viewIds.find((id) => id !== "home" && pagePaths[id] === `${folder}/`);
  if (byPath) return byPath;
  if (folder) return "home";
  const params = new URLSearchParams(location.search);
  const old = params.get(OLD_VIEW);
  const byOld = viewIds.find((id) => id === old);
  if (byOld) return byOld;
  if (listingIdFromUrl(location.search)) return "browse";
  if (location.hash === "#privacy") return "privacy";
  return "home";
}

// The address for a page with (or without) a listing open on it. Other parameters are kept.
export function pageUrl(
  view: ViewId,
  listing: string | null,
  href: string = window.location.href,
  base: string = import.meta.env.BASE_URL,
): string {
  const url = new URL(href);
  url.pathname = pagePath(view, base);
  url.searchParams.delete(OLD_VIEW);
  if (listing) url.searchParams.set(PARAM, listing);
  else url.searchParams.delete(PARAM);
  url.hash = "";
  return url.href;
}

// Moving somewhere new adds a history entry, so Back returns to where the student was.
export function pushPage(view: ViewId, listing: string | null): void {
  const href = pageUrl(view, listing);
  if (href !== window.location.href) window.history.pushState({ listing: !!listing }, "", href);
}
// Tidies the address in place (an old-style link, a listing link that no longer exists, or one
// closed after arriving on it).
export function replacePage(view: ViewId, listing: string | null): void {
  const href = pageUrl(view, listing);
  if (href !== window.location.href) window.history.replaceState(window.history.state, "", href);
}
// True when the open listing was opened from inside the site, so Back closes it.
export const listingWasPushed = () => Boolean((window.history.state as { listing?: boolean } | null)?.listing);

// What the browser tab says on each page.
export const pageTitles: Record<ViewId, string> = {
  home: "Your Economics Year · Year 12 Economics opportunities",
  start: "Get started · Your Economics Year",
  browse: "Opportunities · Your Economics Year",
  year: "Your year · Your Economics Year",
  read: "Read & listen · Your Economics Year",
  teachers: "For teachers · Your Economics Year",
  about: "About · Your Economics Year",
  privacy: "Privacy · Your Economics Year",
  contact: "Contact · Your Economics Year",
};
