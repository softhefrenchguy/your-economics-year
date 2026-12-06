import { alertsAction, alertsEnabled, countAlertSignup } from "../lib/alerts";

// Sign-up for the weekly deadline email (src/lib/alerts.ts). Renders nothing until the list exists.
// The form opens Buttondown's confirmation page in a new tab, so the person keeps their place here.
export function AlertsSignup() {
  if (!alertsEnabled()) return null;
  return (
    <section className="alerts" aria-labelledby="alerts-title">
      <h2 id="alerts-title">Deadlines by email</h2>
      <p>One email a week: what closes in the next two weeks and what has just opened. Free.</p>
      <form action={alertsAction()} method="post" target="_blank" onSubmit={countAlertSignup}>
        <label htmlFor="alerts-email">Your email address</label>
        <div className="alerts-row">
          <input id="alerts-email" type="email" name="email" autoComplete="email" placeholder="you@example.com" required />
          <input type="hidden" name="embed" value="1" />
          <button className="btn btn-ink" type="submit">
            Sign up
          </button>
        </div>
      </form>
      <p className="alerts-note">
        We keep your email address and nothing else. It is stored by Buttondown, the service that sends the email.
        You'll get one email asking you to confirm. We don't track what you open or click, we don't pass your address
        on, and every email has an unsubscribe link.
      </p>
    </section>
  );
}
