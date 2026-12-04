"use client";

import Image from "next/image";
import Link from "next/link";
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
                <p>{p.summary}</p>
                <Link className="btn" href={`/work/${p.slug}`}>
                  View case study →
                </Link>
              </div>
            </div>
            <div className="panel__shot">
              {p.cover ? (
                <Image src={p.cover} alt={`${p.title} screenshot`} width={900} height={700} />
              ) : (
                <span>[ screenshot ]</span>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
