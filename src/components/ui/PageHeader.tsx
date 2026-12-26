import type { ReactNode } from "react";
import { heroPhotos, wideWidths, type HeroPhoto } from "./hero-photos";
import { Photo } from "./Photo";

/**
 * The photo band at the top of every page but Home, holding the page's only h1. The floating
 * menu bar sits over its top edge.
 */
export function PageHeader({
  title,
  lead,
  photo = "hero-windows",
}: {
  title: string;
  lead?: ReactNode;
  /** One of the wide hero photos; the band is cropped round the person in it. */
  photo?: HeroPhoto;
}) {
  return (
    <div className="on-dark bg-night text-on-dark relative isolate overflow-hidden">
      {/* On phones the photo starts below the menu bar, so the bar never covers a face. */}
      <Photo
        name={photo}
        widths={wideWidths}
        ratio={[16, 9]}
        alt=""
        sizes="(min-width: 640px) 100vw, 50vw"
        priority
        cover
        className={`-z-20 max-md:top-20 ${heroPhotos[photo].focus}`}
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
