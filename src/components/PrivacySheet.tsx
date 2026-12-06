import { useEffect, useRef } from "react";
import { Icon } from "./Icon";
import { alertsEnabled } from "../lib/alerts";
import { CONTACT_EMAIL, contactLink, RUN_BY } from "../lib/contact";

// The privacy note: who runs the site, what stays on the device, what is counted, and what the
// weekly email keeps. Every claim here has to stay true: check index.html (the two counters),
// src/lib/*Store (what is saved on the device) and the Buttondown settings before changing it.
export function PrivacySheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (open) dialog.current?.showModal();
    else dialog.current?.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      className="sheet"
      aria-labelledby="privacy-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === dialog.current) onClose();
      }}
    >
      <div className="sheet-inner">
        <button className="sheet-close" aria-label="Close" onClick={onClose}>
          <Icon name="close" />
        </button>
        <h2 id="privacy-title">Privacy</h2>
        <p>
          The short version: you can use this whole site without telling us who you are. There are no accounts and no
          cookies.{" "}
          {alertsEnabled() &&
            "The only personal information we ever hold is your email address, and only if you sign up for the weekly email or write to us."}
        </p>

        <h3>Who runs this</h3>
        <p>
          Your Economics Year is run by {RUN_BY}, a student, independently of any school, university or organiser
          listed here. To ask anything, or to have something corrected or deleted, email{" "}
          <a href={contactLink()}>{CONTACT_EMAIL}</a>.
        </p>

        <h3>What stays on your device</h3>
        <p>
          What you save, what you tick off, your notes, your reminders, light or dark mode and the date of your last
          visit are kept in this browser, on this device. They are never sent to us, so we can't see them. Clearing
          this site's data in your browser removes them.
        </p>

        <h3>Counting visits</h3>
        <p>
          Two services count how the site is used: GoatCounter and Cloudflare Web Analytics. They tell us things like
          how many people visited, from which country, which site sent them, and how many times each official link was
          opened. Neither uses cookies and neither builds a profile of you. We see totals, not people.
        </p>

        <h3>Hosting</h3>
        <p>
          The site is hosted on GitHub Pages. Like any web host, it receives your device's IP address in order to send
          you the page. We don't have access to those records.
        </p>

        {alertsEnabled() && (
          <>
            <h3>The weekly email</h3>
            <p>
              If you sign up, we keep your email address and nothing else: no name, school or year group. It is stored
              by Buttondown, the service that sends the email, and used for one thing, which is sending you one email a
              week. We don't track which emails you open or what you click, and we never pass your address on or send
              anything sponsored to it. Every email has an unsubscribe link. To have your address deleted completely,
              email us.
            </p>
          </>
        )}

        <h3>If you email us</h3>
        <p>We see your address and what you wrote, and use them only to reply or to fix what you told us about.</p>

        <h3>Links to other sites</h3>
        <p>
          Every listing links to its organiser's own page. Once you're there, that organisation's privacy policy
          applies, not this one.
        </p>

        <h3>Your rights</h3>
        <p>
          You can ask what we hold about you, and have it corrected or deleted, by emailing{" "}
          <a href={contactLink()}>{CONTACT_EMAIL}</a>. If you're unhappy with the answer, you can complain to the UK
          Information Commissioner's Office at{" "}
          <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noreferrer">
            ico.org.uk
          </a>
          .
        </p>
        <p className="sheet-updated">Last updated 6 December 2026.</p>
      </div>
    </dialog>
  );
}
