"use client";

import { useEffect } from "react";

/**
 * Fades sections up gently as they scroll into view, once per visit. Only content below the
 * first screen is touched, so the page appears at once, and nothing happens without JavaScript
 * or for visitors who prefer reduced motion. Cards in a `data-stagger` list follow one another.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("revealed");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const fold = window.innerHeight;
    const targets: HTMLElement[] = [];
    // Each block of a section fades on its own; a block holding a card list is split up so
    // its cards can follow one another.
    const add = (el: HTMLElement) => {
      if (el.matches("[data-stagger]")) {
        Array.from(el.children as HTMLCollectionOf<HTMLElement>).forEach((card, i) => {
          card.style.transitionDelay = `${Math.min(i, 5) * 80}ms`;
          targets.push(card);
        });
      } else if (el.querySelector(":scope > [data-stagger]")) {
        Array.from(el.children as HTMLCollectionOf<HTMLElement>).forEach(add);
      } else {
        targets.push(el);
      }
    };
    document
      .querySelectorAll<HTMLElement>("main > section:not(:first-child) > div > *")
      .forEach(add);

    for (const el of targets) {
      if (el.getBoundingClientRect().top < fold) continue; // already on screen: leave it be
      el.classList.add("reveal");
      io.observe(el);
    }
    return () => io.disconnect();
  }, []);

  return null;
}
