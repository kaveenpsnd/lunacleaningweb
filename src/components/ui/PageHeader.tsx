import type { ReactNode } from "react";

/** The dark band at the top of every page but Home: the page's only h1. */
export function PageHeader({ title, lead }: { title: string; lead?: ReactNode }) {
  return (
    <div className="on-dark bg-deep text-on-dark">
      <div className="mx-auto max-w-[1120px] px-5 pt-10 pb-12 sm:px-8 md:pt-14 md:pb-16">
        <h1 className="font-display text-[2.25rem] leading-[1.1] font-semibold md:text-[3rem]">
          {title}
        </h1>
        {lead && <p className="text-on-dark-muted mt-4 max-w-[60ch] text-lg">{lead}</p>}
      </div>
    </div>
  );
}
