import type { ReactNode } from "react";

export function Prose({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`prose max-w-none prose-headings:scroll-mt-24 prose-headings:font-serif prose-headings:font-medium prose-headings:tracking-tight prose-h2:text-[1.625em] prose-h3:text-[1.3em] prose-a:font-normal prose-a:decoration-muted/50 prose-a:underline-offset-4 hover:prose-a:decoration-fg prose-blockquote:font-normal prose-blockquote:not-italic prose-blockquote:text-muted prose-code:rounded prose-code:bg-faint prose-code:px-1.5 prose-code:py-0.5 prose-code:font-normal prose-code:before:content-none prose-code:after:content-none prose-pre:rounded-lg prose-pre:border prose-pre:border-border prose-pre:bg-faint prose-pre:px-0 prose-img:rounded-lg prose-hr:border-border ${className}`}
    >
      {children}
    </div>
  );
}
