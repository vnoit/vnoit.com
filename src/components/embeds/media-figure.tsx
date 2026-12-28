import type { ReactNode } from "react";

/** Shared wrapper for media embeds: consistent spacing plus an optional caption. */
export function MediaFigure({
  caption,
  children,
  className = "",
}: {
  caption?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <figure className={`not-prose my-8 ${className}`}>
      {children}
      {caption ? (
        <figcaption className="mt-3 text-center text-sm leading-relaxed text-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
