"use client";

import Script from "next/script";
import { useTheme } from "next-themes";
import { useEffect, useRef } from "react";
import type { XPostData } from "./x-post";

declare global {
  interface Window {
    twttr?: { widgets?: { load: (element?: HTMLElement | null) => void } };
  }
}

/**
 * X's official embed: a `twitter-tweet` blockquote that widgets.js upgrades to an iframe.
 * The blockquote doubles as the no-JS fallback.
 */
export function XPostWidget({ url, post }: { url: string; post: XPostData | null }) {
  const ref = useRef<HTMLQuoteElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    // widgets.js reads data-theme once, when it renders; set it before the script runs.
    ref.current?.setAttribute("data-theme", resolvedTheme === "dark" ? "dark" : "light");
  }, [resolvedTheme]);

  return (
    <>
      <blockquote
        ref={ref}
        className="twitter-tweet w-full max-w-[550px] border-l-2 border-border pl-4 text-sm text-muted"
        data-dnt="true"
      >
        {post ? (
          <>
            <p dangerouslySetInnerHTML={{ __html: post.textHtml }} />
            &mdash; {post.authorName} (@{post.handle}){" "}
          </>
        ) : null}
        <a href={url}>{post?.date ?? url}</a>
      </blockquote>
      <Script
        src="https://platform.twitter.com/widgets.js"
        strategy="lazyOnload"
        onReady={() => window.twttr?.widgets?.load(ref.current?.parentElement)}
      />
    </>
  );
}
