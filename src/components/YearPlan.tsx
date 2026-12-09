import { useState, type ReactNode } from "react";
import type { Opportunity } from "../types/opportunity";
import { formatDate } from "../lib/opportunities";
import { costInline, dayParts, inDays, kindWord, listDate, needsTeacher, numberWord, placeLabel, shortProvider, spokenDate } from "../lib/display";
import {
  buildPlan,
  confirmedSteps,
  recordText,
  stepPhrase,
  type PlanEntry,
  type PlanStep,
  type Progress,
  type ProgressMap,
} from "../lib/plan";
import { calendarDates } from "../lib/calendar";
import { CalendarAdd, downloadIcs } from "./CalendarAdd";
import type { DateNews } from "../lib/news";
import { savedSummary, suggestions } from "../lib/suggest";
import { resources, type Resource } from "../data/resources";
import { forYouPicks, readSampler } from "../lib/explore";
import { suggestListings, type StartChoices } from "../lib/start";
import { Icon } from "./Icon";
import { Listing } from "./Listing";

const resourceKind: Record<Resource["kind"], string> = { book: "Book", podcast: "Podcast", course: "Free course", website: "Website" };

// Drawn for the eye only; each row's meta line says the date in words for screen readers.
function DateBox({ date, top }: { date: string | null; top?: string }) {
  const parts = date ? dayParts(date) : null;
  return (
    <div className="listing-date" aria-hidden="true">
      <span>{top ?? parts?.weekday ?? "DATE"}</span>
      <strong>{parts?.day ?? "–"}</strong>
      <span>{parts?.month ?? (top === "ANY" ? "TIME" : "TBC")}</span>
    </div>
  );
}

function Meta({ item }: { item: Opportunity }) {
  return (
    <>
      <span className="kind-word">{kindWord(item)}</span> ·{" "}
      {shortProvider(item) !== item.name && <>{shortProvider(item)} · </>}
      {placeLabel(item)} · {item.costType === "free" ? <mark className="hl-free">free</mark> : costInline(item)}
      {item.timeNeeded && (
        <>
          {" "}· <span className="nowrap">{item.timeNeeded}</span>
        </>
      )}
      {needsTeacher(item) && <span className="teacher-line"> · your teacher signs{"\u00a0"}you{"\u00a0"}up</span>}
    </>
  );
}

function Row({
  item,
  box,
  meta,
  children,
  onOpen,
  onRemove,
  muted,
  pen = [],
}: {
  item: Opportunity;
  box: ReactNode;
  meta: ReactNode;
  children?: ReactNode;
  onOpen: (item: Opportunity) => void;
  onRemove: (id: string) => void;
  muted?: boolean;
  // Red-pen notes under the meta line: "in 5 days", "new dates!".
  pen?: string[];
}) {
  return (
    <article className={`listing ${muted ? "is-last-year" : ""}`}>
      {box}
      <div className="listing-body">
        <h3>
          <button onClick={() => onOpen(item)}>{item.name}</button>
        </h3>
        <p className="listing-meta">{meta}</p>
        {pen.length > 0 && (
          <p className="pen pen-line">
            {pen.map((note) => (
              <span key={note}>{note}</span>
            ))}
          </p>
        )}
        {children}
      </div>
      <button className="save" aria-label={`Remove ${item.name} from My plan`} title="Remove from My plan" onClick={() => onRemove(item.id)}>
        <Icon name="close" size={16} />
      </button>
    </article>
  );
}

const sentence = (text: string) => text[0].toUpperCase() + text.slice(1);
const thenLine = (later: PlanStep[]) => (later.length ? ` · then ${later.slice(0, 2).map(stepPhrase).join(", ")}` : "");

