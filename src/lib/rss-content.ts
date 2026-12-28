import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkMdx from "remark-mdx";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { SKIP, visit } from "unist-util-visit";
import { unified, type Plugin } from "unified";
import type { Content, Image, Link, Paragraph, Root, Text } from "mdast";
import type { Node, Parent } from "unist";

interface MdxAttribute {
  type: string;
  name?: string;
  value?: unknown;
}

interface MdxJsxNode extends Node {
  type: "mdxJsxFlowElement" | "mdxJsxTextElement";
  name: string | null;
  attributes: MdxAttribute[];
  children: Content[];
}

const removeUnsupportedMdx: Plugin<[], Root> = () => (tree) => {
  visit(tree, (node, index, parent) => {
    if (!parent || index === undefined) return;
    const container = parent as Parent;

    if (node.type === "mdxjsEsm" || node.type === "mdxFlowExpression") {
      container.children.splice(index, 1);
      return [SKIP, index];
    }

    if (node.type === "mdxTextExpression") {
      const expression = (node as Node & { value?: unknown }).value;
      const match = typeof expression === "string" ? expression.match(/^(['"])([\s\S]*)\1$/) : null;
      const text: Text | undefined = match ? { type: "text", value: match[2] } : undefined;
      container.children.splice(index, 1, ...(text ? [text] : []));
      return [SKIP, index];
    }

    if (node.type !== "mdxJsxFlowElement" && node.type !== "mdxJsxTextElement") return;

    const jsx = node as MdxJsxNode;
    const replacements = jsx.children.length > 0 ? jsx.children : fallbackNodes(jsx);
    container.children.splice(index, 1, ...replacements);
    return [SKIP, index];
  });
};

function fallbackNodes(node: MdxJsxNode): Content[] {
  const attr = (name: string) =>
    node.attributes.find((item) => item.type === "mdxJsxAttribute" && item.name === name)?.value;
  const stringAttr = (name: string) => {
    const value = attr(name);
    return typeof value === "string" ? value : undefined;
  };
  const component = node.name ?? "";

  if (component === "Image" || component === "img") {
    const src = stringAttr("src");
    if (!src) return [];
    const image: Image = {
      type: "image",
      url: src,
      alt: stringAttr("alt") ?? "",
      title: stringAttr("caption"),
    };
    return [image];
  }

  let url = stringAttr("url") ?? stringAttr("src") ?? stringAttr("href");
  if (!url && component === "YouTube") {
    const id = stringAttr("id");
    if (id) url = `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`;
  }
  if (url?.startsWith("<iframe")) {
    url = url.match(/\bsrc=["']([^"']+)["']/i)?.[1];
  }
  if (!url) {
    const label = stringAttr("caption") ?? stringAttr("title") ?? stringAttr("id");
    return label ? [{ type: "text", value: label }] : [];
  }

  const label = stringAttr("title") ?? stringAttr("caption") ?? (component || "Open embed");
  const link: Link = { type: "link", url, children: [{ type: "text", value: label }] };
  const paragraph: Paragraph = { type: "paragraph", children: [link] };
  return [paragraph];
}

export async function renderRssContent(source: string): Promise<string> {
  const result = await unified()
    .use(remarkParse)
    .use(remarkMdx)
    .use(remarkGfm)
    .use(removeUnsupportedMdx)
    .use(remarkRehype)
    .use(rehypeStringify)
    .process(source);

  return String(result);
}
