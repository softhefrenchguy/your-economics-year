import { useEffect, useRef, useState } from "react";
import { quiz } from "../data/quiz";
import { countEvent } from "../lib/clicks";
import type { ViewId } from "../lib/links";
import { PageLink } from "./PageLink";

// The small question card on the home page: guess, see the answer, next one. Nothing is kept on the
// device. Each answered question is counted as one GoatCounter event (question/<id>), without what
// was picked.
export function HomeQuiz({ onGo }: { onGo: (view: ViewId) => void }) {
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const question = quiz[at];
  const answered = picked !== null;

  // The button just pressed is gone, so move on to the new heading (read out by screen readers too).
  useEffect(() => {
    if (moved.current) heading.current?.focus({ preventScroll: true });
  }, [at, picked]);

  function pick(option: number) {
    moved.current = true;
    countEvent(`question/${question.id}`, `Question answered: ${question.term}`);
    setPicked(option);
    const next = quiz[at + 1];
    if (next) new Image().src = next.picture;
  }
  function next() {
    setPicked(null);
    setAt(at + 1);
  }

  return (
    <aside className="hq" aria-label="Quick question">
      <div className="hq-art" style={{ background: question.tint }}>
        {/* Both drawings are there from the start, so the answer shows straight away. */}
        <img src={question.picture} alt={question.pictureAlt} hidden={answered} />
        <img src={question.answerPicture} alt={question.answerAlt} hidden={!answered} />
      </div>
      <div className="hq-say">
        <p className="hq-count">
          <span>Quick question</span>
          <span>
            {at + 1} of {quiz.length}
          </span>
        </p>
        {answered ? (
          <>
            <h2 ref={heading} tabIndex={-1}>
              {question.answer} {picked === question.right ? "You got it." : "Got you."}
            </h2>
            <p>{question.why}</p>
            <p>
              <strong>{question.term}</strong>: {question.meaning}
            </p>
            {at < quiz.length - 1 ? (
              <button className="btn btn-ink" onClick={next}>
                Next one
              </button>
            ) : (
              <PageLink to="browse" onGo={onGo} className="btn btn-ink">
                Find something to enter
              </PageLink>
            )}
          </>
        ) : (
          <>
            <h2 ref={heading} tabIndex={-1}>
              {question.ask}
            </h2>
            <div className="hq-pick">
              {question.options.map((option, index) => (
                <button key={option} className="btn" onClick={() => pick(index)}>
                  {option}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </aside>
  );
}
