import { useEffect, useRef, useState } from "react";
import {
  alertsAction,
  alertsEnabled,
  alertsReturnFromUrl,
  clearAlertsReturn,
  countAlertSignup,
  type AlertsReturn,
} from "../lib/alerts";
import { pagePath } from "../lib/links";

// Sign-up for the weekly deadline email (src/lib/alerts.ts). Renders nothing until the list exists.
// The form posts to Buttondown in this tab, and Buttondown sends the person straight back here with
// ?alerts=sent (or ?alerts=confirmed from the link in the email), where a confirmation message shows just under the email box.
export function AlertsSignup() {
  const [back] = useState<AlertsReturn | null>(() => alertsReturnFromUrl(window.location.search));
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!back) return;
    clearAlertsReturn();
    section.current?.scrollIntoView({ block: "center" });
  }, [back]);

  if (!alertsEnabled()) return null;
  return (
    <section className="alerts" aria-labelledby="alerts-title" ref={section}>
      <h2 id="alerts-title">Deadlines by email</h2>
      <p>A free weekly email with what closes in the next two weeks and what has just opened. We're getting it ready now, and you'll get the first one once it starts.</p>
      <form action={alertsAction()} method="post" onSubmit={countAlertSignup}>
        <label htmlFor="alerts-email">Your email address</label>
        <div className="alerts-row">
          <input id="alerts-email" type="email" name="email" autoComplete="email" placeholder="you@example.com" required />
          <input type="hidden" name="embed" value="1" />
          <button className="btn btn-ink" type="submit">
            Sign up
          </button>
        </div>
        {back === "sent" && (
          <p className="alerts-done" role="status">
            <strong>Nearly there: check your inbox.</strong> We've sent you one email. Click the link in it to confirm,
            and you'll get the weekly email once it starts. Nothing there? Look in spam or junk.
          </p>
        )}
        {back === "confirmed" && (
          <p className="alerts-done" role="status">
            <strong>You're in.</strong> Once the weekly email starts, you'll get one a week with what's closing soon and what has just opened.
            Every email has an unsubscribe link.
          </p>
        )}
      </form>
      <p className="alerts-note">
        We keep your email address and nothing else. It is stored by Buttondown, the service that sends the email.
        You'll get one email asking you to confirm. We don't track what you open or click, we don't pass your
        address on, and every email has an unsubscribe link. <a href={pagePath("privacy")}>Privacy in full</a>.
      </p>
    </section>
  );
}
