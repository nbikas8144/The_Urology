"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/icon";
import type { Section } from "@/lib/services";

export function TreatmentTabs({ items, name, visuals }: { items: readonly Section[]; name: string; visuals?: readonly ReactNode[] }) {
  const id = useId();
  const [selected, select] = useState(0);
  const controls = useRef<(HTMLButtonElement | null)[]>([]);

  function navigate(event: KeyboardEvent<HTMLButtonElement>, current: number) {
    const next = {
      ArrowRight: (current + 1) % items.length,
      ArrowLeft: (current + items.length - 1) % items.length,
      Home: 0,
      End: items.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    controls.current[next]?.focus();
  }

  return <div className="care-tabs">
    <div className="care-tablist" role="tablist" aria-label={name}>
      {items.map(([heading], index) => <button type="button" role="tab" key={heading}
        ref={node => { controls.current[index] = node; }}
        id={`${id}-tab-${index}`} aria-controls={`${id}-panel-${index}`}
        tabIndex={selected === index ? 0 : -1} aria-selected={selected === index}
        onClick={() => select(index)} onKeyDown={event => navigate(event, index)}>{heading}</button>)}
    </div>
    {items.map(([heading, copy], index) => <div key={heading} role="tabpanel" tabIndex={0}
      id={`${id}-panel-${index}`} aria-labelledby={`${id}-tab-${index}`} hidden={selected !== index}>
      {visuals ? <div className="care-tab-feature">
        {visuals[index]}
        <div><h3>{heading}</h3><p>{copy}</p></div>
      </div> : <><h3>{heading}</h3><p>{copy}</p></>}
    </div>)}
  </div>;
}

export type DirectoryEntry = {
  href: string;
  name: string;
  intro: string;
  icon: string;
  category: "Cancer care" | "Stone care" | "Minimally invasive";
  keywords: string;
};

const categories = ["All services", "Cancer care", "Stone care", "Minimally invasive"] as const;

export function TreatmentDirectory({ entries }: { entries: DirectoryEntry[] }) {
  const [query, setQuery] = useState("");
  const [category, select] = useState<(typeof categories)[number]>("All services");
  const term = query.toLowerCase().trim();
  const results = entries.filter(entry => (category === "All services" || entry.category === category ||
    (category === "Minimally invasive" && entry.category === "Stone care"))
    && `${entry.name} ${entry.intro} ${entry.keywords}`.toLowerCase().includes(term));

  return <div className="care-directory" id="treatment-list">
    <div className="care-directory-tools">
      <label htmlFor="treatment-query">Search conditions and treatments</label>
      <div className="care-directory-search">
        <Icon name="search" size={20} />
        <input id="treatment-query" type="search" value={query} onChange={event => setQuery(event.target.value)}
          placeholder="Search by condition or procedure" />
      </div>
      <div className="care-directory-filters" role="group" aria-label="Treatment category">
        {categories.map(item => <button type="button" key={item} aria-pressed={item === category}
          onClick={() => select(item)}>{item}</button>)}
      </div>
    </div>
    <p className="care-result-count" role="status">{results.length} {results.length === 1 ? "result" : "results"}</p>
    {results.length ? <ul className="care-directory-grid">
      {results.map(entry => <li key={entry.href} data-category={entry.category}>
        <Link href={entry.href} className="care-directory-card">
          <span className="care-directory-symbol"><Icon name={entry.icon} size={40}/></span>
          <span className="care-card-category">{entry.category}</span>
          <h3>{entry.name}</h3><p>{entry.intro}</p>
          <span className="care-card-arrow" aria-hidden="true"><Icon name="arrow" size={20}/></span>
        </Link>
      </li>)}
    </ul> : <div className="care-empty">
      <h3>No matching treatments</h3><p>Try a different search or clear the filters.</p>
      <button type="button" className="care-button care-button--outline" onClick={() => { setQuery(""); select("All services"); }}>
        Clear filters
      </button>
    </div>}
  </div>;
}

export function CareMotion() {
  const pathname = usePathname();
  useEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("care-enter");
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.14 });
    document.querySelectorAll(".care-page [data-care-enter]").forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}
