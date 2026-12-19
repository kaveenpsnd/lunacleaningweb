import { Fragment, type ReactNode } from "react";

/** Fills `{name}` slots in a translated text with values, which may be elements. */
export function fill(template: string, values: Record<string, ReactNode>): ReactNode {
  const parts = template.split(/\{(\w+)\}/);
  return parts.map((part, index) =>
    index % 2 === 1 ? <Fragment key={index}>{values[part] ?? `{${part}}`}</Fragment> : part,
  );
}
