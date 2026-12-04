"use client";

import { useEffect, useState } from "react";

/** Types each word, pauses, backspaces, and moves to the next. */
export default function Typing({ words }: { words: string[] }) {
  const [text, setText] = useState(words[0] ?? "");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let wi = 0;
    let n = words[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      let delay = 70;
      if (deleting) {
        n -= 1;
        delay = 35;
        if (n <= 0) {
          n = 0;
          deleting = false;
          wi = (wi + 1) % words.length;
          delay = 350;
        }
      } else {
        n += 1;
        if (n >= words[wi].length) {
          n = words[wi].length;
          deleting = true;
          delay = 1700;
        }
      }
      setText(words[wi].slice(0, n));
      timer = setTimeout(tick, delay);
    };

    timer = setTimeout(tick, 1600);
    return () => clearTimeout(timer);
  }, [words]);

  return (
    <>
      <span className="sr-only">{words.join(", ")}</span>
      <em aria-hidden="true">{text}</em>
      <span className="caret" aria-hidden="true" />
    </>
  );
}
