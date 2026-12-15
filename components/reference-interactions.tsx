
"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { Icon } from "./icon";
import type { ReferenceSlide } from "@/lib/reference-content";

const portrait: ReferenceSlide = {
  src: "/reference-media/kishor-kumar-behera-photo.webp",
  alt: "Dr. Kishore Kumar Behera in his white coat",
  dimensions: [834, 853],
};


/* =========================================
   PRACTICE NOTICE
========================================= */

export function PracticeNotice({
  notice,
}: {
  notice: string;
}) {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className="reference-notice"
      data-paused={paused}
    >
      <div className="notice-window">
        <div className="reference-notice-track">
          <span>{notice}</span>
          <span aria-hidden="true">{notice}</span>
        </div>
      </div>

      <button
        type="button"
        className="notice-toggle"
        aria-label={
          paused
            ? "Resume announcement"
            : "Pause announcement"
        }
        onClick={() => setPaused(!paused)}
      >
        {paused ? "▶" : "Ⅱ"}
      </button>
    </div>
  );
}


/* =========================================
   PRACTICE STATISTICS
========================================= */

export function PracticeStatistic({
  label,
}: {
  label: string;
}) {
  const output = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = output.current;

    const motion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (
      !node ||
      motion.matches ||
      !window.IntersectionObserver
    ) {
      return;
    }

    const value = Number(
      label.replace(/[, +]/g, "")
    );

    const suffix = label.endsWith("+") ? "+" : "";

    const format = new Intl.NumberFormat("en-IN");

    let frame = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        if (
          !entries.some(
            (entry) => entry.isIntersecting
          )
        ) {
          return;
        }

        observer.disconnect();

        const start = performance.now();

        function draw(now: number) {
          const t = Math.min(
            1,
            (now - start) / 750
          );

          if (node) {
            node.textContent =
              t === 1
                ? label
                : format.format(
                    Math.round(
                      value * (1 - (1 - t) ** 3)
                    )
                  ) + suffix;
          }

          if (t < 1) {
            frame = requestAnimationFrame(draw);
          }
        }

        frame = requestAnimationFrame(draw);
      }
    );

    function stop() {
      observer.disconnect();
      cancelAnimationFrame(frame);

      if (node) {
        node.textContent = label;
      }
    }

    observer.observe(node);

    motion.addEventListener("change", stop);

    return () => {
      stop();
      motion.removeEventListener("change", stop);
    };
  }, [label]);

  return (
    <strong className="practice-stat">
      <span className="sr-only">{label}</span>

      <span aria-hidden="true" ref={output}>
        {label}
      </span>
    </strong>
  );
}


/* =========================================
   REFERENCE SLIDESHOW
========================================= */

