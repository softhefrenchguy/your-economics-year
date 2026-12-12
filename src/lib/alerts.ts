// Weekly deadline email, sent through Buttondown (an outside newsletter service). The site has no
// backend, so the sign-up form posts straight to Buttondown, which stores the email address and
// sends a confirmation email (double opt-in). Open and click tracking stay off in Buttondown.
//
// ALERTS_USERNAME is the Buttondown account's username. While it is empty the form is not shown
// anywhere, so the site makes no promise about emails until the list really exists.
import { countEvent } from "./clicks";

export const ALERTS_USERNAME: string = "youreconomicsyear";

export const alertsEnabled = (username: string = ALERTS_USERNAME) => /^[a-z0-9-]+$/i.test(username);

// Buttondown's endpoint for a plain HTML form. It must be a normal form post, not fetch: Buttondown
// sometimes shows a CAPTCHA page in reply.
export const alertsAction = (username: string = ALERTS_USERNAME) =>
  `https://buttondown.com/api/emails/embed-subscribe/${username}`;

// Counts "someone pressed sign up" in GoatCounter. No email address is sent to GoatCounter.
export const countAlertSignup = () => countEvent("alerts/signup", "Deadline email sign-up");

// After the form is sent, Buttondown sends the person back here: <site>/?alerts=sent once the address
// is in (they still have to confirm by email), and <site>/?alerts=confirmed after they click the link
// in that email. Both addresses are set in Buttondown under Settings > Subscribing > Redirects.
// Buttondown adds "?email_address=<address>" to the end of both, which is personal and also breaks the
// "sent" / "confirmed" value. The first script in index.html strips it before this code or the counters run.
export type AlertsReturn = "sent" | "confirmed";
const RETURN_PARAM = "alerts";

export function alertsReturnFromUrl(search: string): AlertsReturn | null {
  const value = new URLSearchParams(search).get(RETURN_PARAM);
  return value === "sent" || value === "confirmed" ? value : null;
}

// Takes ?alerts=... out of the address bar, so a refresh or a shared link doesn't repeat the message.
export function clearAlertsReturn(): void {
  const url = new URL(window.location.href);
  if (!url.searchParams.has(RETURN_PARAM)) return;
  url.searchParams.delete(RETURN_PARAM);
  window.history.replaceState(null, "", url);
}
