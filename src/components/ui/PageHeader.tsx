import type { ReactNode } from "react";
import { Photo } from "./Photo";

/**
 * The photo band at the top of every page but Home, holding the page's only h1. The floating
 * menu bar sits over its top edge.
 */
export function PageHeader({
  title,
  lead,
  photo = "service-windows",
}: {
  title: string;
  lead?: ReactNode;
  /** A 16:10 photo in /public/images with 640 and 1280 widths. */
  photo?: string;
}) {
  return (
    <div className="on-dark bg-night text-on-dark relative isolate overflow-hidden">
      <Photo
        name={photo}
        widths={[640, 1280]}
        ratio={[16, 10]}
        alt=""
        sizes="(min-width: 640px) 100vw, 50vw"
        priority
        cover
        className="-z-20 object-center"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[rgb(12_18_14/0.7)]" />
      <div className="mx-auto max-w-[1120px] px-5 pt-32 pb-14 sm:px-8 md:pt-40 md:pb-20">
        <h1 className="font-display text-[2.5rem] leading-[1.1] font-semibold md:text-[3.5rem]">
          {title}
        </h1>
        {lead && <p className="text-on-dark-muted mt-4 max-w-[56ch] text-lg">{lead}</p>}
      </div>
    </div>
  );
}
