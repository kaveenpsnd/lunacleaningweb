"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Eases a number from its last value to a new one in about a third of a second, so a changed
 * price is noticed. Jumps straight there for reduced motion and on first render.
 */
export function useCountUp(target: number, durationMs = 320): number {
  const [shown, setShown] = useState(target);
  const from = useRef(target);

  useEffect(() => {
    const start = from.current;
    if (start === target) return;
    let frame = 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      frame = requestAnimationFrame(() => {
        from.current = target;
        setShown(target);
      });
      return () => cancelAnimationFrame(frame);
    }
    const t0 = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / durationMs);
      const eased = 1 - (1 - p) ** 3;
      const value = Math.round(start + (target - start) * eased);
      from.current = value;
      setShown(value);
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, durationMs]);

  return shown;
}
