import type { ReactNode } from "react";
import type { Opportunity } from "../types/opportunity";
import type { Section } from "../lib/display";
import { closingSoon, costInline, dateWord, dayParts, expectedLine, kindWord, listDate, needsTeacher, officialAction, placeLabel, shortProvider, spokenDate, todayNote, whoTag } from "../lib/display";
import { formatDate } from "../lib/opportunities";
import { pictureFor } from "../lib/pictures";
import { Icon } from "./Icon";
import { Picture } from "./Picture";
import { OfficialLink } from "./OfficialLink";

// One dated listing: big bold date on the left, then the title and one meta line that starts
// with what kind of thing it is; save on the right. The friend's red pen does the urgency: a
// "closes in 5 days" note under a deadline in the next fortnight, and on the day itself the
// pale-yellow band, a circle round the date and "last day!" in the margin.
export function Listing({
  item,
  today,
  saved,
  isNew = false,
  picture = false,
  dateOverride,
  onOpen,
  onSave,
}: {
  item: Opportunity;
  today: string;
  saved: boolean;
  isNew?: boolean;
  // The short row at the top of Explore shows a drawing too; the long lists are scanned by date.
  picture?: boolean;
  // The timeline passes the specific date and label it is listing this item under.
  dateOverride?: { date: string; label: string; lastYear: boolean };
  onOpen: (item: Opportunity) => void;
  onSave: (id: string) => void;
}) {
  const at = dateOverride ?? listDate(item);
  const parts = at ? dayParts(at.date) : null;
  // "January 2027" with no day: the month goes where the day number would be.
  const monthOnly = at?.date.length === 7;
  const note = dateOverride ? null : todayNote(item, today);
  const canApply = item.status === "open" && !needsTeacher(item);
  const closing = note ? null : closingSoon(item, today);
  // The date column is drawn for the eye; this is the same date in words for screen readers.
  // A small word under the date says what it is: the list mixes event days, deadlines and opening days.
  const what = !at || at.lastYear ? null : dateOverride ? (dateOverride.label === "Opens" ? "opens" : null) : dateWord(item, at.date);
  // When the date shown is a deadline or an opening day, the row also says when the thing itself happens.
  const happens = at && !at.lastYear && item.eventStart && item.eventStart !== at.date ? formatDate(item.eventStart) : null;
  const shownIsEvent = at && !at.lastYear && item.eventStart === at.date;
  const who = whoTag(item);
  const spoken = parts && at ? spokenDate(at.date, at.lastYear) : item.status === "open" ? "any time" : "date to be confirmed";
  // Only last year's date is known: the card is faded and says what to expect.
  const expected = dateOverride ? null : expectedLine(item);
  return (
    <article className={`listing ${note ? "is-today" : ""} ${at?.lastYear ? "is-last-year" : ""} ${expected ? "is-expected" : ""} ${item.status === "closed" ? "is-closed" : ""}`}>
      {picture && <Picture id={pictureFor(item)} />}
      <div className="listing-date" aria-hidden="true">
        {parts ? (
          <>
            <span>{at?.lastYear ? "LAST YR" : monthOnly ? "IN" : parts.weekday}</span>
            <strong className={monthOnly ? "is-word" : undefined}>{monthOnly ? parts.month : parts.day}</strong>
            <span>{monthOnly ? at!.date.slice(0, 4) : parts.month}</span>
            {what && <em>{what}</em>}
          </>
        ) : item.status === "open" ? (
          <>
            <span>ANY</span>
            <strong>–</strong>
            <span>TIME</span>
          </>
        ) : (
          <>
            <span>DATE</span>
            <strong>–</strong>
            <span>TBC</span>
          </>
        )}
        {note && <i className="pen-circle" />}
      </div>
      <div className="listing-body">
        <h3>
          <button onClick={() => onOpen(item)}>{item.name}</button>
          {isNew && <span className="new-tag pen">new!</span>}
        </h3>
        <p className="listing-meta">
          {!dateOverride && <span className="sr-only">{what ? `${what[0].toUpperCase() + what.slice(1)} ` : ""}{spoken}. </span>}
          <span className="kind-word">{kindWord(item)}</span> ·{" "}
          {dateOverride && (
            <span className="listing-kind">
              {dateOverride.label}
              <span className="sr-only"> {spoken}</span> ·{" "}
            </span>
          )}
          {shortProvider(item) !== item.name && <>{shortProvider(item)} · </>}
          {placeLabel(item)} ·{" "}
          {item.costType === "free" ? <mark className="hl-free">free</mark> : costInline(item)}
          {item.timeNeeded && (
            <>
              {" "}· <span className="nowrap">{item.timeNeeded}</span>
            </>
          )}
          {shownIsEvent && item.eventTime && (
            <>
              {" "}· <span className="nowrap">{item.eventTime}</span>
            </>
          )}
          {happens && (
            <>
              {" "}· <span className="nowrap">happens {happens}</span>
            </>
          )}
          {who && <span className="who-tag"> · {who}</span>}
          {needsTeacher(item) && <span className="teacher-line"> · your teacher signs{"\u00a0"}you{"\u00a0"}up</span>}
          {item.status === "closed" && <span> · closed</span>}
        </p>
        {closing && <p className="pen pen-line">{closing}</p>}
        {expected && (
          <p className="expected-line">
            <strong>Expected</strong> {expected}
          </p>
        )}
        {note && canApply && (
          <OfficialLink className="btn btn-ink btn-small" item={item}>
            {officialAction(item)} <Icon name="arrow" size={15} />
          </OfficialLink>
        )}
      </div>
      <button
        className={`save ${saved ? "is-on" : ""}`}
        aria-pressed={saved}
        aria-label={saved ? `Remove ${item.name} from My plan` : `Save ${item.name} to My plan`}
        onClick={() => onSave(item.id)}
      >
        <Icon name={saved ? "check" : "bookmark"} size={18} />
      </button>
      {note && <span className="pen margin-note" aria-hidden="true">{note}</span>}
    </article>
  );
}

