import Image from "next/image";
import type { ImgHTMLAttributes } from "react";
import { MediaFigure } from "./media-figure";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  src?: string;
  width?: number | string;
  height?: number | string;
  /** Shown under the image. Markdown images use the title: `![alt](/img.png "Caption")`. */
  caption?: string;
  /** Preload the image; rehype-images sets this for the first image in a post. */
  priority?: boolean;
  // Set by rehype-images (src/lib/rehype-images.ts):
  "data-figure"?: string;
  "data-blur"?: string;
  "data-priority"?: string;
};

// The main column is 42rem wide; let the browser pick a suitably sized variant.
const SIZES = "(min-width: 42rem) 42rem, 100vw";

/**
 * Renders Markdown images and `<Image>` in MDX. Local images (resolved to static imports by
 * rehype-images) go through `next/image`: resized, modern formats, blur placeholder, no
 * layout shift. Anything else falls back to a plain `<img>`.
 */
export function MdxImage({
  src = "",
  alt = "",
  title,
  width,
  height,
  caption,
  priority,
  "data-figure": dataFigure,
  "data-blur": blurDataURL,
  "data-priority": dataPriority,
  className = "",
  ...rest
}: Props) {
  const w = Number(width);
  const h = Number(height);
  const isLocal = src.startsWith("/") && !src.startsWith("//");
  const classes = `h-auto w-full rounded-lg ${className}`.trim();
  const asFigure = dataFigure === "true" || caption !== undefined;
  const captionText = caption ?? (asFigure ? title : undefined);

  const image =
    isLocal && w > 0 && h > 0 ? (
      <Image
        src={src}
        alt={alt}
        width={w}
        height={h}
        sizes={SIZES}
        priority={priority ?? dataPriority === "true"}
        placeholder={blurDataURL ? "blur" : "empty"}
        blurDataURL={blurDataURL}
        title={asFigure ? undefined : title}
        className={classes}
      />
    ) : (
      // Remote or unmeasured images can't use next/image without configured dimensions.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        title={asFigure ? undefined : title}
        loading="lazy"
        decoding="async"
        className={classes}
        {...rest}
      />
    );

  return asFigure ? <MediaFigure caption={captionText}>{image}</MediaFigure> : image;
}
