"use client";

import { useEffect, useRef, useState } from "react";

/** A full-screen section that fades and slides in the first time it scrolls into view. */
export default function Reveal({
  id,
  label,
  children,
  startVisible = false,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
  startVisible?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || startVisible) return;
    // Hide only below-the-fold sections, so nothing flashes on load.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.6) return;
    setHidden(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setHidden(false);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [startVisible]);

  return (
    <section ref={ref} id={id} aria-label={label} className={`screen reveal${hidden ? " is-hidden" : ""}`}>
      {children}
    </section>
  );
}
