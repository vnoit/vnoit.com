import { MediaFigure } from "./media-figure";
import { XPostWidget } from "./x-post-widget";

interface OEmbed {
  url: string;
  author_name: string;
  author_url: string;
  html: string;
}

export interface XPostData {
  url: string;
  authorName: string;
  handle: string;
  /** Sanitised inner HTML of the post text: text, `<br>` and `<a>` only. */
  textHtml: string;
  date?: string;
}

/** Accepts a numeric status id or an x.com / twitter.com status URL. */
export function parseXPostUrl(input: string): string | null {
  if (/^\d+$/.test(input)) return `https://x.com/i/status/${input}`;
  const match = input.match(/^https?:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/(\w+)\/status\/(\d+)/);
  return match ? `https://x.com/${match[1]}/status/${match[2]}` : null;
}

/**
 * Fetches a post through X's public oEmbed endpoint (no API key, no cookies). This runs at
 * build time inside the cached MDX render, so visitors never talk to X.
 */
async function fetchXPost(url: string): Promise<XPostData | null> {
  const endpoint = new URL("https://publish.x.com/oembed");
  endpoint.searchParams.set("url", url);
  endpoint.searchParams.set("omit_script", "1");
  endpoint.searchParams.set("dnt", "1");

  try {
    const res = await fetch(endpoint, { signal: AbortSignal.timeout(10_000) });
    if (!res.ok) return null;
    const data = (await res.json()) as OEmbed;
    return parseOEmbed(data);
  } catch {
    return null;
  }
}

function parseOEmbed(data: OEmbed): XPostData | null {
  const paragraph = data.html.match(/<p[^>]*>([\s\S]*?)<\/p>/);
  if (!paragraph) return null;

  // Keep only the markup oEmbed emits for post text; strip anything else defensively.
  const textHtml = paragraph[1]
    .replace(/<(?!\/?(?:a|br)\b)[^>]*>/gi, "")
    .replace(/([^\s>])<a /gi, "$1 <a ") // oEmbed glues trailing links to the previous word
    .replace(/<a\s+href="(https?:\/\/[^"]+)"[^>]*>/gi, '<a href="$1" target="_blank" rel="noreferrer noopener">');

  const date = data.html.match(/<a href="[^"]*\/status\/\d+[^"]*">([^<]+)<\/a>\s*<\/blockquote>/)?.[1];

  return {
    url: data.url,
    authorName: data.author_name,
    handle: data.author_url.split("/").filter(Boolean).pop() ?? "",
    textHtml,
    date,
  };
}

function XLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`fill-current ${className}`} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export async function XPost({
  id,
  url,
  caption,
  interactive = false,
}: {
  id?: string;
  url?: string;
  caption?: string;
  /** Use X's official widget (loads X's scripts; needed for images/videos in the post). */
  interactive?: boolean;
}) {
  const postUrl = parseXPostUrl(id ?? url ?? "");
  if (!postUrl) {
    throw new Error(`<XPost> needs a status id or x.com URL, got ${JSON.stringify(id ?? url)}`);
  }

  const post = await fetchXPost(postUrl);

  if (interactive) {
    return (
      <MediaFigure caption={caption} className="flex flex-col items-center">
        <XPostWidget url={post?.url ?? postUrl} post={post} />
      </MediaFigure>
    );
  }

  return (
    <MediaFigure caption={caption}>
      <div className="mx-auto max-w-[550px] rounded-xl border border-border bg-bg p-5 text-[0.95rem] leading-relaxed">
        {post ? (
          <>
            <div className="flex items-start justify-between gap-4">
              <a
                href={`https://x.com/${post.handle}`}
                target="_blank"
                rel="noreferrer noopener"
                className="min-w-0 leading-tight hover:underline"
              >
                <span className="block truncate font-semibold">{post.authorName}</span>
                <span className="block truncate text-sm text-muted">@{post.handle}</span>
              </a>
              <a href={post.url} target="_blank" rel="noreferrer noopener" aria-label="View on X">
                <XLogo className="size-5 text-muted transition-colors hover:text-fg" />
              </a>
            </div>
            <p
              className="mt-3 whitespace-pre-wrap break-words [&_a]:underline [&_a]:decoration-muted/50 [&_a]:underline-offset-4 [&_a:hover]:decoration-fg"
              dangerouslySetInnerHTML={{ __html: post.textHtml }}
            />
            <a
              href={post.url}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-3 block text-sm text-muted hover:underline"
            >
              {post.date ?? "View on X"}
            </a>
          </>
        ) : (
          <a
            href={postUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="flex items-center gap-3 text-sm text-muted hover:text-fg"
          >
            <XLogo className="size-5 shrink-0" />
            <span>
              This post couldn&rsquo;t be loaded. <span className="underline">View it on X →</span>
            </span>
          </a>
        )}
      </div>
    </MediaFigure>
  );
}
