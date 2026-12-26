type Props = {
  /** Base name in /public/images, without the width and extension, e.g. "service-regular". */
  name: string;
  /** The widths that exist as `<name>-<width>.webp`, smallest first. */
  widths: readonly number[];
  /** Intrinsic ratio as [width, height], so the layout never jumps while the photo loads. */
  ratio: readonly [number, number];
  alt: string;
  /** The `sizes` attribute: how wide the photo shows at each breakpoint. */
  sizes: string;
  /** Above the fold: load at once with high priority. Otherwise lazy. */
  priority?: boolean;
  /**
   * Only load and show from this media query up (e.g. the hero photo is desktop-only), so
   * phones never download it.
   */
  media?: string;
  /** Cover the nearest positioned parent instead of keeping its own ratio (photo backgrounds). */
  cover?: boolean;
  className?: string;
};

// A 1 × 1 transparent GIF: what a `media`-limited photo shows (and downloads) below its breakpoint.
const BLANK = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";

/** A responsive WebP photo from /public/images. Static export, so no Next image optimiser. */
export function Photo({
  name,
  widths,
  ratio,
  alt,
  sizes,
  priority,
  media,
  cover,
  className = "",
}: Props) {
  const srcSet = widths.map((w) => `/images/${name}-${w}.webp ${w}w`).join(", ");
  const fallback = `/images/${name}-${widths[widths.length - 1]}.webp`;
  const [w, h] = ratio;
  const img = (
    // Static export: next/image would serve the originals unoptimised, so we ship our own sizes.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={media ? BLANK : fallback}
      srcSet={media ? undefined : srcSet}
      sizes={media ? undefined : sizes}
      alt={alt}
      width={w}
      height={h}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : "auto"}
      style={cover ? undefined : { aspectRatio: `${w} / ${h}` }}
      className={`${cover ? "absolute inset-0 size-full" : "h-auto w-full"} object-cover ${className}`}
    />
  );
  if (!media) return img;
  return (
    <picture className="contents">
      <source media={media} srcSet={srcSet} sizes={sizes} />
      {img}
    </picture>
  );
}
