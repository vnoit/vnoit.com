"use client";

import { useEffect, useRef, useState } from "react";

const PLACEMENT = {
  /** Floating over the code, revealed on hover (see .code-block .code-copy in globals.css). */
  overlay: "absolute right-2 top-2 bg-bg/80 shadow-sm backdrop-blur",
  /** Inside the title bar, always visible. */
  bar: "shrink-0 border-transparent hover:border-border hover:bg-bg/60",
};

/**
 * Copies the code of the enclosing figure (or sibling `<pre>`) to the clipboard. Reads
 * from the DOM at click time so that CSS-generated line numbers are never included.
 */
export function CopyButton({ placement }: { placement: keyof typeof PLACEMENT }) {
  const [copied, setCopied] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timeout.current), []);

  const copy = async (event: React.MouseEvent<HTMLButtonElement>) => {
    const root = event.currentTarget.closest("figure") ?? event.currentTarget.parentElement;
    const pre = root?.querySelector("pre");
    const text = pre?.innerText ?? pre?.textContent ?? "";
    try {
      await navigator.clipboard.writeText(text.replace(/\n$/, ""));
    } catch {
      return;
    }
    setCopied(true);
    clearTimeout(timeout.current);
    timeout.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Copied" : "Copy code"}
      data-copied={copied || undefined}
      className={`code-copy inline-flex size-7 items-center justify-center rounded-md border border-border text-muted transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg data-copied:border-emerald-500/50 data-copied:text-emerald-600 dark:data-copied:text-emerald-400 ${PLACEMENT[placement]}`}
    >
      {copied ? (
        <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="9" y="9" width="13" height="13" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
      )}
      <span className="sr-only" aria-live="polite">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </button>
  );
}
