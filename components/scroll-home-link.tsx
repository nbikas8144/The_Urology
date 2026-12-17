"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function ScrollHomeLink() {
  const pathname = usePathname();

  return (
    <Link
      href="/"
      onClick={(event) => {
        if (
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey ||
          event.altKey
        ) return;

        if (pathname === "/") {
          event.preventDefault();

          window.scrollTo({
            top: 0,
            left: 0,
            behavior: "smooth",
          });
        }
      }}
    >
      Home
    </Link>
  );
}