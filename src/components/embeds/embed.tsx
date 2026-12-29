import { MediaFigure } from "./media-figure";

/**
 * Generic iframe for anything with an embed URL: Vimeo, CodePen, CodeSandbox,
 * Google Maps, Spotify, etc. Give it an `aspect` ratio or a fixed `height`. The
 * frame loads eagerly on purpose: Next streams the post body and React moves it into
 * place, and a `loading="lazy"` iframe moved while deferred can get stuck and never load.
 */
export function Embed({
  src,
  title,
  aspect = "16 / 9",
  height,
  allow,
  caption,
}: {
  src: string;
  /** Accessible name for the frame, e.g. "CodePen: CSS grid demo". */
  title: string;
  /** CSS aspect-ratio, used when `height` is not given. */
  aspect?: string | number;
  /** Fixed height in pixels, for embeds that aren't ratio-based. */
  height?: number;
  /** Permissions policy, e.g. "autoplay; fullscreen". */
  allow?: string;
  caption?: string;
}) {
  return (
    <MediaFigure caption={caption}>
      <iframe
        src={src}
        title={title}
        allow={allow}
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        style={height ? { height } : { aspectRatio: aspect }}
        className="w-full rounded-lg border border-border bg-faint"
      />
    </MediaFigure>
  );
}
