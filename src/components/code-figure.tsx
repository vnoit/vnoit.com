import { Children, isValidElement, type HTMLAttributes, type ReactElement, type ReactNode } from "react";
import { CopyButton } from "@/components/copy-button";
import { LanguageIcon } from "@/components/language-icon";

type Props = HTMLAttributes<HTMLElement> & { "data-rehype-pretty-code-figure"?: string };

function hasAttr(child: ReactNode, attr: string): child is ReactElement<Record<string, unknown>> {
  return isValidElement(child) && (child.props as Record<string, unknown>)[attr] !== undefined;
}

/**
 * Lays out the `<figure>` that rehype-pretty-code emits for a code block:
 * title bar (with the copy button) → code (with an overlay copy button when there is no
 * title) → caption. Other figures pass through untouched.
 */
export function CodeFigure({ children, ...props }: Props) {
  if (props["data-rehype-pretty-code-figure"] === undefined) {
    return <figure {...props}>{children}</figure>;
  }

  const kids = Children.toArray(children);
  const title = kids.find((kid) => hasAttr(kid, "data-rehype-pretty-code-title"));
  const caption = kids.find((kid) => hasAttr(kid, "data-rehype-pretty-code-caption"));
  const code = kids.filter((kid) => kid !== title && kid !== caption);

  return (
    <figure {...props}>
      {title ? (
        <div className="code-title">
          <LanguageIcon
            language={String(title.props["data-language"] ?? "")}
            filename={typeof title.props.children === "string" ? title.props.children : ""}
          />
          {title}
          <CopyButton placement="bar" />
        </div>
      ) : null}
      <div className="code-block relative">
        {code}
        {title ? null : <CopyButton placement="overlay" />}
      </div>
      {caption}
    </figure>
  );
}
