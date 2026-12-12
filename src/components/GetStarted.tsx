import { useMemo, useState } from "react";
import type { Opportunity } from "../types/opportunity";
import { resources } from "../data/resources";
import type { ViewId } from "../lib/links";
import { interests, interestScore, matchHeading, suggestListings, suggestReads, type InterestId, type School, type StartChoices } from "../lib/start";
import { Icon } from "./Icon";
import { Listing } from "./Listing";
import { PageLink } from "./PageLink";
import { Picture } from "./Picture";
import type { PictureId } from "../lib/pictures";

const schools: { id: School; label: string }[] = [
  { id: "state", label: "State school or college" },
  { id: "private", label: "Private school" },
  { id: "unsaid", label: "I'd rather not say" },
];
const interestPicture: Record<InterestId, PictureId> = { money: "coin", policy: "budget", business: "shop", world: "globe", data: "robot" };
const kindWord = { book: "Book", podcast: "Podcast", course: "Free course", website: "Website" } as const;
const steps = ["About you", "Save two things", "Something to read", "You're set"];

// Four short steps that leave a new student with a plan: what they're into, two listings saved,
// one thing to read. Next moves on whether or not anything was picked, "Skip the tour" jumps to the
// end, and every answer stays on this device.
export function GetStarted({
  items,
  today,
  saved,
  wanted,
  choices,
  onChoices,
  onOpen,
  onSave,
  onWant,
  onGo,
}: {
  items: Opportunity[];
  today: string;
  saved: string[];
  wanted: string[];
  choices: StartChoices;
  onChoices: (choices: StartChoices) => void;
  onOpen: (item: Opportunity) => void;
  onSave: (id: string) => void;
  onWant: (id: string) => void;
  onGo: (view: ViewId) => void;
}) {
  const [step, setStep] = useState(0);
  // Fixed when the step opens, so the list doesn't reshuffle as things are saved.
  const listings = useMemo(() => suggestListings(items, choices, today), [items, choices.interests, choices.school, today]);
  const reads = useMemo(() => suggestReads(resources), []);
  // What matches the interests picked, then whatever else is open, kept apart so nothing looks like a wrong match.
  const matched = listings.filter((item) => interestScore(item, choices.interests) > 0);
  const others = listings.filter((item) => !matched.includes(item));
  const savedHere = listings.filter((item) => saved.includes(item.id)).length;
  const wantedHere = reads.filter((item) => wanted.includes(item.id)).length;

  function move(to: number) {
    setStep(to);
    if (to === steps.length - 1) onChoices({ ...choices, finished: true });
    window.scrollTo({ top: 0 });
  }
  function toggleInterest(id: InterestId) {
    const on = choices.interests.includes(id);
    onChoices({ ...choices, interests: on ? choices.interests.filter((entry) => entry !== id) : [...choices.interests, id] });
  }
  const last = step === steps.length - 1;

  return (
    <div className="start">
      <ol className="start-steps" aria-label="Steps">
        {steps.map((name, index) => (
          <li key={name} className={index === step ? "is-now" : index < step ? "is-done" : ""} aria-current={index === step ? "step" : undefined}>
            <span>{index < step ? <Icon name="check" size={13} /> : index + 1}</span>
            {name}
          </li>
        ))}
      </ol>

      {step === 0 && (
        <section>
          <h1>What are you into?</h1>
          <p className="start-sub">Pick as many as you like. We'll use it to choose what to show you first.</p>
          <div className="start-topics" role="group" aria-label="What you're into">
            {interests.map((interest) => (
              <button key={interest.id} aria-pressed={choices.interests.includes(interest.id)} onClick={() => toggleInterest(interest.id)}>
                <Picture id={interestPicture[interest.id]} />
                <span className="start-topic-name">{interest.label}</span>
                {choices.interests.includes(interest.id) && (
                  <span className="start-tick">
                    <Icon name="check" size={14} />
                  </span>
                )}
              </button>
            ))}
          </div>
          <h2>What kind of school are you at?</h2>
          <p className="start-sub">Some programmes are only for state schools, so we won't show you ones you can't do.</p>
          <div className="start-chips" role="group" aria-label="Your school">
            {schools.map((school) => (
              <button key={school.label} aria-pressed={choices.school === school.id} onClick={() => onChoices({ ...choices, school: school.id })}>
                {choices.school === school.id && <Icon name="check" size={15} />}
                {school.label}
              </button>
            ))}
          </div>
          <p className="start-note">Your answers stay on this device.</p>
        </section>
      )}

      {step === 1 && (
        <section>
          <h1>Save two things you'd do</h1>
          <p className="start-sub">
            {matched.length === 0 && choices.interests.length > 0
              ? "Nothing open right now matches what you picked, so here's what's coming up first. "
              : "Everything here is open now. "}
            Tap the bookmark on two of them.
          </p>
          <p className="start-count" role="status">
            {savedHere} of 2 saved
          </p>
          {matched.length > 0 && <h2 className="start-group">{matchHeading(choices.interests)}</h2>}
          <div className="home-list">
            {(matched.length > 0 ? matched : others).map((item) => (
              <Listing key={item.id} item={item} today={today} saved={saved.includes(item.id)} onOpen={onOpen} onSave={onSave} />
            ))}
          </div>
          {matched.length > 0 && others.length > 0 && (
            <>
              <h2 className="start-group">Something different you might like</h2>
              <div className="home-list">
                {others.map((item) => (
                  <Listing key={item.id} item={item} today={today} saved={saved.includes(item.id)} onOpen={onOpen} onSave={onSave} />
                ))}
              </div>
            </>
          )}
        </section>
      )}

      {step === 2 && (
        <section>
          <h1>Pick something to read or listen to</h1>
          <p className="start-sub">
            These are the easiest ways in. Add one to your list for the weeks when nothing's on.
          </p>
          <p className="start-count" role="status">
            {wantedHere} on your list
          </p>
          <div className="start-reads">
            {reads.map((item) => {
              const on = wanted.includes(item.id);
              return (
                <article key={item.id} className="start-read">
                  <div>
                    <p className="resource-meta">
                      {kindWord[item.kind]} · {item.by}
                    </p>
                    <h3>{item.title}</h3>
                    <p className="resource-why">{item.why}</p>
                  </div>
                  <button className={`btn ${on ? "btn-ink" : "btn-plain"}`} aria-pressed={on} onClick={() => onWant(item.id)}>
                    <Icon name={on ? "check" : "book"} size={15} /> {on ? "On my list" : "Add to my list"}
                    <span className="sr-only">: {item.title}</span>
                  </button>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {last && (
        <section>
          <h1>You're set</h1>
          <p className="start-sub">
            {saved.length > 0 || wanted.length > 0
              ? "It's all in My plan, in date order."
              : "Nothing saved yet, and that's fine. Bookmark things as you go."}
          </p>
          <dl className="stats start-stats">
            <div>
              <dt>{saved.length}</dt>
              <dd>saved to do</dd>
            </div>
            <div>
              <dt>{wanted.length}</dt>
              <dd>to read or listen to</dd>
            </div>
          </dl>
          <div className="hero-actions">
            <PageLink to="year" onGo={onGo} className="btn btn-ink btn-big">
              See My plan <Icon name="arrow" size={16} />
            </PageLink>
            <PageLink to="browse" onGo={onGo} className="btn btn-plain btn-big">
              Explore everything
            </PageLink>
          </div>
        </section>
      )}

      {!last && (
        <div className="start-nav">
          {step > 0 && (
            <button className="btn btn-plain" onClick={() => move(step - 1)}>
              Back
            </button>
          )}
          <button className="btn btn-ink" onClick={() => move(step + 1)}>
            Next <Icon name="arrow" size={15} />
          </button>
          <button className="text-button start-skip" onClick={() => move(steps.length - 1)}>
            Skip the tour
          </button>
        </div>
      )}
    </div>
  );
}
