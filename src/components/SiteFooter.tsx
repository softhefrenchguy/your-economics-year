import { contactLink, SOCIALS, wrongDateLink } from "../lib/contact";
import type { ViewId } from "../lib/links";
import { PageLink } from "./PageLink";

// The foot of every page: where everything is, who runs it, and the two things that are always true
// (listings show when they were last checked; the official page has the final word).
export function SiteFooter({ onGo }: { onGo: (view: ViewId) => void }) {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <p className="footer-wordmark">Your Economics Year</p>
          <p>Economics things to do in Year 12, sorted by date. Independent and free.</p>
        </div>
        <nav className="footer-col" aria-label="Explore">
          <h2>Explore</h2>
          <PageLink to="browse" onGo={onGo}>Explore</PageLink>
          <PageLink to="year" onGo={onGo}>My plan</PageLink>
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
          Every listing shows when we last checked it. Dates can change, so always go by the official page.
        </p>
        <p>Not affiliated with any organiser listed here.</p>
      </div>
    </footer>
  );
}
