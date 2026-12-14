"use client";

import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { Icon } from "./icon";
import type { ReferenceImage } from "@/lib/reference-content";

export function PatientLibrary({ entries }: { entries: { title: string; category: string; description: string; card: ReactNode }[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const categories = [...new Set(entries.map(entry => entry.category))].sort();
  const term = query.trim().toLowerCase();
  const matches = entries.filter(entry => (!category || category === entry.category) && `${entry.title} ${entry.description}`.toLowerCase().includes(term));

  return <>
    <div className="library-controls">
      <div className="form-field"><label htmlFor="article-search">Search guides</label><input id="article-search" type="search" placeholder="For example, kidney stones" value={query} onChange={event => setQuery(event.target.value)} /></div>
      <div className="form-field"><label htmlFor="article-category">Topic</label><select id="article-category" value={category} onChange={event => setCategory(event.target.value)}><option value="">All topics</option>{categories.map(item => <option key={item}>{item}</option>)}</select></div>
    </div>
    <p className="muted result-count" role="status">{matches.length === 1 ? "1 guide" : `${matches.length} guides`}</p>
    {matches.length ? <div className="card-grid">{matches.map(entry => <div key={entry.title}>{entry.card}</div>)}</div> : <button className="button outline-button" onClick={() => { setQuery(""); setCategory(""); }}>Clear filters</button>}
  </>;
}

export function Gallery({ entries }: { entries: (ReferenceImage & { caption?: string })[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [index, setIndex] = useState(0);
  const current = entries[index];
  const move = (delta: number) => setIndex(value => (value + delta + entries.length) % entries.length);

  return <>
    <div className="gallery-grid">
      {entries.map((photo, i) => <button className="gallery-tile" type="button" key={photo.src + i} aria-label={`Open image ${i + 1}: ${photo.alt}`} onClick={event => {
        opener.current = event.currentTarget;
        setIndex(i);
        dialog.current?.showModal();
      }}>
        <div className="gallery-image">
          <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 540px) 94vw, (max-width: 820px) 46vw, (max-width: 1350px) 30vw, 390px" />
          <span className="gallery-enlarge"><Icon name="plus" /></span>
        </div>
        {photo.caption && <span>{photo.caption}</span>}
      </button>)}
    </div>
    <dialog ref={dialog} className="lightbox" aria-labelledby="gallery-title" onClose={() => opener.current?.focus()} onKeyDown={event => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        move(event.key === "ArrowLeft" ? -1 : 1);
      }
    }}>
      <div className="lightbox-inner">
        <div className="lightbox-header"><h2 id="gallery-title">{current.caption || "Practice gallery"}</h2><button className="icon-button" type="button" aria-label="Close image" autoFocus onClick={() => dialog.current?.close()}><Icon name="close" /></button></div>
        <div className="lightbox-photo"><img src={current.src} alt={current.alt} loading="lazy" /></div>
        <div className="lightbox-control">
          <button className="button outline-button" type="button" onClick={() => move(-1)}>Previous</button>
          <span aria-live="polite">{index + 1} of {entries.length}</span>
          <button className="button outline-button" type="button" onClick={() => move(1)}>Next</button>
        </div>
      </div>
    </dialog>
  </>;
}
