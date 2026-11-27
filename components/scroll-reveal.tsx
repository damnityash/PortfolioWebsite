"use client";

import { useEffect } from "react";

/**
 * Reveals sections as they scroll into view. Sections are only hidden once this
 * runs, and only if they start below the fold, so the page works without JS.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const hidden = Array.from(document.querySelectorAll(".section")).filter(
      (el) => el.getBoundingClientRect().top >= window.innerHeight,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Also reveal anything already scrolled past, e.g. after a jump link.
          if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue;
          entry.target.classList.remove("reveal-pending");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    for (const el of hidden) {
      el.classList.add("reveal", "reveal-pending");
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
      for (const el of hidden) el.classList.remove("reveal", "reveal-pending");
    };
  }, []);

  return null;
}
