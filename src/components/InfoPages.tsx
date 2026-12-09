import { alertsEnabled } from "../lib/alerts";
import { CONTACT_EMAIL, contactLink, SOCIALS, wrongDateLink } from "../lib/contact";
import type { ViewId } from "../lib/links";
import { Icon } from "./Icon";
import { PageLink } from "./PageLink";

type Go = (view: ViewId) => void;

// About: what the site is, that it's independent, why you can trust the dates and how to use it. Kept short
// on purpose (friends' feedback, 7 Dec 2026: "About is too long"); the details live on the pages.
export function AboutPage({ onGo, onInstall }: { onGo: Go; onInstall: (() => void) | null }) {
  return (
    <article className="doc">
      <h1>About</h1>
      <p className="doc-lead">
        It's every economics thing we could find for Year 12, from free talks to summer schools, in date order. It's
        for anyone thinking about economics at uni.
      </p>

      <h2>Is it independent?</h2>
      <p>
        Yes. No university or organiser is involved, and nobody pays to be on here. For now we only list things you
        can do from London, online or anywhere in the UK.
      </p>

      <h2>Can you trust the dates?</h2>
      <p>
        We check every listing against its official page, and each one says when we last did. If this year's dates
        aren't out yet, the card says “Expected” and shows last year's. Spot something wrong?{" "}
        <a href={wrongDateLink()}>Tell us</a>.
      </p>

      <h2>How to use it</h2>
      <p>
        Find something in{" "}
        <PageLink to="browse" onGo={onGo}>
          Explore
        </PageLink>{" "}
        and tap the bookmark. It goes into My plan in the order you need to act, and you can put the dates in your
        calendar from there. If your teacher has to sign you up, the listing gives you a message to send them. Your
        saves stay on this device, so there's no account.
      </p>
      {alertsEnabled() && (
        <p>
          Want deadlines by email? We're getting a weekly email ready, with what's closing soon. Sign up at the bottom of any page and you'll get it once it starts.
          That's the only email we send.
        </p>
      )}

      <h2>Teachers</h2>
      <p>
        The{" "}
        <PageLink to="teachers" onGo={onGo}>
          teachers' page
        </PageLink>{" "}
        lists everything that needs a school to sign students up, with a one-page list you can print.
      </p>

      <h2>Put it on your phone</h2>
      <p>
        On an iPhone, tap Share, then <strong>Add to Home Screen</strong>. On Android, open the browser menu and tap{" "}
        <strong>Install app</strong>.
      </p>
      {onInstall && (
        <button className="btn btn-ink install-btn" onClick={onInstall}>
          <Icon name="download" size={16} /> Install on this device
        </button>
      )}
    </article>
  );
}

// The privacy note: who runs the site, what stays on the device, what is counted, and what the
// weekly email keeps. Every claim here has to stay true: check index.html (the two counters),
// src/lib/*Store (what is saved on the device) and the Buttondown settings before changing it.
export function PrivacyPage() {
  return (
    <article className="doc">
      <h1>Privacy</h1>
      <p className="doc-lead">
        You can use the whole site without telling us who you are. There are no accounts and no cookies.{" "}
        {alertsEnabled() &&
          "The only personal information we hold is your email address, and we only have it if you sign up for the weekly email or write to us."}
      </p>

      <h2>Who runs this</h2>
      <p>
        Your Economics Year is independent. No school, university or organiser is involved. If you want to ask
        something, or want something corrected or deleted, email{" "}
        <a href={contactLink()}>{CONTACT_EMAIL}</a>.
      </p>

      <h2>What stays on your device</h2>
      <p>
        What you save, what you tick off, your notes, your reading list, your answers in Get started, light or dark
        mode and the date of your last visit are kept in this browser, on this device. They are never sent to us, so we can't see them. Clearing this
        site's data in your browser removes them.
      </p>

      <h2>Counting visits</h2>
      <p>
        Two services count how the site is used: GoatCounter and Cloudflare Web Analytics. They tell us things like how
        many people visited, from which country, which site sent them, and how many times each official link was
        opened. Neither uses cookies and neither builds a profile of you. We see totals, not people.
      </p>

      <h2>Hosting</h2>
      <p>
        The site is hosted on GitHub Pages. Like any web host, it receives your device's IP address in order to send
        you the page. We don't have access to those records.
      </p>

      {alertsEnabled() && (
        <>
          <h2>The weekly email</h2>
          <p>
            If you sign up, we keep your email address and nothing else: no name, school or year group. It is stored by
            Buttondown, the service that sends the email, and used for one thing, which is sending you one email a
            week once it starts. We don't track which emails you open or what you click, and we never pass your address on or send
            anything sponsored to it. Every email has an unsubscribe link. To have your address deleted completely,
            email us.
          </p>
        </>
      )}

      <h2>If you email us</h2>
      <p>We see your address and what you wrote, and use them only to reply or to fix what you told us about.</p>

      <h2>Links to other sites</h2>
      <p>
        Every listing links to its organiser's own page. Once you're there, that organisation's privacy policy applies,
        not this one.
      </p>
      <p>
        If you tap “Google” or “Outlook” to add a date to your calendar, the listing's name, date and link go to Google
        or Microsoft so they can add it. “Apple / iPhone” makes a file on your device and sends nothing.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask what we hold about you, and have it corrected or deleted, by emailing{" "}
        <a href={contactLink()}>{CONTACT_EMAIL}</a>. If you're unhappy with the answer, you can complain to the UK
        Information Commissioner's Office at{" "}
        <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noreferrer">
          ico.org.uk
        </a>
        .
      </p>
      <p className="doc-updated">Last updated 9 December 2026.</p>
    </article>
  );
}

export function ContactPage({ onGo }: { onGo: Go }) {
  return (
    <article className="doc">
      <p className="eyebrow">Contact</p>
      <h1>Get in touch</h1>
      <p className="doc-lead">
        Email <a href={contactLink()}>{CONTACT_EMAIL}</a>. A real person reads every email.
      </p>

      <div className="contact-grid">
        <section className="home-card">
          <h2>Seen a wrong date?</h2>
          <p>Tell us which listing it is and where you saw the right date. We'll fix it.</p>
          <a className="btn btn-ink" href={wrongDateLink()}>
            <Icon name="mail" size={16} /> Report a wrong date
          </a>
        </section>
        <section className="home-card">
          <h2>Know something we've missed?</h2>
          <p>If there's an economics talk, competition or programme for Year 12s that isn't here, send us the official link.</p>
          <a className="btn btn-plain" href={`${contactLink()}?subject=${encodeURIComponent("Something to add")}`}>
            <Icon name="mail" size={16} /> Suggest a listing
          </a>
        </section>
        <section className="home-card">
          <h2>Teachers and organisers</h2>
          <p>
            Use the same address if you want to use the site with a class, or to change how your event is listed.
            The{" "}
            <PageLink to="teachers" onGo={onGo}>
              teachers' page
            </PageLink>{" "}
            has the termly list.
          </p>
        </section>
        <section className="home-card">
          <h2>Follow us</h2>
          <p>We post short videos about economics ideas and upcoming deadlines.</p>
          <p className="card-links">
            {SOCIALS.map((social) => (
              <a key={social.name} href={social.url} target="_blank" rel="noreferrer">
                {social.name}
              </a>
            ))}
          </p>
        </section>
      </div>
    </article>
  );
}
