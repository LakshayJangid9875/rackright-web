import { Fragment, type ReactNode } from "react";
import { SmartLink } from "./SmartLink";

interface RichTextProps {
  text: string;
  /** Classes for line breaks, e.g. "max-md:hidden" to break only on larger screens. */
  breakClassName?: string;
  emphasisClassName?: string;
  linkClassName?: string;
}

const TOKEN = /(\n|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/;

/**
 * Renders content strings: "\n" line breaks, "*text*" emphasis and "[label](href)" links.
 * Everything else is plain text, so content can never inject markup.
 */
export function RichText({
  text,
  breakClassName,
  emphasisClassName,
  linkClassName,
}: RichTextProps) {
  const nodes: ReactNode[] = text.split(TOKEN).map((part, index) => {
    // The space keeps words apart when the break is hidden; it collapses at a line end.
    if (part === "\n")
      return (
        <Fragment key={index}>
          {" "}
          <br className={breakClassName} />
        </Fragment>
      );
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={index} className={emphasisClassName ?? "text-plum not-italic"}>
          {part.slice(1, -1)}
        </em>
      );
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link?.[1] && link[2]) {
      return (
        <SmartLink
          key={index}
          href={link[2]}
          className={linkClassName ?? "font-semibold text-plum hover:underline"}
        >
          {link[1]}
        </SmartLink>
      );
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
  return <>{nodes}</>;
}
