"use client";

import Image from "next/image";
import PanelArt from "./PanelArt";
import { useState } from "react";
import type { Project } from "@/content/site";

/** Tall project panels; hovering or clicking one expands it. */
export default function ProjectAccordion({ projects }: { projects: Project[] }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="accordion">
      {projects.map((p, i) => (
        <article
          key={p.slug}
          className={`panel${i === open ? " is-open" : ""}`}
          onMouseEnter={() => setOpen(i)}
        >
          <button type="button" className="panel__tab" onClick={() => setOpen(i)} onFocus={() => setOpen(i)} aria-label={`Open ${p.title}`}>
            <span>0{i + 1}</span>
            <b>{p.title}</b>
            <span className="plus">+</span>
          </button>
          <div className="panel__body">
            <div className="panel__text">
              <small>
                0{i + 1} · {p.kind}
              </small>
              <div>
                <h3 className="display">{p.title}</h3>
                <p className="panel__meta">{p.meta}</p>
                <ul className="panel__bullets">
                  {p.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="panel__shot">
              {p.cover.startsWith("http") ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.cover} alt={`${p.title}`} loading="lazy" className="panel__img" />
              ) : p.cover ? (
                <Image src={p.cover} alt={`${p.title}`} fill sizes="(max-width: 860px) 100vw, 45vw" style={{ objectFit: "cover", objectPosition: "center 40%" }} />
              ) : (
                <PanelArt kind={p.slug} />
              )}
              {p.credit && (
                <a className="panel__credit" href={p.creditUrl}>
                  {p.credit}
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
