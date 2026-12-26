"use client";

import { useEffect, useRef, useState } from "react";
import { heroSlides, tallSrcSet, wideSrcSet, type HeroPhoto } from "@/components/ui/hero-photos";

// Faces lower in the tall crop: on short phones the spare height is cut from the top instead.
const low: readonly HeroPhoto[] = ["hero-kitchen", "hero-relax"];

/** How long each photo stays, and how long the fade to the next one takes. */
const STAY_MS = 6000;

/**
 * The Home hero's photos, changing every few seconds with a soft fade (Chamika, 2026-12-26).
 * The first photo is in the page HTML and loads at once; the other three are added only after the
 * page has loaded, so they never slow the first view. Phones get the tall crops.
 *
 * No dots or pause button (Chamika, 2026-12-26). The photos hold while the pointer is over the
 * hero or focus is inside it, while the tab is hidden, and never change for visitors who prefer
 * reduced motion. Without JavaScript the first photo just stays.
 */
export function HeroSlides() {
  const box = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setStill(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    const hero = box.current?.closest("section");
    const hold = () => setHeld(true);
    const release = (e: Event) => {
      if (e.type === "focusout" && hero?.contains((e as FocusEvent).relatedTarget as Node)) return;
      if (e.type === "focusout" || !hero?.contains(document.activeElement)) setHeld(false);
    };
    hero?.addEventListener("pointerenter", hold);
    hero?.addEventListener("pointerleave", release);
    hero?.addEventListener("focusin", hold);
    hero?.addEventListener("focusout", release);
    const start = () => setReady(true);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      motion.removeEventListener("change", sync);
      window.removeEventListener("load", start);
      hero?.removeEventListener("pointerenter", hold);
      hero?.removeEventListener("pointerleave", release);
      hero?.removeEventListener("focusin", hold);
      hero?.removeEventListener("focusout", release);
    };
  }, []);

  useEffect(() => {
    if (!ready || held || still) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setActive((i) => (i + 1) % heroSlides.length);
    }, STAY_MS);
    return () => window.clearInterval(id);
  }, [ready, held, still]);

  const shown = ready ? heroSlides : heroSlides.slice(0, 1);

  return (
    <div ref={box} aria-hidden="true" className="absolute inset-0 -z-20">
      {shown.map((name, i) => (
        <Slide key={name} name={name} first={i === 0} visible={i === active} />
      ))}
    </div>
  );
}

function Slide({ name, first, visible }: { name: HeroPhoto; first: boolean; visible: boolean }) {
  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={wideSrcSet(name)} sizes="100vw" />
      {/* Static export: next/image would serve the originals unoptimised, so we ship our own sizes. */}
      <img
        src={`/images/${name}-tall-850.webp`}
        srcSet={tallSrcSet(name)}
        sizes="100vw"
        alt=""
        width={9}
        height={16}
        loading={first ? "eager" : "lazy"}
        decoding={first ? "sync" : "async"}
        fetchPriority={first ? "high" : "low"}
        className={`ease-calm absolute inset-0 size-full object-cover transition-opacity duration-[1200ms] md:object-[75%_top] lg:object-[right_top] ${low.includes(name) ? "object-bottom" : "object-top"} ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      />
    </picture>
  );
}
