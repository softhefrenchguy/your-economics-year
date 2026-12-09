import { useId, useState } from "react";
import type { Opportunity } from "../types/opportunity";
import { teacherMessage } from "../lib/display";
import { Icon } from "./Icon";

// The message for a teacher, shown in a box the student can change before copying or emailing it.
// Nothing is sent from the site: "Email it" only opens the student's own email app with the text filled in.
export function TeacherMessage({ item }: { item: Opportunity }) {
  const [text, setText] = useState(() => teacherMessage(item));
  const [status, setStatus] = useState("");
  const id = useId();

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Copied. Paste it to your teacher.");
    } catch {
      setStatus("Couldn't copy. Select the text in the box and copy it.");
    }
    window.setTimeout(() => setStatus(""), 3000);
  }

  const mailto = `mailto:?subject=${encodeURIComponent(item.name)}&body=${encodeURIComponent(text)}`;

  return (
    <div className="teacher-msg">
      <label htmlFor={id}>Message for your teacher (change anything you like)</label>
      <textarea id={id} rows={5} value={text} onChange={(event) => setText(event.target.value)} />
      <div className="teacher-msg-actions">
        <button className="btn btn-ink" onClick={copy}>
          <Icon name={status.startsWith("Copied") ? "check" : "mail"} size={16} /> Copy message
        </button>
        <a className="btn btn-plain" href={mailto}>
          Email it
        </a>
        <span className="teacher-msg-status" role="status">
          {status}
        </span>
      </div>
    </div>
  );
}
