import { Fragment } from "react";

/** Renders text so hyphenated words ("move-out") never break at their hyphen. */
export function KeepHyphens({ text }: { text: string }) {
  return text.split(" ").map((word, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      {word.includes("-") ? <span className="whitespace-nowrap">{word}</span> : word}
    </Fragment>
  ));
}
