"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Slide = { src: string; title: string; caption: string };

/** Cross-fades through photos every few seconds; pauses on hover. */
export default function PhotoCarousel({ slides, interval = 4000 }: { slides: Slide[]; interval?: number }) {
  const [i, setI] = useState(0);
  const paused = useRef(false);
  const [restart, setRestart] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (!paused.current) setI((v) => (v + 1) % slides.length);
    }, interval);
    return () => clearInterval(id);
  }, [slides.length, interval, restart]);

  const cur = slides[i];

  return (
    <div
      className="carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Photos"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
    >
      {slides.map((s, k) => (
        <div key={s.title} className={`carousel__slide${k === i ? " is-active" : ""}`} aria-hidden={k !== i}>
          {s.src ? (
            <Image src={s.src} alt={s.title} fill sizes="(max-width: 860px) 100vw, 40vw" style={{ objectFit: "cover" }} priority={k === 0} />
          ) : (
            <div className="carousel__placeholder">[ {s.title} photo ]</div>
          )}
        </div>
      ))}
      <div className="carousel__caption">
        <div aria-live="polite">
          <strong>{cur.title}</strong>
          <span>{cur.caption}</span>
        </div>
        <div className="carousel__dots">
          {slides.map((s, k) => (
            <button
              key={s.title}
              type="button"
              aria-label={`Show ${s.title}`}
              aria-current={k === i}
              onClick={() => {
                setI(k);
                setRestart((r) => r + 1);
              }}
            >
              <i />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
