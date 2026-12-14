"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches ||
      !window.IntersectionObserver
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add(
              "reference-reveal"
            );

            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0,
      }
    );

    const elements = document.querySelectorAll(
      ".reference-home .et_pb_row:not(:first-child) > .et_pb_column, " +
      ".reference-profile .et_pb_section:not(:first-child) .et_pb_column, " +
      ".reference-archive .et_pb_salvattore_content article, .reference-gallery .gallery-tile"
    );

    elements.forEach((element) => {
      if (
        element.getBoundingClientRect().top >
        window.innerHeight
      ) {
        observer.observe(element);
      }
    });

    return () => {
      observer.disconnect();

      elements.forEach((element) => {
        element.classList.remove(
          "reference-reveal"
        );
      });
    };
  }, [pathname]);

  return null;
}
