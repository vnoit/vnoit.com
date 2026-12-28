import { MediaFigure } from "./media-figure";
import { YouTubeFacade } from "./youtube-facade";

const ID_PATTERN = /^[\w-]{11}$/;

/** Accepts a bare video id or any youtube.com / youtu.be URL (watch, shorts, embed, live). */
export function parseYouTubeId(input: string): string | null {
  if (ID_PATTERN.test(input)) return input;
  try {
    const url = new URL(input);
    const host = url.hostname.replace(/^www\.|^m\./, "");
    if (host === "youtu.be") {
      const id = url.pathname.slice(1, 12);
      return ID_PATTERN.test(id) ? id : null;
    }
    if (host === "youtube.com" || host === "youtube-nocookie.com") {
      const v = url.searchParams.get("v");
      if (v && ID_PATTERN.test(v)) return v;
      const match = url.pathname.match(/^\/(?:embed|shorts|live|v)\/([\w-]{11})/);
      return match ? match[1] : null;
    }
  } catch {
    // not a URL
  }
  return null;
}

export function YouTube({
  id,
  url,
  title = "YouTube video",
  start,
  caption,
}: {
  id?: string;
  url?: string;
  /** Accessible name for the player; ideally the video's title. */
  title?: string;
  /** Start offset in seconds. */
  start?: number;
  caption?: string;
}) {
  const videoId = parseYouTubeId(id ?? url ?? "");
  if (!videoId) {
    throw new Error(`<YouTube> needs a valid id or url, got ${JSON.stringify(id ?? url)}`);
  }

  return (
    <MediaFigure caption={caption}>
      <YouTubeFacade id={videoId} title={title} start={start} />
    </MediaFigure>
  );
}
