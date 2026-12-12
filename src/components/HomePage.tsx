import type { Opportunity } from "../types/opportunity";
import { inTab } from "../lib/display";
import { nextCards } from "../lib/homeNext";
import type { ViewId } from "../lib/links";
import { HomeQuiz } from "./HomeQuiz";
import { Icon } from "./Icon";
import { NextCard } from "./NextCard";
import { PageLink } from "./PageLink";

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
  const soon = nextCards(items, today);

  return (
    <div className="home">
      <section className="hero">
        <p className="eyebrow">For Year 12s who want to study economics</p>
        <h1>
          What can you <mark className="hl">actually do</mark> for economics in Year 12?
        </h1>
        <p className="hero-sub">
          Talks, competitions and programmes in London, online or open to the whole UK, sorted by date. It's free and you
          don't need an account.
        </p>
        <div className="hero-actions">
          <PageLink to="start" onGo={onGo} className="btn btn-ink btn-big">
            Get started <Icon name="arrow" size={16} />
          </PageLink>
          <PageLink to="browse" onGo={onGo} className="btn btn-plain btn-big">
            Explore everything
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
        <section className="home-section home-soon" aria-labelledby="soon-title">
          <header className="home-head">
            <h2 id="soon-title">Coming up first</h2>
            <PageLink to="browse" onGo={onGo} className="more-link">
              See all {open} open now <Icon name="arrow" size={14} />
            </PageLink>
          </header>
          <div className="next-cards">
            {soon.map((card) => (
              <NextCard key={card.item.id} card={card} saved={saved.includes(card.item.id)} onOpen={onOpen} onSave={onSave} />
            ))}
          </div>
        </section>
      )}

      <HomeQuiz onGo={onGo} />

      <section className="home-section" id="how" aria-labelledby="how-title">
        <header className="home-head">
          <h2 id="how-title">How it works</h2>
        </header>
        <ol className="steps">
          <li>
            <span className="step-n">1</span>
            <h3>Pick something</h3>
            <p>See the date, the cost and who can apply before you click.</p>
          </li>
          <li>
            <span className="step-n">2</span>
            <h3>Save it</h3>
            <p>Tap the bookmark and it goes into My plan.</p>
          </li>
          <li>
            <span className="step-n">3</span>
            <h3>Apply on the official page</h3>
            <p>We link you straight to whoever runs it.</p>
          </li>
        </ol>
      </section>

      <section className="home-section home-teacher">
        <div className="home-card">
          <h2>Are you a teacher?</h2>
          <p>
            See which competitions need a school to enter, and print a one-page list for your students.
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
