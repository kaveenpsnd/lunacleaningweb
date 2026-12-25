import type { Dictionary } from "@/i18n/get-dictionary";

type Props = {
  /** What the photo should show, e.g. "Siisti olohuone, puulattia". */
  description: string;
  t: Dictionary;
  /** CSS aspect ratio, fixed so the layout never jumps when the real photo arrives. */
  ratio?: string;
  className?: string;
};

/**
 * Placeholder for a photo the client will supply: a striped box with a lilac label that
 * names the photo needed. Swap for an <img> with the same ratio once the photo exists.
 */
export function ImageSlot({ description, t, ratio = "4 / 3", className = "" }: Props) {
  return (
    <div
      role="img"
      aria-label={`${t.image.alt}: ${description}`}
      style={{ aspectRatio: ratio }}
      className={`rounded-card grid place-items-center overflow-hidden bg-[repeating-linear-gradient(135deg,var(--color-mist)_0_14px,var(--color-sage)_14px_28px)] p-4 text-center ${className}`}
    >
      <span className="bg-placeholder text-ink outline-placeholder-edge rounded-[3px] px-2 py-1 text-sm leading-snug font-semibold outline-1 outline-dashed">
        [{t.image.label}: {description}]
      </span>
    </div>
  );
}
