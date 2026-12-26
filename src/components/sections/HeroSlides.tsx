"use client";

import { useEffect, useState } from "react";
import { heroSlides, tallSrcSet, wideSrcSet, type HeroPhoto } from "@/components/ui/hero-photos";

/** How long each photo stays, and how long the fade to the next one takes. */
const STAY_MS = 6000;

type Labels = { group: string; photo: string; pause: string; play: string };

/**
 * The Home hero's photos, changing every few seconds with a soft fade (Chamika, 2026-12-26).
 * The first photo is in the page HTML and loads at once; the other three are added only after the
 * page has loaded, so they never slow the first view. Phones get the tall crops.
 *
 * The photos don't change for visitors who prefer reduced motion, while the tab is hidden, or
 * once the pause button is pressed (WCAG 2.2.2). Without JavaScript the first photo just stays.
 */
export function HeroSlides({ labels }: { labels: Labels }) {
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setStill(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    const start = () => setReady(true);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      motion.removeEventListener("change", sync);
      window.removeEventListener("load", start);
    };
  }, []);

  useEffect(() => {
    if (!ready || paused || still) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setActive((i) => (i + 1) % heroSlides.length);
    }, STAY_MS);
    return () => window.clearInterval(id);
  }, [ready, paused, still, active]);

  const shown = ready ? heroSlides : heroSlides.slice(0, 1);

  return (
    <>
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        {shown.map((name, i) => (
          <Slide key={name} name={name} first={i === 0} visible={i === active} />
        ))}
      </div>
      {ready && (
        // Bottom left, under the text: the WhatsApp button holds the bottom right corner.
        <div
          role="group"
          aria-label={labels.group}
          className="absolute inset-x-0 bottom-2 mx-auto flex max-w-[1120px] items-center px-2 sm:bottom-3 sm:px-5"
        >
          {heroSlides.map((name, i) => (
            <button
              key={name}
              type="button"
              aria-label={labels.photo
                .replace("{n}", String(i + 1))
                .replace("{total}", String(heroSlides.length))}
              aria-current={i === active ? "true" : undefined}
              onClick={() => setActive(i)}
              className="group grid size-11 place-items-center rounded-full"
            >
              <span
                className={`ease-calm block h-2 rounded-full transition-all duration-300 ${
                  i === active ? "bg-moon w-6" : "w-2 bg-white/70 group-hover:bg-white"
                }`}
              />
            </button>
          ))}
          <button
            type="button"
            aria-label={paused ? labels.play : labels.pause}
            aria-pressed={paused}
            onClick={() => setPaused((p) => !p)}
            className="grid size-11 place-items-center rounded-full text-white/85 hover:text-white"
          >
            {paused ? <PlayIcon /> : <PauseIcon />}
          </button>
        </div>
      )}
    </>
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
        className={`ease-calm absolute inset-0 size-full object-cover object-top transition-opacity duration-[1200ms] md:object-[75%_top] lg:object-[right_top] ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      />
    </picture>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
      <rect x="6" y="5" width="4" height="14" rx="1" />
      <rect x="14" y="5" width="4" height="14" rx="1" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
      <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
    </svg>
  );
}
