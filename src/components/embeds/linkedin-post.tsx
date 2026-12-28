import { MediaFigure } from "./media-figure";

const URN_PATTERN = /urn:li:(share|ugcPost|activity):(\d+)/;

/**
 * Accepts a copied post link (`…/posts/slug-activity-123-abc`), a feed URL containing a
 * `urn:li:…` id, a bare URN, a numeric activity id, or the whole `<iframe>` snippet from
 * LinkedIn's "Embed this post" dialog.
 */
export function parseLinkedInUrn(input: string): string | null {
  const urn = input.match(URN_PATTERN);
  if (urn) return `urn:li:${urn[1]}:${urn[2]}`;
  const activity = input.match(/-activity-(\d+)/)?.[1] ?? (/^\d+$/.test(input) ? input : null);
  return activity ? `urn:li:activity:${activity}` : null;
}

/** The `height="…"` LinkedIn puts in its "Embed this post" snippet, when the input is one. */
export function parseLinkedInEmbedHeight(input: string): number | undefined {
  const height = input.match(/<iframe\b[^>]*\bheight="(\d+)"/i)?.[1];
  return height ? Number(height) : undefined;
}

/**
 * LinkedIn has no public API or oEmbed for posts, so this uses LinkedIn's own embed frame.
 * Only posts whose visibility is "Anyone" can be embedded, and the frame can't learn the
 * post's height (LinkedIn sends no resize messages), so it is fixed: pass `height`, or pass
 * the "Embed this post" snippet as `url` and the height LinkedIn computed is used. Round
 * up when unsure — spare height is just empty space, a short frame gets a scrollbar. The
 * frame loads eagerly on purpose: Next streams the post body and React moves it into
 * place, and a `loading="lazy"` iframe moved while deferred can get stuck and never load.
 */
export function LinkedInPost({
  url,
  height,
  compact = false,
  title = "LinkedIn post",
  caption,
}: {
  /** Post link, URN, activity id, or LinkedIn's embed snippet. */
  url: string;
  /** Frame height in pixels; falls back to the snippet's height, then 560 (LinkedIn's default). */
  height?: number;
  /** LinkedIn's "embed with less text" variant. */
  compact?: boolean;
  title?: string;
  caption?: string;
}) {
  const urn = parseLinkedInUrn(url);
  if (!urn) {
    throw new Error(`<LinkedInPost> needs a LinkedIn post URL or urn:li:… id, got ${JSON.stringify(url)}`);
  }

  const frameHeight = height ?? parseLinkedInEmbedHeight(url) ?? 560;
  const lessText = compact || /[?&]compact=1\b/.test(url);
  const src = `https://www.linkedin.com/embed/feed/update/${urn}${lessText ? "?compact=1" : ""}`;
  const permalink =
    /^https?:\/\//.test(url) && !url.includes("/embed/")
      ? url
      : `https://www.linkedin.com/feed/update/${urn}/`;

  return (
    <MediaFigure caption={caption} className="flex flex-col items-center">
      {/* No border or background of our own: LinkedIn's card draws its own, and anything we
          paint would outline the spare height below it. `scheme-light` matches LinkedIn's
          light document — browsers fill a cross-origin frame with an opaque canvas when its
          color scheme differs from the embedder's, which turned that spare height into a
          solid white block in dark mode. With matching schemes the canvas stays transparent. */}
      <iframe
        src={src}
        title={title}
        height={frameHeight}
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        className="w-full max-w-[504px] scheme-light"
      />
      <a
        href={permalink}
        target="_blank"
        rel="noreferrer noopener"
        className="mt-2 text-xs text-muted transition-colors hover:text-fg"
      >
        View on LinkedIn →
      </a>
    </MediaFigure>
  );
}
