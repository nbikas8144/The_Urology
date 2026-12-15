"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Icon } from "./icon";

type Item = { label: string; href: string };
type Group = { label: string; items: Item[] };

export function Navigation({ items, appointment }: { items: (Item | Group)[]; appointment: Item }) {
  const path = usePathname();
  const desktop = useRef<HTMLElement>(null);
  const mobile = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const collapse = () => {
      for (const item of desktop.current?.querySelectorAll("details[open]") ?? []) item.removeAttribute("open");
      mobile.current?.removeAttribute("open");
    };
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !desktop.current?.contains(event.target) && !mobile.current?.contains(event.target)) collapse();
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      const opened = desktop.current?.querySelector("details[open]") ?? (mobile.current?.open ? mobile.current : null);
      if (opened) {
        event.preventDefault();
        opened.querySelector("summary")?.focus();
        collapse();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  function navLink(item: Item) {
    return <Link href={item.href} aria-current={path === item.href ? "page" : undefined} onClick={event => {
      event.currentTarget.closest<HTMLDetailsElement>("details")?.removeAttribute("open");
      mobile.current?.removeAttribute("open");
    }}>{item.label}</Link>;
  }

  function links(prefix: string) {
    return items.map(item => "items" in item ? (
        <li key={item.label} className="nav-group">
          <details name={prefix}>
            <summary>{item.label}<Icon name="chevron" size={14} /></summary>
            <ul className="nav-dropdown">{item.items.map(child => <li key={child.href}>{navLink(child)}</li>)}</ul>
          </details>
        </li>
      ) : <li key={item.href}>{navLink(item)}</li>);
  }

  return <>
    <nav className="desktop-nav" aria-label="Main navigation" ref={desktop}><ul>{links("desktop-links")}</ul></nav>
    <details className="mobile-menu" ref={mobile}>
      <summary><Icon name="menu" /><span>Menu</span></summary>
      <nav aria-label="Mobile navigation">
        <ul>{links("mobile-links")}</ul>
        
      <Link
  className="button"
  href={appointment.href}
  onClick={() => mobile.current?.removeAttribute("open")}
>
  {appointment.label}
</Link>
      </nav>
    </details>
  </>;
}
