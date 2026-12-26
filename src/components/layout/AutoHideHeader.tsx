"use client";

import { useEffect, useRef, type ReactNode } from "react";

const SHOW_AFTER = 80; // px from the top where the bar always shows
const MIN_MOVE = 6; // px of scrolling before the bar reacts, so small jitters don't flicker it

/**
 * The site header, fixed to the top of the window. It slides away while the visitor scrolls
 * down and comes back as soon as they scroll up. It stays put while its menu is open or
 * something in it has keyboard focus. Without JavaScript it simply stays in place.
 */
export function AutoHideHeader({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current!;
    let last = window.scrollY;
    let frame = 0;
    const set = (hidden: boolean) => {
      el.dataset.hidden = String(hidden);
    };
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      if (Math.abs(y - last) < MIN_MOVE) return;
      const busy = el.querySelector("details[open]") || el.contains(document.activeElement);
      set(y > last && y > SHOW_AFTER && !busy);
      last = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onFocus = () => set(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("focusin", onFocus);
    return () => {
      window.removeEventListener("scroll", onScroll);
      el.removeEventListener("focusin", onFocus);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header ref={ref} data-hidden="false" className={className}>
      {children}
    </header>
  );
}
