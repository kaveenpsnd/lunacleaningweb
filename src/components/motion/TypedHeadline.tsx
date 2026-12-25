"use client";

import { useEffect, useRef, useState } from "react";

const HOLD_MS = 4000; // how long each headline stays before the next one
const TYPE_MS = 1500; // time to type one headline
const ERASE_STEP_MS = 22;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * The Home headline: shows the first line, types the others in turn once, and ends on the
 * first again. Screen readers and search engines only ever get the first line as text, and
 * every line is stacked invisibly so the space fits the longest and nothing below moves.
 * It stays still for reduced motion, finishes at once when tapped or scrolled away, and
 * holds while hovered or focused.
 */
export function TypedHeadline({ lines }: { lines: readonly string[] }) {
  const [text, setText] = useState(lines[0]);
  const [typing, setTyping] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stopped = false;
    let held = false;
    const el = ref.current!;
    const finish = () => {
      stopped = true;
      setText(lines[0]);
      setTyping(false);
    };
    const hold = () => (held = true);
    const release = () => (held = false);
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) finish();
    });
    io.observe(el);
    const host = el.closest("section") ?? el;
    host.addEventListener("pointerenter", hold);
    host.addEventListener("pointerleave", release);
    host.addEventListener("focusin", hold);
    host.addEventListener("focusout", release);
    el.addEventListener("click", finish);

    const pause = async () => {
      while (held && !stopped) await wait(150);
    };
    const run = async () => {
      const order = [...lines.slice(1), lines[0]];
      let shown = lines[0];
      for (const next of order) {
        await wait(HOLD_MS);
        await pause();
        if (stopped) return;
        setTyping(true);
        while (shown.length && !stopped) {
          await pause();
          shown = shown.slice(0, -1);
          setText(shown);
          await wait(ERASE_STEP_MS);
        }
        await wait(250);
        for (let i = 1; i <= next.length && !stopped; i++) {
          await pause();
          shown = next.slice(0, i);
          setText(shown);
          await wait(TYPE_MS / next.length);
        }
        if (stopped) return;
      }
      setTyping(false);
    };
    run();

    return () => {
      stopped = true;
      io.disconnect();
      host.removeEventListener("pointerenter", hold);
      host.removeEventListener("pointerleave", release);
      host.removeEventListener("focusin", hold);
      host.removeEventListener("focusout", release);
      el.removeEventListener("click", finish);
    };
  }, [lines]);

  return (
    <span className="relative grid">
      <span className="sr-only">{lines[0]}</span>
      {lines.map((line) => (
        <span key={line} aria-hidden="true" className="invisible [grid-area:1/1]">
          {line}
        </span>
      ))}
      <span ref={ref} aria-hidden="true" data-testid="typed-headline" className="[grid-area:1/1]">
        {text}
        {typing && (
          <span className="bg-trust ml-[0.04em] inline-block h-[0.9em] w-[0.06em] animate-pulse align-[-0.08em]" />
        )}
      </span>
    </span>
  );
}
