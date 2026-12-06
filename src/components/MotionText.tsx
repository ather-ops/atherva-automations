import { useMemo, type ReactNode } from "react";

/**
 * Text that arrives word by word.
 *
 * Each word gets its own inline-block wrapper and a staggered delay, driven
 * by the same `.is-in` toggled by useScrollMotion on the parent. Because the
 * words are plain spans, the text stays selectable, searchable and readable
 * by a screen reader — the animation is decoration, not structure.
 *
 * `italic` marks the run that should keep its serif italic accent, so a line
 * like "A clearer view of every *change*" keeps the exact emphasis the design
 * already had.
 */

type Piece = { text: string; italic: boolean } | { break: true };

/** Walk the children, flattening to words and keeping <em>/<br> intact. */
function tokenize(children: ReactNode): (Piece | { space: true })[] {
  const pieces: (Piece | { space: true })[] = [];

  const walk = (node: ReactNode, italic: boolean) => {
    if (node === null || node === undefined || node === false || node === true) return;

    if (typeof node === "string" || typeof node === "number") {
      const text = String(node);
      // split into words and the whitespace between them
      const tokens = text.split(/(\s+)/);
      for (const token of tokens) {
        if (!token) continue;
        if (/^\s+$/.test(token)) pieces.push({ space: true });
        else pieces.push({ text: token, italic });
      }
      return;
    }

    if (Array.isArray(node)) {
      node.forEach((child) => walk(child, italic));
      return;
    }

    const element = node as { type?: unknown; props?: { children?: ReactNode } };
    if (element?.props) {
      if (element.type === "br") {
        pieces.push({ break: true });
        return;
      }
      const isItalic = element.type === "em" || element.type === "i";
      walk(element.props.children, italic || isItalic);
    }
  };

  walk(children, false);
  return pieces;
}

export default function MotionText({
  children,
  className = "",
  delay = 0,
  step = 42,
  as: Tag = "span",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  step?: number;
  as?: "span" | "h1" | "h2" | "h3" | "p";
}) {
  const pieces = useMemo(() => tokenize(children), [children]);
  let wordIndex = 0;

  return (
    <Tag
      className={`mtext ${className}`}
      data-mtext
      style={{ ["--mstep" as string]: `${step}ms`, ["--mdelay" as string]: `${delay}ms` }}
    >
      {pieces.map((piece, i) => {
        if ("break" in piece) return <br key={`br-${i}`} />;
        if ("space" in piece) {
          // a real space, so the line wraps and reads exactly as written
          return <span key={`sp-${i}`} className="mtext__space">{" "}</span>;
        }
        const index = wordIndex++;
        const innerClass = piece.italic ? "mtext__inner mtext__inner--italic" : "mtext__inner";
        return (
          <span key={`w-${i}`} className="mtext__word" style={{ ["--mi" as string]: index }}>
            {/* keep a real <em> so the serif-italic accent rules still match */}
            {piece.italic ? (
              <em className={innerClass}>{piece.text}</em>
            ) : (
              <span className={innerClass}>{piece.text}</span>
            )}
          </span>
        );
      })}
    </Tag>
  );
}
