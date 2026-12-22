import { useEffect, useState } from "react";

export default function TypingTitle({ titles }) {
  const [titleIndex, setTitleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = titles[titleIndex];
    const complete = text === current;
    const empty = text === "";
    const delay = complete ? 1600 : deleting ? 35 : 75;

    const timer = window.setTimeout(() => {
      if (complete && !deleting) {
        setDeleting(true);
      } else if (empty && deleting) {
        setDeleting(false);
        setTitleIndex((value) => (value + 1) % titles.length);
      } else {
        setText((value) => deleting ? value.slice(0, -1) : current.slice(0, value.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, deleting, titleIndex, titles]);

  return <span className="typing-title">{text}<span className="typing-caret" aria-hidden="true" /></span>;
}
