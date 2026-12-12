import { useEffect, useRef, useState } from "react";
import type { Opportunity } from "../types/opportunity";
import { formatDate } from "../lib/opportunities";
import { costLabel, dateWord, isRollingOpen, isTalk, kindWord, listDate, needsTeacher, officialAction, spokenDate, statusName, whenLabel } from "../lib/display";
import { wrongDateLink } from "../lib/contact";
import { pictureFor } from "../lib/pictures";
import { Icon } from "./Icon";
import { OfficialLink } from "./OfficialLink";
import { Picture } from "./Picture";
import { TeacherMessage } from "./TeacherMessage";
import { CalendarAdd } from "./CalendarAdd";
import { calendarDates } from "../lib/calendar";

const defaultEligibility = "Check the official page for the exact eligibility criteria";

function confidenceLabel(item: Opportunity): string {
  if (isRollingOpen(item)) return "No fixed date";
  if (item.status === "open" || item.status === "closed") return "Confirmed";
  if (item.dateConfidence === "confirmed") return "Confirmed";
  if (item.dateConfidence === "previous-cycle") return "Last year's dates · not confirmed";
  return "Expected back · no date yet";
}

export function OpportunityDialog({
  item,
  link,
  today,
  saved,
  onSave,
  onClose,
}: {
  item: Opportunity;
  link: string;
  today: string;
  saved: boolean;
  onSave: (id: string) => void;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [shared, setShared] = useState("");
  // The phone's own share sheet (WhatsApp, Messages…) where there is one; otherwise copy the link.
  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ title: item.name, text: `${item.name} (${item.provider})`, url: link });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(link);
      setShared("Link copied");
    } catch {
      setShared("Couldn't copy. Copy the address from your browser's address bar");
    }
    window.setTimeout(() => setShared(""), 3000);
  }
  useEffect(() => {
    const element = dialog.current!;
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const root = document.documentElement;
    const previousRoot = root.style.overflow;
    element.showModal();
    element.querySelector<HTMLButtonElement>(".sheet-close")?.focus();
    // Both, so the page behind can't scroll whichever of the two the browser scrolls.
    document.body.style.overflow = "hidden";
    root.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
      root.style.overflow = previousRoot;
      trigger?.focus({ preventScroll: true });
    };
  }, []);
  const talk = isTalk(item);
  const oneDay = !item.eventEnd || item.eventEnd === item.eventStart;
  const dates = [
    [talk ? "Booking opens" : "Applications open", item.applicationsOpen],
    [talk ? "Apply or book by" : "Application deadline", item.applicationDeadline],
    [oneDay ? "Happens" : "Starts", item.eventStart],
    ["Ends", item.eventEnd !== item.eventStart ? item.eventEnd : null],
  ].filter((date): date is [string, string] => !!date[1]);
  // The summary is our own one-line answer; the details add to it unless they are the stock line.
  const details = item.eligibilityDetails && !item.eligibilityDetails.startsWith(defaultEligibility) ? item.eligibilityDetails : null;
  const cycle = item.previousCycle;
  const cycleDates = cycle
    ? ([
        ["Applications opened", cycle.applicationsOpen],
        ["Application deadline", cycle.applicationDeadline],
        ["Started", cycle.eventStart],
        ["Ended", cycle.eventEnd],
      ].filter((date): date is [string, string] => !!date[1]) as [string, string][])
    : [];
  const canApply = item.status === "open" && !needsTeacher(item);
  const calendar = calendarDates([item], today);
  // The one date that matters, said in words right under the title.
  const at = item.status === "closed" ? null : listDate(item);
  const word = at && !at.lastYear ? dateWord(item, at.date) : null;
  const keyDate =
    at && word
      ? `${word === "closes" ? "Apply by" : word === "opens" ? "Opens" : "Happens"} ${spokenDate(at.date)}${at.date.length === 10 ? ` ${at.date.slice(0, 4)}` : ""}${
          word === "happens" && item.eventTime ? `, ${item.eventTime}` : ""
        }`
      : null;
  const confidence = confidenceLabel(item);
  return (
    <dialog
      ref={dialog}
      className="sheet detail"
      aria-labelledby="detail-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === dialog.current) onClose();
      }}
    >
      <div className="sheet-inner">
        <button className="sheet-close" aria-label="Close details" onClick={onClose}>
          <Icon name="close" />
        </button>
        <Picture id={pictureFor(item)} className="detail-pic" />
        <p className="detail-chips">
          <span className={`chip ${item.status === "open" ? "chip-accent" : ""}`}>{statusName[item.status]}</span>
          <span className="chip">{kindWord(item)}</span>
          <span className="chip">{whenLabel(item)}</span>
          <span className="chip">{costLabel(item)}</span>
        </p>
        <h2 id="detail-title">{item.name}</h2>
        <p className="detail-provider">{item.provider}</p>
        {keyDate && (
          <p className="detail-when">
            <Icon name="calendar" size={17} /> {keyDate}
          </p>
        )}

        <div className="detail-actions">
          {canApply ? (
            <OfficialLink className="btn btn-primary" item={item}>
              {officialAction(item)} <Icon name="arrow" size={16} />
            </OfficialLink>
          ) : (
            <OfficialLink className="btn btn-ghost" item={item}>
              See the official page <Icon name="arrow" size={16} />
            </OfficialLink>
          )}
          <button className={`btn btn-icon ${saved ? "is-on" : ""}`} aria-pressed={saved} onClick={() => onSave(item.id)}>
            <Icon name={saved ? "check" : "bookmark"} size={17} />
            <span>{saved ? "In My plan" : "Add to My plan"}</span>
          </button>
          <button className="btn btn-icon" onClick={share}>
            <Icon name={shared === "Link copied" ? "check" : "share"} size={17} />
            <span>{shared === "Link copied" ? "Link copied" : "Share"}</span>
          </button>
        </div>

        {shared && shared !== "Link copied" && <p className="note-line">{shared}</p>}
        {calendar.length > 0 && (
          <details className="cal-add">
            <summary>
              <Icon name="calendar" size={16} /> Add {calendar.length === 1 ? "the date" : `the ${calendar.length} dates`} to my calendar
            </summary>
            <CalendarAdd entries={calendar} />
          </details>
        )}
        <p className="detail-lead">{item.description}</p>
        <h3>What you get out of it</h3>
        <p>{item.whyRelevant}</p>

        <h3>Can I take part?</h3>
        <p>{item.eligibilitySummary}</p>
        {details && details !== item.eligibilitySummary && <p>{details}</p>}
        {!details && <p className="note-line">The official page has the full rules; check them before you apply.</p>}
        {item.wideningParticipation && (
          <p className="note-line">This is an access programme for students from groups under-represented at university.</p>
        )}
        {needsTeacher(item) && (
          <div className="teacher-box">
            <p>
              {item.requiresTeacher
                ? "You can't enter this yourself. Your Economics teacher has to register your school."
                : "You can't apply on your own. Your school has to nominate you."}
            </p>
            <TeacherMessage key={item.id} item={item} />
          </div>
        )}

        <h3>Where and how much</h3>
        <ul className="facts">
          <li>
            <strong>Where</strong> {item.location} ({item.deliveryMode === "hybrid" ? "in person or online" : item.deliveryMode.replace("-", " ")})
          </li>
          {item.venue && (
            <li>
              <strong>Room</strong> {item.venue}
            </li>
          )}
          <li>
            <strong>Cost</strong>{" "}
            {item.costType === "free" ? "Free" : item.costType === "unknown" ? "Not listed on the official page" : costLabel(item)}
          </li>
          {item.timeNeeded && (
            <li>
              <strong>Time</strong> {item.timeNeeded}
            </li>
          )}
        </ul>
        {item.financialSupport && <p>{item.financialSupport}</p>}

        <h3>
          When{" "}
          {confidence !== "Confirmed" && <span className={`confidence confidence-${item.dateConfidence}`}>{confidence}</span>}
        </h3>
        {dates.length > 0 ? (
          <dl className="dates">
            {dates.map(([label, date]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  {formatDate(date, true)}
                  {label === "Happens" && item.eventTime && <span className="date-time">, {item.eventTime}</span>}
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          item.expectedWindow && <p>{item.expectedWindow}</p>
        )}
        {cycle && (
          <div className="last-cycle">
            <p>
              <strong>{cycle.label}</strong>, for reference only. Not confirmed for this year.
            </p>
            {cycleDates.length > 0 && (
              <dl className="dates">
                {cycleDates.map(([label, date]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{formatDate(date, true)}</dd>
                  </div>
                ))}
              </dl>
            )}
            {cycle.notes && <p>{cycle.notes}</p>}
          </div>
        )}

        <p className="source">
          <Icon name="info" size={16} />
          <span>
            Official page:{" "}
            <OfficialLink item={item}>{new URL(item.officialUrl).hostname.replace("www.", "")}</OfficialLink>
            , checked {formatDate(item.sourceLastChecked, true)}. Always go by that page.{" "}
            <a href={wrongDateLink(item)}>Something wrong? Tell us.</a>
          </span>
        </p>
      </div>
    </dialog>
  );
}
