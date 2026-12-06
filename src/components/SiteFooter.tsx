import { formatDate } from "../lib/opportunities";
import { contactLink, RUN_BY, SOCIALS, wrongDateLink } from "../lib/contact";
import type { ViewId } from "../lib/links";
import { PageLink } from "./PageLink";

// The foot of every page: where everything is, who runs it, and the two things that are always true
// (statuses come from today's date; the official page has the final word).
export function SiteFooter({ today, onGo }: { today: string; onGo: (view: ViewId) => void }) {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <p className="footer-wordmark">Your Economics Year</p>
          <p>Economics things to do in Year 12, sorted by date. Built and run by {RUN_BY}, a student.</p>
        </div>
        <nav className="footer-col" aria-label="Explore">
          <h2>Explore</h2>
          <PageLink to="browse" onGo={onGo}>Opportunities</PageLink>
          <PageLink to="year" onGo={onGo}>Your year</PageLink>
          <PageLink to="read" onGo={onGo}>Read &amp; listen</PageLink>
          <PageLink to="teachers" onGo={onGo}>For teachers</PageLink>
        </nav>
        <nav className="footer-col" aria-label="About this site">
          <h2>About</h2>
          <PageLink to="about" onGo={onGo}>About the site</PageLink>
          <PageLink to="contact" onGo={onGo}>Contact</PageLink>
          <a href={wrongDateLink()}>Report a wrong date</a>
          <PageLink to="privacy" onGo={onGo}>Privacy</PageLink>
        </nav>
        <nav className="footer-col" aria-label="Follow">
          <h2>Follow</h2>
          {SOCIALS.map((social) => (
            <a key={social.name} href={social.url} target="_blank" rel="noreferrer">
              {social.name}
            </a>
          ))}
          <a href={contactLink()}>Email</a>
        </nav>
      </div>
      <div className="footer-bottom">
        <p>
          What's open, not open yet and closed is worked out live from today's date ({formatDate(today, true)}). Each
          listing shows when it was last checked against its official page, which always has the final word.
        </p>
        <p>Not affiliated with any organiser listed here.</p>
      </div>
    </footer>
  );
}