// Margin diagram jokes. At most two per list, so they stay funny.
const jokes: { text: ReactNode; drawing: ReactNode }[] = [
  {
    text: (
      <>
        supply of free lectures: high.
        <br />
        price: £0. you know what to do.
      </>
    ),
    drawing: (
      <>
        <path d="M6 3v50h66" />
        <path d="M12 10c16 10 32 26 52 36" />
        <path d="M12 48c18-10 34-28 52-38" className="pen-stroke" />
        <circle cx="38" cy="29" r="3" className="ink-fill" />
      </>
    ),
  },
  {
    text: (
      <>
        opportunity cost of one evening:
        <br />
        about one episode of something.
      </>
    ),
    drawing: (
      <>
        <path d="M6 3v50h66" />
        <path d="M8 8C38 8 66 26 66 53" />
        <circle cx="49" cy="20" r="3" className="pen-fill" />
        <path d="M49 20 34 36" className="pen-stroke" strokeDasharray="3 3" />
      </>
    ),
  },
];

export function Doodle({ index }: { index: number }) {
  const joke = jokes[index % jokes.length];
  return (
    <div className="doodle" aria-hidden="true">
      <svg viewBox="0 0 76 58" width="72" height="55" fill="none" strokeWidth="2.2" strokeLinecap="round">
        {joke.drawing}
      </svg>
      <span className="pen">{joke.text}</span>
    </div>
  );
}

// A full chronological list: section headings with their listings, plus up to two doodles
// placed after the 3rd and 9th listing.
export function ListingSections({
  groups,
  today,
  saved,
  fresh,
  onOpen,
  onSave,
  jokes: withJokes = true,
}: {
  groups: Section[];
  today: string;
  saved: string[];
  // Listings to mark "new!".
  fresh?: Set<string>;
  onOpen: (item: Opportunity) => void;
  onSave: (id: string) => void;
  jokes?: boolean;
}) {
  let count = 0;
  return (
    <>
      {groups.map((group) => (
        <section className="list-section" key={group.key} aria-labelledby={`sec-${group.key}`}>
          <header className="section-head">
            <h2 id={`sec-${group.key}`}>{group.title}</h2>
            <span>{group.note}</span>
          </header>
          {group.items.map((item) => {
            count += 1;
            const joke = withJokes && (count === 3 || count === 9) ? <Doodle index={count === 3 ? 0 : 1} /> : null;
            return (
              <div key={item.id}>
                <Listing
                  item={item}
                  today={today}
                  saved={saved.includes(item.id)}
                  isNew={fresh?.has(item.id)}
                  dateOverride={group.dates?.[item.id]}
                  onOpen={onOpen}
                  onSave={onSave}
                />
                {joke}
              </div>
            );
          })}
        </section>
      ))}
    </>
  );
}
