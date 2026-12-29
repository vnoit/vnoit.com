import Link from "next/link";
import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { CodeFigure } from "@/components/code-figure";
import { ArrayTypesDiagram } from "@/components/diagrams/array-types-diagram";
import { DedupeDiagram } from "@/components/diagrams/dedupe-diagram";
import { DeleteDiagram, IdempotentDiagram } from "@/components/diagrams/idempotent-diagram";
import { SmokeAlarmDiagram } from "@/components/diagrams/smoke-alarm-diagram";
import { Embed } from "@/components/embeds/embed";
import { MdxImage } from "@/components/embeds/mdx-image";
import { Video } from "@/components/embeds/video";
import { XPost } from "@/components/embeds/x-post";
import { YouTube } from "@/components/embeds/youtube";
import { Term } from "@/components/term";

type CalloutType = "note" | "tip" | "warning";

const calloutStyles: Record<CalloutType, string> = {
  note: "border-fg/25 bg-faint",
  tip: "border-emerald-500/40 bg-emerald-500/5",
  warning: "border-amber-500/50 bg-amber-500/10",
};

const calloutLabels: Record<CalloutType, string> = {
  note: "Note",
  tip: "Tip",
  warning: "Warning",
};

const calloutIconColors: Record<CalloutType, string> = {
  note: "text-muted",
  tip: "text-emerald-600 dark:text-emerald-400",
  warning: "text-amber-600 dark:text-amber-400",
};

const calloutIcons: Record<CalloutType, ReactNode> = {
  note: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4M12 8h.01" />
    </>
  ),
  tip: (
    <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5M9 18h6M10 22h4" />
  ),
  warning: (
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3M12 9v4M12 17h.01" />
  ),
};

export function Callout({
  type = "note",
  title,
  children,
}: {
  type?: CalloutType;
  title?: string;
  children: ReactNode;
}) {
  return (
    <aside
      className={`not-prose my-6 rounded-md border-l-4 px-4 py-3 text-[0.95em] leading-relaxed ${calloutStyles[type]}`}
    >
      <p className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted">
        <svg
          className={`size-4 shrink-0 ${calloutIconColors[type]}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {calloutIcons[type]}
        </svg>
        {title ?? calloutLabels[type]}
      </p>
      <div className="[&>p]:my-1 [&>p:first-child]:mt-0 [&>p:last-child]:mb-0">{children}</div>
    </aside>
  );
}

function Anchor({ href = "", children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  // Site pages use <Link>; files like /feed.xml or /cv.pdf must be plain anchors.
  const isPage = href.startsWith("/") && !/\.[a-z0-9]+$/i.test(href);
  const isHash = href.startsWith("#");

  if (isPage) {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }
  if (isHash || href.startsWith("/")) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <a href={href} target="_blank" rel="noreferrer noopener" {...rest}>
      {children}
    </a>
  );
}

function Table(props: HTMLAttributes<HTMLTableElement>) {
  return (
    <div className="overflow-x-auto">
      <table {...props} />
    </div>
  );
}

export const mdxComponents = {
  // Markdown element overrides
  a: Anchor,
  figure: CodeFigure,
  img: MdxImage,
  table: Table,
  // Components available in MDX by name
  ArrayTypesDiagram,
  Callout,
  DedupeDiagram,
  DeleteDiagram,
  Embed,
  IdempotentDiagram,
  Image: MdxImage,
  SmokeAlarmDiagram,
  Term,
  Tweet: XPost,
  Video,
  XPost,
  YouTube,
};
