import { alertsEnabled } from "../lib/alerts";
import { CONTACT_EMAIL, contactLink, RUN_BY, SOCIALS, wrongDateLink } from "../lib/contact";
import type { ViewId } from "../lib/links";
import { Icon } from "./Icon";
import { PageLink } from "./PageLink";

type Go = (view: ViewId) => void;

// About: what the site is, how the dates are kept honest, and how each part works.
export function AboutPage({ onGo, onInstall }: { onGo: Go; onInstall: (() => void) | null }) {
  return (
    <article className="doc">
      <p className="eyebrow">About</p>
      <h1>What this is</h1>
      <p className="doc-lead">
        This is a list of things Year 12 students can do outside lessons if they're thinking about economics at
        university. It covers competitions, lectures, tasters, summer schools and work experience, sorted by date.
      </p>

      <h2>Who runs it</h2>
      <p>
        {RUN_BY}, a student, built this site and runs it. No university, school or organiser is involved, and nobody
        pays to be listed. The site only shows things a student in London can do. That means events in London,
        online ones, and ones open to the whole UK.
      </p>

      <h2>Where the information comes from</h2>
      <p>
        Every listing links to its organiser's official page and shows when it was last checked. When next year's
        dates aren't out yet, you'll see last year's month, clearly marked "last year". Nothing is guessed, and the
        chart counts only real dates. If you spot something wrong, <a href={wrongDateLink()}>tell us</a>.
      </p>

      <h2>Open now and Not open yet</h2>
      <p>
        <strong>Open now:</strong> apply, sign up or turn up now. <strong>Not open yet:</strong> everything coming up, in
        the order it opens. A card saying <strong>“Opens”</strong> has a confirmed date. A card saying{" "}
        <strong>“not announced yet”</strong> ran last year and hasn't published this year's dates, so it shows last
        year's date, marked “last yr”.
      </p>

      <h2>Your year</h2>
      <p>
        Everything you save, in the order you need to act, with a button to put the dates in your own calendar. Tick
        things off and jot down what you got from them, ready for your personal statement. When something you saved
        gets this year's dates, it tells you. It's all kept in this browser on this device: no account, and saving
        something never emails you.
      </p>

      {alertsEnabled() && (
        <>
          <h2>Deadlines by email</h2>
          <p>
            If you sign up at the bottom of any page, you get one email a week with what's closing soon and what has
            just opened. That is the only thing that is ever emailed, and only if you ask for it. We keep your email
            address and nothing else, and you can unsubscribe from any email.
          </p>
        </>
      )}

      <h2>Sending things to your teacher</h2>
      <p>
        Some opportunities need your school to sign you up. Those listings show a short message for your teacher, with
        the official link, in a box you can change. Copy it, or tap “Email it” to open it in your own email app. Nothing
        is sent for you.
      </p>

      <h2>Read &amp; listen</h2>
      <p>
        Books, podcasts, free courses and websites for the weeks between events. Tick off what you've done and add a
        line on it; it goes in Your year with everything else.
      </p>

      <h2>Sharing a listing</h2>
      <p>
        Every listing has its own link. Use <strong>Share</strong> in a listing to send it to a friend or post it in a
        class chat.
      </p>

      <h2>For teachers</h2>
      <p>
        The{" "}
        <PageLink to="teachers" onGo={onGo}>
          teachers' page
        </PageLink>{" "}
        lists what needs a school to sign students up, and prints a one-page list of what's on each term, to put up or
        email out.
      </p>

      <h2>Put it on your phone</h2>
      <p>
        It works like an app from your home screen. On an iPhone, tap Share, then <strong>Add to Home Screen</strong>.
        On Android, open the browser menu and tap <strong>Install app</strong> or <strong>Add to home screen</strong>.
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
      <p className="eyebrow">Privacy</p>
      <h1>Privacy</h1>
      <p className="doc-lead">
        You can use the whole site without telling us who you are. There are no accounts and no cookies.{" "}
        {alertsEnabled() &&
          "The only personal information we hold is your email address, and we only have it if you sign up for the weekly email or write to us."}
      </p>

      <h2>Who runs this</h2>
      <p>
        {RUN_BY}, a student, runs Your Economics Year. No school, university or organiser is involved. If you want
        to ask something, or want something corrected or deleted, email{" "}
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
            week. We don't track which emails you open or what you click, and we never pass your address on or send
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
      <p className="doc-updated">Last updated 6 December 2026.</p>
    </article>
  );
}

export function ContactPage({ onGo }: { onGo: Go }) {
  return (
    <article className="doc">
      <p className="eyebrow">Contact</p>
      <h1>Get in touch</h1>
      <p className="doc-lead">
        Email <a href={contactLink()}>{CONTACT_EMAIL}</a> and it reaches {RUN_BY}, who runs the site.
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
