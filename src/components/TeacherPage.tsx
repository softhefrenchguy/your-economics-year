import type { Opportunity } from "../types/opportunity";
import { formatDate, teacherOpportunities } from "../lib/opportunities";
import { costLabel, statusName } from "../lib/display";
import { termsFrom, type Term } from "../lib/terms";
import { Icon } from "./Icon";
import { OfficialLink } from "./OfficialLink";

function whatsNeeded(item: Opportunity): string {
  if (item.requiresSchoolNomination) {
    if (item.status === "open" && item.applicationDeadline)
      return `Register your school by ${formatDate(item.applicationDeadline, true)}.`;
    if (item.status === "watchlist")
      return item.previousCycle
        ? `Not open yet. Last year teacher registration opened around ${item.previousCycle.applicationsOpen ? formatDate(item.previousCycle.applicationsOpen) : "the start of the school year"}. This year's date isn't confirmed.`
        : "Not open for entries yet.";
    return "Register your school when applications open.";
  }
  return item.expectedWindow ?? "Contact the provider directly to arrange this.";
}

function costLine(item: Opportunity): string {
  if (item.costType === "free") return "Free to take part.";
  if (item.costType === "unknown") return item.financialSupport ?? "Cost isn't listed on the official page, so check before you commit.";
  // A fee that varies (by school type, say) has no single costAmount; its note says it in full.
  if (item.costAmount == null && item.financialSupport) return item.financialSupport;
  return `${costLabel(item)} to take part.`;
}

function TeacherItem({ item }: { item: Opportunity }) {
  return (
    <article className="teacher-item">
      <div className="teacher-item-top">
        <div>
          <p className="provider">{item.provider}</p>
          <h3>{item.name}</h3>
        </div>
        <span className={`status-pill status-${item.status}`}>{statusName[item.status]}</span>
      </div>
      <p className="teacher-item-line">
        <Icon name="bell" size={14} /> {whatsNeeded(item)}
      </p>
      <p className="teacher-item-line">
        <Icon name="spark" size={14} /> {costLine(item)}
      </p>
      <p className="teacher-item-line">
        <Icon name="book" size={14} /> {item.eligibilitySummary}
      </p>
      {item.teacherPitch && <p className="teacher-pitch">{item.teacherPitch}</p>}
      <div className="source-note">
        <Icon name="info" />
        <p>
          <strong>Official source: </strong>
          <OfficialLink item={item}>{new URL(item.officialUrl).hostname.replace("www.", "")}</OfficialLink>
          <br />
          Checked {formatDate(item.sourceLastChecked, true)}
        </p>
      </div>
    </article>
  );
}

export function TeacherPage({
  opportunities,
  today,
  onPrint,
}: {
  opportunities: Opportunity[];
  today: string;
  onPrint: (term: Term) => void;
}) {
  const { nominated, direct } = teacherOpportunities(opportunities);
  const terms = termsFrom(today);
  return (
    <section className="page teacher-page" aria-labelledby="teacher-title">
      <h1 className="page-title" id="teacher-title">For teachers: five minutes for something a student wants to do</h1>
      <p className="page-intro">
        Students can't enter these on their own. They need your department to sign up or book. Everything else on the
        site, a student can do without you.
      </p>
      <div className="term-box">
        <div>
          <h2>A termly list to print or email</h2>
          <p>
            One page with every date in the term: what it is, the cost and who signs up. You can save it as a PDF.
          </p>
        </div>
        <div className="term-buttons">
          {terms.map((term) => (
            <button key={term.key} className="btn btn-ink" onClick={() => onPrint(term)}>
              <Icon name="calendar" size={16} /> {term.name}
            </button>
          ))}
        </div>
      </div>
      {nominated.length > 0 && (
        <div className="teacher-group">
          <h3 className="teacher-group-title">Your school enters students for these</h3>
          <p className="teacher-group-note">
            The organiser runs the selection. Some aren't open yet.
          </p>
          <div className="teacher-item-grid">
            {nominated.map((item) => (
              <TeacherItem key={item.id} item={item} />
            ))}
          </div>
        </div>
      )}
      {direct.length > 0 && (
        <div className="teacher-group">
          <h3 className="teacher-group-title">You can book these directly</h3>
          <p className="teacher-group-note">
            There's no selection, so pick a time that suits your timetable.
          </p>
          <div className="teacher-item-grid">
            {direct.map((item) => (
              <TeacherItem key={item.id} item={item} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
