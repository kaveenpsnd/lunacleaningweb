import type { CSSProperties, ReactNode } from "react";
import { pagePhotos, pagePhotoWidths, type PagePhoto } from "./page-photos";
import { Photo } from "./Photo";

/**
 * The photo band at the top of every page but Home, holding the page's only h1. The photo runs
 * to the top of the page behind the floating menu bar; each photo has plain wall above its
 * subject, so the bar never covers a face. On wide screens the band grows with the window.
 */
export function PageHeader({
  title,
  lead,
  photo = "page-services",
}: {
  title: string;
  lead?: ReactNode;
  photo?: PagePhoto;
}) {
  const { ratio, focus, panX, panTo } = pagePhotos[photo];
  return (
    <div className="on-dark bg-night text-on-dark relative isolate flex flex-col justify-center overflow-hidden md:min-h-[22rem] lg:min-h-[clamp(24rem,calc(100vw/3.6+3rem),32rem)]">
      <div
        className="absolute inset-0 -z-20"
        style={{ "--pan-x": panX, "--pan-to": panTo } as CSSProperties}
      >
        <Photo
          name={photo}
          widths={pagePhotoWidths}
          ratio={ratio}
          alt=""
          sizes="(min-width: 640px) 100vw, 50vw"
          priority
          cover
          className={`header-pan ${focus}`}
        />
      </div>
      {/* Darkens the photo so the white text keeps its contrast, most on the text side. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[rgb(12_18_14/0.7)] md:bg-transparent md:bg-[linear-gradient(90deg,rgb(12_18_14/0.86)_0%,rgb(12_18_14/0.72)_45%,rgb(12_18_14/0.3)_100%)]"
      />
      <div className="mx-auto w-full max-w-[1120px] px-5 pt-28 pb-10 max-md:text-center sm:px-8 md:pt-32 md:pb-14">
        {/* Long titles wrap before they reach the person on the right side of the photo. */}
        <h1 className="font-display text-[2.25rem] leading-[1.1] font-semibold md:max-w-[15ch] md:text-[3.5rem]">
          {title}
        </h1>
        {lead && (
          <p className="text-on-dark-muted mt-3 max-w-[56ch] text-lg max-md:mx-auto max-md:text-base md:mt-4 md:max-w-[44ch]">
            {lead}
          </p>
        )}
      </div>
    </div>
  );
}
