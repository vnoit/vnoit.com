import { cacheLife } from "next/cache";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode, { type Options as PrettyCodeOptions } from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import type { ReactElement } from "react";
import { mdxComponents } from "@/components/mdx-components";
import rehypeImages from "@/lib/rehype-images";

const prettyCode: PrettyCodeOptions = {
  // Both themes are emitted as CSS variables; globals.css picks one per color scheme.
  theme: { light: "github-light", dark: "github-dark" },
  keepBackground: false,
  // Only fenced blocks get a default language; inline code stays plain unless it uses `{:lang}`.
  defaultLang: { block: "plaintext" },
};

/**
 * Compiles an MDX body into React elements. Cached because compilation (and
 * shiki's grammar loading) is async work that would otherwise block prerendering.
 */
export async function renderMDX(source: string): Promise<ReactElement> {
  "use cache";
  cacheLife("max");

  const { content } = await compileMDX({
    source,
    components: mdxComponents,
    options: {
      // Content is authored locally, so JS expressions like {1 + 1} are allowed.
      blockJS: false,
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        remarkRehypeOptions: {
          // Footnotes: plain `#fn-1` ids instead of `#user-content-fn-1`.
          clobberPrefix: "",
        },
        rehypePlugins: [
          rehypeSlug,
          rehypeImages,
          [
            rehypeAutolinkHeadings,
            {
              behavior: "append",
              properties: { className: ["anchor"], ariaHidden: true, tabIndex: -1 },
              content: { type: "text", value: "#" },
            },
          ],
          [rehypePrettyCode, prettyCode],
        ],
      },
    },
  });

  return content;
}
