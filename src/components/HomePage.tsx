import type { Opportunity } from "../types/opportunity";
import { inTab, listDate } from "../lib/display";
import type { ViewId } from "../lib/links";
import { RUN_BY } from "../lib/contact";
import { Icon } from "./Icon";
import { Listing } from "./Listing";
import { PageLink } from "./PageLink";

// The three open listings a student has to act on first: a real date, not last year's, from today on.
export function closingSoonest(items: Opportunity[], today: string, count = 3): Opportunity[] {
  return items
    .filter((item) => inTab(item, "open"))
    .map((item) => ({ item, at: listDate(item) }))
    .filter(({ at }) => at && !at.lastYear && at.date >= today)
    .sort((a, b) => a.at!.date.localeCompare(b.at!.date) || a.item.name.localeCompare(b.item.name))
    .slice(0, count)
    .map(({ item }) => item);
}

// The front door. Every number on it is counted from the listings, so it can't go out of date.
export function HomePage({
  items,
  today,
  saved,
  onOpen,
  onSave,
  onGo,
}: {
  items: Opportunity[];
  today: string;
  saved: string[];
  onOpen: (item: Opportunity) => void;
  onSave: (id: string) => void;
  onGo: (view: ViewId) => void;
}) {
  const open = items.filter((item) => inTab(item, "open")).length;
  const free = items.filter((item) => item.costType === "free").length;
  const soon = closingSoonest(items, today);

  return (
    <div className="home">
      <section className="hero">
        <p className="eyebrow">For Year 12s who want to study economics</p>
        <h1>
          What can you <mark className="hl">actually do</mark> for economics in Year 12?
        </h1>
        <p className="hero-sub">
          Here's the list. Talks, competitions and programmes in London or online, sorted by date, each with a
          link to the official page. It's free and you don't need an account.
        </p>
        <div className="hero-actions">
          <PageLink to="start" onGo={onGo} className="btn btn-ink btn-big">
            Get started <Icon name="arrow" size={16} />
          </PageLink>
          <PageLink to="browse" onGo={onGo} className="btn btn-plain btn-big">
            Browse opportunities
          </PageLink>
        </div>
        <dl className="stats">
          <div>
            <dt>{items.length}</dt>
            <dd>listings</dd>
          </div>
          <div>
            <dt>{free}</dt>
            <dd>are free</dd>
          </div>
          <div>
            <dt>{open}</dt>
            <dd>are open now</dd>
          </div>
        </dl>
      </section>

      {soon.length > 0 && (
        <section className="home-section" aria-labelledby="soon-title">
          <header className="home-head">
            <h2 id="soon-title">Coming up first</h2>
            <PageLink to="browse" onGo={onGo} className="more-link">
              See all {open} open now <Icon name="arrow" size={14} />
            </PageLink>
          </header>
          <div className="home-list">
            {soon.map((item) => (
              <Listing key={item.id} item={item} today={today} saved={saved.includes(item.id)} onOpen={onOpen} onSave={onSave} />
            ))}
          </div>
        </section>
      )}

      <section className="home-section" id="how" aria-labelledby="how-title">
        <header className="home-head">
          <h2 id="how-title">How it works</h2>
        </header>
        <ol className="steps">
          <li>
            <span className="step-n">1</span>
            <h3>Pick something</h3>
            <p>Everything is sorted by date. You can see what it costs and who's allowed to apply before you click.</p>
          </li>
          <li>
            <span className="step-n">2</span>
            <h3>Save it</h3>
            <p>Tap the bookmark and it goes into Your year. You can add the dates to your calendar from there.</p>
          </li>
          <li>
            <span className="step-n">3</span>
            <h3>Apply on the official page</h3>
            <p>We link you straight to whoever runs it. We also show when we last checked their page, because dates change.</p>
          </li>
        </ol>
      </section>

      <section className="home-section home-split">
        <div className="home-card">
          <h2>Who's behind it</h2>
          <p>
            {RUN_BY}, a student, built this site and runs it. No university or organiser is involved, and nobody
            pays to be listed.
          </p>
          <p className="card-links">
            <PageLink to="about" onGo={onGo}>
              About the site
            </PageLink>
            <PageLink to="contact" onGo={onGo}>
              Get in touch
            </PageLink>
          </p>
        </div>
        <div className="home-card">
          <h2>Are you a teacher?</h2>
          <p>
            A few competitions only take entries from schools. The teachers' page shows which ones, and gives you
            a one-page list to print each term.
          </p>
          <p className="card-links">
            <PageLink to="teachers" onGo={onGo}>
              For teachers
            </PageLink>
          </p>
        </div>
      </section>
    </div>
  );
}
