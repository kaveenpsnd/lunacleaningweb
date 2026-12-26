"use client";

import { useEffect } from "react";

/**
 * Marks the page while a `[data-quiet-bar-zone]` (the calculator's options or the quote form)
 * fills the lower part of the screen. The phone bar and the WhatsApp button then step aside
 * (globals.css, `.contact-bar`), so they never cover the options, the fields or "Send".
 */
export function QuietBar() {
  useEffect(() => {
    const zones = document.querySelectorAll("[data-quiet-bar-zone]");
    if (zones.length === 0) return;
    const root = document.documentElement;
    const inside = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) inside.add(target);
          else inside.delete(target);
        }
        root.toggleAttribute("data-quiet-bar", inside.size > 0);
      },
      // A band across the lower half of the screen, just above the bar.
      { rootMargin: "-55% 0px -20% 0px" },
    );
    zones.forEach((zone) => observer.observe(zone));
    return () => {
      observer.disconnect();
      root.removeAttribute("data-quiet-bar");
    };
  }, []);
  return null;
}
