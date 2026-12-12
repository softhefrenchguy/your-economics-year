import type { Opportunity } from "../types/opportunity";
import { costInline, whoTag } from "../lib/display";
import type { NextCard as Card } from "../lib/homeNext";
import { pictureFor } from "../lib/pictures";
import { Icon } from "./Icon";
import { Picture } from "./Picture";

// A listing on the home page and in an empty My plan: a drawing, the date with how long is left, then the same facts and
// save button as everywhere else.
export function NextCard({
  card,
  saved,
  onOpen,
  onSave,
}: {
  card: Card;
  saved: boolean;
  onOpen: (item: Opportunity) => void;
  onSave: (id: string) => void;
}) {
  const { item } = card;
  const who = whoTag(item);
  return (
    <article className="next-card">
      <Picture id={pictureFor(item)} />
      <div className="next-what">
        <p className="next-when">
          {card.when} {card.left && <span className="nowrap">{card.left}</span>}
        </p>
        <h3>
          <button onClick={() => onOpen(item)}>{item.name}</button>
        </h3>
        <p>
          {item.costType === "free" ? <mark className="hl-free">free</mark> : <span className="next-cost">{costInline(item)}</span>} ·{" "}
          {card.line}
          {who && <span className="who-tag"> · {who}</span>}
        </p>
      </div>
      <button
        className={`save ${saved ? "is-on" : ""}`}
        aria-pressed={saved}
        aria-label={saved ? `Remove ${item.name} from My plan` : `Save ${item.name} to My plan`}
        onClick={() => onSave(item.id)}
      >
        <Icon name={saved ? "check" : "bookmark"} size={18} />
      </button>
    </article>
  );
}
