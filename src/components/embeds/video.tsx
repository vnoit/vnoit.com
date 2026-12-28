import type { VideoHTMLAttributes } from "react";
import { MediaFigure } from "./media-figure";

type Props = VideoHTMLAttributes<HTMLVideoElement> & {
  src: string;
  caption?: string;
};

/**
 * Self-hosted video (put files in `public/videos/`). With `autoPlay` it behaves like a
 * GIF: muted, looping, no controls.
 */
export function Video({ src, poster, caption, autoPlay = false, className = "", ...rest }: Props) {
  return (
    <MediaFigure caption={caption}>
      <video
        src={src}
        poster={poster}
        controls={!autoPlay}
        autoPlay={autoPlay}
        muted={autoPlay}
        loop={autoPlay}
        playsInline
        preload="metadata"
        className={`w-full rounded-lg bg-black ${className}`.trim()}
        {...rest}
      />
    </MediaFigure>
  );
}