export function ReferenceSlideshow({
  slides: highlights,
}: {
  slides: ReferenceSlide[];
}) {
  const slides = [portrait, ...highlights];

  const [active, setActive] = useState(0);

  const [playing, setPlaying] = useState(false);

  const [focused, setFocused] = useState(false);

  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const sync = () => setPlaying(!motion.matches);

    sync();

    motion.addEventListener("change", sync);

    return () => {
      motion.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (
      !playing ||
      focused ||
      hovered ||
      slides.length < 2
    ) {
      return;
    }

    const timer = window.setInterval(
      () =>
        setActive(
          (value) => (value + 1) % slides.length
        ),
      7000
    );

    return () => window.clearInterval(timer);
  }, [
    playing,
    focused,
    hovered,
    slides.length,
  ]);

  function choose(index: number) {
    setPlaying(false);

    setActive(
      (index + slides.length) % slides.length
    );
  }

  return (
    <section
      className="reference-slider"
      aria-label="Practice highlights"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (
          !event.currentTarget.contains(
            event.relatedTarget
          )
        ) {
          setFocused(false);
        }
      }}
      onKeyDown={(event) => {
        if (
          event.key === "ArrowLeft" ||
          event.key === "ArrowRight"
        ) {
          event.preventDefault();

          choose(
            active +
              (event.key === "ArrowLeft" ? -1 : 1)
          );
        }
      }}
    >
      <div
        className="reference-slides"
        aria-live={
          playing && !focused && !hovered
            ? "off"
            : "polite"
        }
      >
        {slides.map((slide, i) => (
          <div
            key={slide.src}
            className={
              i === 0
                ? "reference-slide practice-portrait"
                : "reference-slide practice-banner"
            }
            hidden={active !== i}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              width={slide.dimensions[0]}
              height={slide.dimensions[1]}
              srcSet={slide.variants
                ?.map(
                  (image) =>
                    `${image.src} ${image.width}w`
                )
                .join(", ")}
              sizes="(max-width: 760px) 94vw, 42vw"
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={
                i === 0 ? "high" : "low"
              }
            />
          </div>
        ))}
      </div>

      {slides.length > 1 && (
        <>
          <button
            type="button"
            className="slide-control slide-prev"
            aria-label="Previous slide"
            onClick={() => choose(active - 1)}
          >
            <Icon name="chevron" />
          </button>

          <button
            type="button"
            className="slide-control slide-next"
            aria-label="Next slide"
            onClick={() => choose(active + 1)}
          >
            <Icon name="chevron" />
          </button>

          <div className="practice-slide-footer">
            <div className="practice-signature">
              <strong>
                Dr. Kishore Kumar Behera
              </strong>

              <span>Consultant Urologist</span>
            </div>

            <div className="slide-pagination">
              {slides.map((slide, i) => (
                <button
                  type="button"
                  key={slide.src}
                  className="slide-dot"
                  aria-label={`Show slide ${i + 1}`}
                  aria-pressed={active === i}
                  onClick={() => choose(i)}
                />
              ))}

              <button
                type="button"
                className="slide-play"
                aria-label={
                  playing
                    ? "Pause slideshow"
                    : "Play slideshow"
                }
                onClick={() =>
                  setPlaying((value) => !value)
                }
              >
                {playing ? "Ⅱ" : "▶"}
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}


/* =========================================
   FLOATING APPOINTMENT BUTTONS
========================================= */

export function FloatingAppointment({
  phone,
  whatsapp,
  href,
}: {
  phone: string;
  whatsapp: string;
  href: string;
  online: boolean;
}) {
  return (
    <>
      {/* Redirect to existing appointment form */}

      <a
        className="floating-appointment"
        href={href}
      >
        Book An Appointment
      </a>


      {/* Existing phone call button */}

      <a
        className="floating-call"
        href={`tel:${phone}`}
        aria-label="Call the clinic"
      >
        <Icon name="phone" size={25} />
      </a>


      {/* Existing WhatsApp button */}

      <a
        className="floating-whatsapp"
        href={whatsapp}
        aria-label="Message the clinic on WhatsApp"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="30"
          height="30"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4.5 18.4 3 21l3.8-1a9 9 0 1 0-2.3-1.6Z" />

          <path d="M8.5 7.8h1.2l1.1 2.6-.9.9a7.8 7.8 0 0 0 3.1 2.9l.9-1 2.6 1.1v1.1c0 .8-.6 1.3-1.4 1.3-3.5 0-7.9-4.3-7.9-7.7 0-.7.5-1.2 1.3-1.2Z" />
        </svg>
      </a>
    </>
  );
}


/* =========================================
   REFERENCE REVIEW CAROUSEL
========================================= */

export function ReferenceReviewCarousel({
  children,
}: {
  children: ReactNode;
}) {
  const track = useRef<HTMLDivElement>(null);

  const move = (direction: number) => {
    const list = track.current;

    if (!list) return;

    list.scrollBy({
      left: list.clientWidth * direction,

      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <div className="reference-review-carousel">

      <div
        className="ti-reviews-container-wrapper"
        ref={track}
        role="region"
        aria-label="Google reviews"
        tabIndex={0}
      >
        {children}
      </div>

      <div className="reference-review-controls">

        <button
          type="button"
          aria-label="Previous reviews"
          onClick={() => move(-1)}
        >
          <Icon name="chevron" />
        </button>

        <button
          type="button"
          aria-label="Next reviews"
          onClick={() => move(1)}
        >
          <Icon name="chevron" />
        </button>

      </div>
    </div>
  );
}
