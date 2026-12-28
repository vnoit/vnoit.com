import Link from "next/link";
import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { CodeFigure } from "@/components/code-figure";
import { Embed } from "@/components/embeds/embed";
import { LinkedInPost } from "@/components/embeds/linkedin-post";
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
      <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted">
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
  Callout,
  Embed,
  Image: MdxImage,
  LinkedInPost,
  Term,
  Tweet: XPost,
  Video,
  XPost,
  YouTube,
};
