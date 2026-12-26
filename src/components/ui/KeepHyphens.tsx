import { Fragment } from "react";

/**
 * Renders text so hyphenated words ("move-out") never break at their hyphen. One wrapper
 * span keeps the spaces when the parent is a flex box.
 */
export function KeepHyphens({ text }: { text: string }) {
  return (
    <span>
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          {word.includes("-") ? <span className="whitespace-nowrap">{word}</span> : word}
        </Fragment>
      ))}
    </span>
  );
}
