import type { ReactNode } from "react";
import { pagePhotos, pagePhotoWidths, type PagePhoto } from "./page-photos";
import { Photo } from "./Photo";

/**
 * The photo band at the top of every page but Home, holding the page's only h1. The floating
 * menu bar sits over its top edge, so the photo starts below the bar and fades into the dark band
 * behind it: the bar never covers a face. On wide screens the band grows with the window so the
 * photo shows nearly whole.
 */
export function PageHeader({
  title,
  lead,
  photo = "hero-vacuum",
}: {
  title: string;
  lead?: ReactNode;
  photo?: PagePhoto;
}) {
  const { ratio, focus } = pagePhotos[photo];
  return (
    <div className="on-dark bg-night text-on-dark relative isolate flex flex-col justify-center overflow-hidden pt-20 md:min-h-[clamp(26rem,calc(100vw/2.8+6rem),42rem)] md:pt-24">
      <div className="absolute inset-x-0 top-20 bottom-0 -z-20 md:top-24">
        <Photo
          name={photo}
          widths={pagePhotoWidths}
          ratio={ratio}
          alt=""
          sizes="(min-width: 640px) 100vw, 50vw"
          priority
          cover
          className={focus}
        />
      </div>
      {/* Darkens the photo so the white text keeps its contrast, most on the text side. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[rgb(12_18_14/0.7)] md:bg-transparent md:bg-[linear-gradient(90deg,rgb(12_18_14/0.86)_0%,rgb(12_18_14/0.72)_45%,rgb(12_18_14/0.3)_100%)]"
      />
      {/* Softens the photo's top edge into the dark band behind the menu bar. */}
      <div
        aria-hidden="true"
        className="from-night absolute inset-x-0 top-20 -z-10 h-20 bg-linear-to-b to-transparent md:top-24 md:h-28"
      />
      <div className="mx-auto w-full max-w-[1120px] px-5 pt-12 pb-14 sm:px-8 md:py-16">
        <h1 className="font-display text-[2.5rem] leading-[1.1] font-semibold md:text-[3.5rem]">
          {title}
        </h1>
        {lead && <p className="text-on-dark-muted mt-4 max-w-[56ch] text-lg">{lead}</p>}
      </div>
    </div>
  );
}
