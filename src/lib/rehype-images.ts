import type { Element, Root } from "hast";
import { SKIP, visit } from "unist-util-visit";
import { getLocalImage } from "@/lib/images";

// Shape of `<Image … />` JSX nodes inside the hast tree (from mdast-util-mdx-jsx).
interface MdxJsxAttribute {
  type: "mdxJsxAttribute";
  name: string;
  value?: unknown;
}
interface MdxJsxElement {
  type: "mdxJsxFlowElement" | "mdxJsxTextElement";
  name: string | null;
  attributes: Array<MdxJsxAttribute | { type: "mdxJsxExpressionAttribute" }>;
}

/**
 * Prepares images for `next/image`:
 * - Unwraps `<p><img/></p>` so a lone image can render as a block-level `<figure>`.
 * - Resolves local images (`/images/foo.jpg`) to their static import: hashed URL, pixel
 *   size and blur placeholder. Works for Markdown images and `<Image>` JSX alike.
 * - Marks the first image in the document as high priority (it is usually the LCP element).
 */
export default function rehypeImages() {
  return function transform(tree: Root): void {
    let first = true;
    const resolved = (src: unknown): Record<string, string> | null => {
      if (typeof src !== "string") return null;
      const image = getLocalImage(src);
      if (!image) return null;
      const props: Record<string, string> = {
        src: image.src,
        width: String(image.width),
        height: String(image.height),
      };
      if (image.blurDataURL) props.dataBlur = image.blurDataURL;
      if (first) props.dataPriority = "true";
      first = false;
      return props;
    };

    visit(tree, "element", (node, index, parent) => {
      if (node.tagName === "p" && parent && index !== undefined) {
        const image = soleImageChild(node);
        if (image) {
          image.properties.dataFigure = "true";
          parent.children[index] = image;
          return [SKIP, index]; // visit the same index again, now holding the <img>
        }
      }
      if (node.tagName === "img" && !node.properties.width && !node.properties.height) {
        Object.assign(node.properties, resolved(node.properties.src));
      }
    });

    visit(tree, (node) => {
      const jsx = node as unknown as MdxJsxElement;
      if (jsx.type !== "mdxJsxFlowElement" && jsx.type !== "mdxJsxTextElement") return;
      if (jsx.name !== "Image") return;

      const attrs = jsx.attributes.filter((a): a is MdxJsxAttribute => a.type === "mdxJsxAttribute");
      const get = (name: string) => attrs.find((a) => a.name === name);
      if (get("width") || get("height")) return;

      const props = resolved(get("src")?.value);
      if (!props) return;
      for (const [name, value] of Object.entries(props)) {
        const attrName = name === "dataBlur" ? "data-blur" : name === "dataPriority" ? "data-priority" : name;
        const existing = get(attrName);
        if (existing) existing.value = value;
        else jsx.attributes.push({ type: "mdxJsxAttribute", name: attrName, value });
      }
    });
  };
}

function soleImageChild(paragraph: Element): Element | null {
  const children = paragraph.children.filter(
    (child) => !(child.type === "text" && child.value.trim() === ""),
  );
  const [only] = children;
  return children.length === 1 && only.type === "element" && only.tagName === "img" ? only : null;
}