export function YearPlan({
  items,
  all,
  today,
  progress,
  onProgress,
  readDone,
  readProgress,
  onReadProgress,
  news,
  onAcknowledge,
  onOpen,
  onSave,
  onRemove,
  onBrowse,
  onToast,
  wanted,
  onWant,
  choices,
}: {
  items: Opportunity[];
  // Everything on the site, for suggestions.
  all: Opportunity[];
  today: string;
  progress: ProgressMap;
  onProgress: (id: string, entry: Progress) => void;
  // Books, podcasts and courses ticked off in Explore.
  readDone: Resource[];
  readProgress: ProgressMap;
  onReadProgress: (id: string, entry: Progress) => void;
  news: DateNews[];
  onAcknowledge: () => void;
  onOpen: (item: Opportunity) => void;
  onSave: (id: string) => void;
  onRemove: (id: string) => void;
  onBrowse: () => void;
  onToast: (message: string) => void;
  // The reading list (books and podcasts the student wants to get to) and the Get started answers.
  wanted: string[];
  onWant: (id: string) => void;
  choices: StartChoices;
}) {
  const plan = buildPlan(items, today, progress);
  const dates = calendarDates([...plan.upcoming.map((entry) => entry.item)], today);
  const [copied, setCopied] = useState(false);
  const tips = suggestions(items, all, today);

  const markDone = (id: string) => onProgress(id, { done: true, note: progress[id]?.note ?? "", doneOn: today });
  // Keeps the note, in case it was ticked by mistake.
  const undo = (id: string) => onProgress(id, { done: false, note: progress[id]?.note ?? "", doneOn: "" });

  function downloadAll() {
    downloadIcs(dates, "your-economics-year");
    onToast(`Saved a file with all ${dates.length} dates. Open it to add them to your calendar.`);
  }

  async function copyRecord() {
    try {
      await navigator.clipboard.writeText(recordText(plan.done, progress, readDone, readProgress));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      onToast("Couldn't copy here. Select the notes and copy them yourself.");
    }
  }

  // The reading list, on the side: what the student wants to get to, with a tick for done.
  const toRead = resources.filter((item) => wanted.includes(item.id) && !readProgress[item.id]?.done);
  const readingCard = (
    <section className="plan-card" aria-labelledby="plan-reading">
      <h2 id="plan-reading">Reading list</h2>
      {toRead.length ? (
        <p>Books and podcasts you want to get to. Tick them off as you go.</p>
      ) : (
        <p>Nothing on it yet. For the weeks when nothing's on, here are two easy ways in.</p>
      )}
      <ul className="plan-reads">
        {(toRead.length ? toRead : readSampler(resources).slice(0, 2)).map((item) => {
          const on = wanted.includes(item.id);
          return (
            <li key={item.id}>
              <span className="plan-read-kind" aria-hidden="true">
                <Icon name={item.kind === "podcast" ? "headphones" : item.kind === "book" ? "book" : "globe"} size={17} />
              </span>
              <div>
                {item.url ? (
                  <a href={item.url} target="_blank" rel="noopener noreferrer">
                    {item.title}
                  </a>
                ) : (
                  <strong>{item.title}</strong>
                )}
                <p>
                  {resourceKind[item.kind]} · {item.by}
                </p>
              </div>
              {on ? (
                <button
                  className="btn btn-plain btn-small"
                  onClick={() => onReadProgress(item.id, { done: true, note: readProgress[item.id]?.note ?? "", doneOn: today })}
                >
                  <Icon name="check" size={14} /> Done
                  <span className="sr-only">: {item.title}</span>
                </button>
              ) : (
                <button className="btn btn-plain btn-small" onClick={() => onWant(item.id)}>
                  <Icon name="bookmark" size={14} /> Add
                  <span className="sr-only">: {item.title}</span>
                </button>
              )}
            </li>
          );
        })}
      </ul>
      <button className="text-button" onClick={onBrowse}>
        Find more in Explore →
      </button>
    </section>
  );

  // Never empty: before anything is saved it shows picks from the Get started answers.
  if (!items.length && !readDone.length) {
    const picks = forYouPicks(all, choices, 3);
    const starters = picks.length ? picks : suggestListings(all, choices, today, 3);
    return (
      <div className="page myplan">
        <h1 className="page-title">My plan</h1>
        <p className="page-intro">Everything you save goes here, in the order you need to act. It stays on this device.</p>
        <div className="plan-grid">
          <div className="plan-main">
            <section className="plan-start" aria-labelledby="plan-start">
              <h2 id="plan-start">Nothing saved yet. Start with these.</h2>
              <p>
                {picks.length
                  ? "Picked from what you told us in Get started. Tap the bookmark to add one."
                  : "These are open now. Tap the bookmark to add one, or tell us what you're into and we'll pick for you."}
              </p>
              {starters.map((item) => (
                <Listing key={item.id} item={item} today={today} saved={false} onOpen={onOpen} onSave={onSave} />
              ))}
              <button className="btn btn-ink" onClick={onBrowse}>
                See everything in Explore <Icon name="arrow" size={15} />
              </button>
            </section>
          </div>
          <aside className="plan-side">{readingCard}</aside>
        </div>
      </div>
    );
  }

  // The friend's red pen marks what needs attention, on the row itself: new or moved dates,
  // how soon the next step is, and two things on the same day.
  const newsById = new Map(news.map((entry) => [entry.item.id, entry.kind]));
  const clashing = new Set(plan.clashes.flatMap((clash) => clash.items.map((item) => item.id)));
  const penFor = (item: Opportunity, when?: string) => {
    const notes: string[] = [];
    const kind = newsById.get(item.id);
    if (kind) notes.push(kind === "announced" ? "new dates!" : "dates moved!");
    if (when) {
      const soon = inDays(when, today);
      if (soon) notes.push(soon === "today" || soon === "tomorrow" ? `${soon}!` : soon);
    }
    if (clashing.has(item.id)) notes.push("same day as another one you saved");
    return notes;
  };

  // Coming up: the next two weeks first, then the month of each thing's next step.
  const soonIds = new Set(plan.soon.map((entry) => entry.item.id));
  const months = new Map<string, PlanEntry[]>();
  if (plan.soon.length) months.set("soon", plan.soon);
  for (const entry of plan.upcoming.filter((entry) => !soonIds.has(entry.item.id))) {
    const key = entry.next.date.slice(0, 7);
    months.set(key, [...(months.get(key) ?? []), entry]);
  }

  return (
    <div className="page myplan">
      <h1 className="page-title">My plan</h1>
      <p className="page-intro">
        Everything you've saved, in the order you need to act. It stays on this device: no account, and nothing is sent
        anywhere.
      </p>
      <div className="plan-grid">
      <div className="plan-main">

      <div className="plan-actions">
        {(plan.done.length > 0 || readDone.length > 0) && (
          <button className="btn btn-plain" onClick={copyRecord}>
            <Icon name={copied ? "check" : "book"} size={16} /> {copied ? "Copied" : "Copy my notes"}
          </button>
        )}
      </div>
      {dates.length > 0 && (
        <details className="cal-add">
          <summary>
            <Icon name="calendar" size={16} /> Put my dates in my calendar ({dates.length === 1 ? "1 date" : `${dates.length} dates`})
          </summary>
          <p className="plan-hint">
            Some things have more than one date, like a deadline and the day itself, so each one is listed. Tap your calendar
            to add it.
          </p>
          <CalendarAdd entries={dates} showItem />
          {dates.length > 1 && (
            <button className="text-button" onClick={downloadAll}>
              Or add all {dates.length} at once with one file (Apple Calendar, Outlook on a computer)
            </button>
          )}
        </details>
      )}

      {news.length > 0 && (
        <p className="plan-news">
          New dates for {news.length === 1 ? "one thing" : `${numberWord(news.length).toLowerCase()} things`} you saved,
          marked in red pen below.{" "}
          <button className="text-button" onClick={onAcknowledge}>
            Got it
          </button>
        </p>
      )}

      <div className="page-list">
        {[...months.entries()].map(([month, entries]) => (
          <section className="list-section" key={month} aria-labelledby={`plan-${month}`}>
            <header className="section-head">
              <h2 id={`plan-${month}`}>{month === "soon" ? "Next two weeks" : formatDate(month)}</h2>
              {month === "soon" && <span>act on these first</span>}
            </header>
            {entries.map(({ item, next, later }) => {
              return (
                <Row
                  key={item.id}
                  item={item}
                  box={<DateBox date={next.date} />}
                  pen={penFor(item, month === "soon" ? next.date : undefined)}
                  meta={
                    <>
                      <span className="listing-kind">{sentence(stepPhrase(next))}</span>
                      {next.date.length === 10 && <span className="sr-only"> ({spokenDate(next.date)})</span>}
                      {thenLine(later)} · <Meta item={item} />
                    </>
                  }
                  onOpen={onOpen}
                  onRemove={onRemove}
                >
                  <div className="plan-row-actions">
                    <button className="text-button" onClick={() => markDone(item.id)}>
                      Mark as done
                    </button>
                  </div>
                </Row>
              );
            })}
          </section>
        ))}

        {plan.anytime.length > 0 && (
          <section className="list-section" aria-labelledby="plan-anytime">
            <header className="section-head">
              <h2 id="plan-anytime">Any time</h2>
              <span>no fixed dates</span>
            </header>
            {plan.anytime.map((item) => (
              <Row key={item.id} item={item} box={<DateBox date={null} top="ANY" />} pen={penFor(item)} meta={<Meta item={item} />} onOpen={onOpen} onRemove={onRemove}>
                <div className="plan-row-actions">
                  <button className="text-button" onClick={() => markDone(item.id)}>
                    Mark as done
                  </button>
                </div>
              </Row>
            ))}
          </section>
        )}

        {plan.notAnnounced.length > 0 && (
          <section className="list-section" aria-labelledby="plan-tba">
            <header className="section-head">
              <h2 id="plan-tba">Dates not announced yet</h2>
              <span>these move up when dates are confirmed</span>
            </header>
            {plan.notAnnounced.map((item) => {
              const last = listDate(item);
              return (
                <Row
                  key={item.id}
                  item={item}
                  muted={Boolean(last)}
                  box={<DateBox date={last?.date ?? null} top={last ? "LAST YR" : undefined} />}
                  meta={
                    <>
                      <span className="listing-kind">
                        {last ? `Last year: ${formatDate(last.date.slice(0, 7))}` : "No date yet"}
                        {last && <span className="sr-only">, not confirmed</span>}
                      </span>{" "}
                      · <Meta item={item} />
                    </>
                  }
                  onOpen={onOpen}
                  onRemove={onRemove}
                />
              );
            })}
          </section>
        )}

        {plan.finished.length > 0 && (
          <section className="list-section" aria-labelledby="plan-finished">
            <header className="section-head">
              <h2 id="plan-finished">Finished. Did you take part?</h2>
            </header>
            {plan.finished.map((item) => (
              <Row
                key={item.id}
                item={item}
                muted
                box={<DateBox date={listDate(item)?.date ?? null} />}
                meta={
                  <>
                    {listDate(item) && <span className="sr-only">{spokenDate(listDate(item)!.date)}. </span>}
                    <Meta item={item} />
                  </>
                }
                onOpen={onOpen}
                onRemove={onRemove}
              >
                <div className="plan-row-actions">
                  <button className="btn btn-plain btn-small" onClick={() => markDone(item.id)}>
                    <Icon name="check" size={14} /> Yes, I did
                  </button>
                  <button className="btn btn-plain btn-small" onClick={() => onRemove(item.id)}>
                    No, remove it
                  </button>
                </div>
              </Row>
            ))}
          </section>
        )}

        {plan.done.length > 0 && (
          <section className="list-section" aria-labelledby="plan-done">
            <header className="section-head">
              <h2 id="plan-done">Done</h2>
              <span>{plan.done.length} so far</span>
            </header>
            <p className="plan-hint">
              Jot down what you learned, made or argued, while you still remember. A line or two is plenty. It's what
              you'll want when you write your UCAS personal statement or prepare for an interview.
            </p>
            {plan.done.map((item) => {
              const entry = progress[item.id];
              return (
                <Row
                  key={item.id}
                  item={item}
                  box={<DateBox date={entry?.doneOn || null} top="DONE" />}
                  meta={
                    <>
                      {entry?.doneOn && <span className="sr-only">Done on {spokenDate(entry.doneOn)}. </span>}
                      <Meta item={item} />
                    </>
                  }
                  onOpen={onOpen}
                  onRemove={onRemove}
                >
                  <label className="plan-note">
                    <span className="sr-only">Your notes on {item.name}</span>
                    <textarea
                      rows={3}
                      value={entry?.note ?? ""}
                      placeholder="What did you learn, make or argue? Anything that surprised you?"
                      onChange={(event) => onProgress(item.id, { done: true, doneOn: entry?.doneOn ?? today, note: event.target.value })}
                    />
                  </label>
                  <div className="plan-row-actions">
                    <button className="text-button" onClick={() => undo(item.id)}>
                      Not done yet
                    </button>
                  </div>
                </Row>
              );
            })}
          </section>
        )}

        {readDone.length > 0 && (
          <section className="list-section" aria-labelledby="plan-read">
            <header className="section-head">
              <h2 id="plan-read">Read and listened</h2>
              <span>{readDone.length} so far</span>
            </header>
            {readDone.map((resource) => {
              const entry = readProgress[resource.id];
              return (
                <article className="listing" key={resource.id}>
                  <DateBox date={entry?.doneOn || null} top="DONE" />
                  <div className="listing-body">
                    <h3>
                      {resource.url ? (
                        <a href={resource.url} target="_blank" rel="noopener noreferrer">
                          {resource.title}
                        </a>
                      ) : (
                        resource.title
                      )}
                    </h3>
                    <p className="listing-meta">
                      {entry?.doneOn && <span className="sr-only">Done on {spokenDate(entry.doneOn)}. </span>}
                      <span className="kind-word">{resourceKind[resource.kind]}</span> · {resource.by}
                    </p>
                    <label className="plan-note">
                      <span className="sr-only">Your notes on {resource.title}</span>
                      <textarea
                        rows={2}
                        value={entry?.note ?? ""}
                        placeholder="One argument you'd push back on, or one thing that stuck."
                        onChange={(event) =>
                          onReadProgress(resource.id, { done: true, doneOn: entry?.doneOn || today, note: event.target.value })
                        }
                      />
                    </label>
                    <div className="plan-row-actions">
                      <button
                        className="text-button"
                        onClick={() => onReadProgress(resource.id, { done: false, note: entry?.note ?? "", doneOn: "" })}
                      >
                        Not done yet
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
        )}
      </div>
      </div>
      <aside className="plan-side">
        {readingCard}
        {tips.length > 0 && (
          <section className="list-section" aria-labelledby="plan-suggest">
            <header className="section-head">
              <h2 id="plan-suggest">Ideas to round out your plan</h2>
            </header>
            {tips.length > 0 && <p className="plan-hint suggest-intro">{savedSummary(items)} A mix tells a better story than more of the same.</p>}
            {tips.map(({ kind, missing, why, item, next }) => (
              <article className="suggestion" key={kind}>
                <p className="suggestion-why">
                  <strong>{missing}</strong> {why}
                </p>
                <div className="suggestion-pick">
                  <div>
                    <button className="suggestion-name" onClick={() => onOpen(item)}>
                      {item.name}
                    </button>
                    <p className="listing-meta">
                      <span className="listing-kind">{next ? stepPhrase(next)[0].toUpperCase() + stepPhrase(next).slice(1) : "Open now"}</span> ·{" "}
                      <Meta item={item} />
                    </p>
                  </div>
                  <button className="btn btn-plain btn-small" onClick={() => onSave(item.id)}>
                    <Icon name="bookmark" size={14} /> Save
                  </button>
                </div>
              </article>
            ))}
          </section>
        )}

      </aside>
      </div>
    </div>
  );
}
