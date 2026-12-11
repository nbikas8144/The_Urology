"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { AppointmentForm } from "./appointment-form";
import { Icon } from "./icon";
import type { ReferenceSlide } from "@/lib/reference-content";

export function ReferenceSlideshow({ slides }: { slides: ReferenceSlide[] }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!playing || focused || hovered || slides.length < 2) return;
    const timer = window.setInterval(() => setActive(value => (value + 1) % slides.length), 7000);
    return () => window.clearInterval(timer);
  }, [playing, focused, hovered, slides.length]);

  function choose(index: number) {
    setPlaying(false);
    setActive((index + slides.length) % slides.length);
  }

  return <section className="reference-slider" aria-label="Practice highlights"
    onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
    onFocus={() => setFocused(true)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
    onKeyDown={event => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        choose(active + (event.key === "ArrowLeft" ? -1 : 1));
      }
    }}>
    <div className="reference-slides" aria-live={playing && !focused && !hovered ? "off" : "polite"}>
      {slides.map((slide, i) => <div key={slide.src} className="reference-slide" hidden={active !== i}>
        <img src={slide.src} alt={slide.alt} width={slide.dimensions[0]} height={slide.dimensions[1]}
          srcSet={slide.variants?.map(image => `${image.src} ${image.width}w`).join(", ")} sizes="100vw"
          loading={i === 0 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "low"} />
      </div>)}
    </div>
    {slides.length > 1 && <>
      <button type="button" className="slide-control slide-prev" aria-label="Previous slide" onClick={() => choose(active - 1)}><Icon name="chevron" /></button>
      <button type="button" className="slide-control slide-next" aria-label="Next slide" onClick={() => choose(active + 1)}><Icon name="chevron" /></button>
      <div className="slide-pagination">
        {slides.map((slide, i) => <button type="button" key={slide.src} className="slide-dot" aria-label={`Show slide ${i + 1}`} aria-pressed={active === i} onClick={() => choose(i)} />)}
        <button type="button" className="slide-play" aria-label={playing ? "Pause slideshow" : "Play slideshow"} onClick={() => setPlaying(value => !value)}>{playing ? "Ⅱ" : "▶"}</button>
      </div>
    </>}
  </section>;
}

export function FloatingAppointment({ phone, whatsapp, href, online }: { phone: string; whatsapp: string; href: string; online: boolean }) {
  const pathname = usePathname();
  const popup = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLAnchorElement>(null);

  function open(event: MouseEvent<HTMLAnchorElement>) {
    if (!popup.current?.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    popup.current.showModal();
  }

  return <>
    <a className="floating-appointment" href={href} onClick={open} ref={trigger}>Book An Appointment</a>
    <a className="floating-call" href={`tel:${phone}`} aria-label="Call the clinic"><Icon name="phone" size={25} /></a>
    <a className="floating-whatsapp" href={whatsapp} aria-label="Message the clinic on WhatsApp">
      <svg aria-hidden="true" viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 18.4 3 21l3.8-1a9 9 0 1 0-2.3-1.6Z" />
        <path d="M8.5 7.8h1.2l1.1 2.6-.9.9a7.8 7.8 0 0 0 3.1 2.9l.9-1 2.6 1.1v1.1c0 .8-.6 1.3-1.4 1.3-3.5 0-7.9-4.3-7.9-7.7 0-.7.5-1.2 1.3-1.2Z" />
      </svg>
    </a>
    <dialog className="reference-booking-dialog" ref={popup} aria-labelledby="popup-appointment-title" onClose={() => trigger.current?.focus()}>
      <button type="button" className="reference-dialog-close" aria-label="Close appointment form" autoFocus onClick={() => popup.current?.close()}><Icon name="close" /></button>
      <h2 id="popup-appointment-title">Schedule An Appointment</h2>
      <AppointmentForm online={online} id="reference-popup-appointment" permalink={pathname} />
    </dialog>
  </>;
}

export function ReferenceReviewCarousel({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const move = (direction: number) => {
    const list = track.current;
    if (!list) return;
    list.scrollBy({ left: list.clientWidth * direction, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return <div className="reference-review-carousel">
    <div className="ti-reviews-container-wrapper" ref={track} role="region" aria-label="Google reviews" tabIndex={0}>{children}</div>
    <div className="reference-review-controls">
      <button type="button" aria-label="Previous reviews" onClick={() => move(-1)}><Icon name="chevron" /></button>
      <button type="button" aria-label="Next reviews" onClick={() => move(1)}><Icon name="chevron" /></button>
    </div>
  </div>;
}
