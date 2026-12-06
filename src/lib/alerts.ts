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
