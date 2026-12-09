import { formatDate } from "../lib/opportunities";
import { googleLink, icsFor, outlookLink, type CalendarDate } from "../lib/calendar";

const stepWord = { deadline: "Deadline", opens: "Applications open", event: "It happens", ends: "It ends" } as const;

// Saves an .ics file the browser made: on an iPhone or Mac it opens straight in Calendar.
export function downloadIcs(entries: CalendarDate[], name: string) {
  const url = URL.createObjectURL(new Blob([icsFor(entries, new Date().toISOString())], { type: "text/calendar;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${name}.ics`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// One row per date, each named, with a button for each kind of calendar. Google and Outlook open
// the event ready to save; Apple gets a one-event file.
export function CalendarAdd({ entries, showItem = false }: { entries: CalendarDate[]; showItem?: boolean }) {
  return (
    <ul className="cal-list">
      {entries.map((entry) => (
        <li key={`${entry.item.id}-${entry.step.kind}-${entry.step.date}`} className="cal-row">
          <p>
            <strong>{formatDate(entry.step.date, true)}</strong> {stepWord[entry.step.kind]}
            {showItem && <span className="cal-item">{entry.item.name}</span>}
          </p>
          <div className="cal-buttons">
            <a className="btn btn-plain btn-small" href={googleLink(entry)} target="_blank" rel="noopener noreferrer">
              Google
            </a>
            <a className="btn btn-plain btn-small" href={outlookLink(entry)} target="_blank" rel="noopener noreferrer">
              Outlook
            </a>
            <button className="btn btn-plain btn-small" onClick={() => downloadIcs([entry], entry.item.id)}>
              Apple / iPhone
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
