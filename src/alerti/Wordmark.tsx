/**
 * The Alerti wordmark.
 *
 * A modular grid face — letters built from square pixels whose corners are
 * softened, the way the reference type specimen sets uppercase. Monocraft
 * provides the grid; an SVG filter rounds the corners at render time, so
 * every convex and concave corner softens together and the mark stays crisp
 * at any size.
 *
 * The filter is defined once per document. Every instance shares it, which is
 * why the id is constant rather than generated.
 */

import type { ReactNode } from "react";

/**
 * A note on the corners.
 *
 * The reference letterforms have softened corners. The obvious way to get
 * them — a dilate/erode morphology filter — was tried and rejected: it bleeds
 * the counters shut at display sizes and turns to mush below about 40px, and
 * the `atop` composite darkens the glyphs. Monocraft already ships clean
 * square pixels, so the mark is set in it plainly.
 *
 * If the real face (CoType's Gridular) is ever licensed, drop its woff2 in
 * at /fonts and point the @font-face at it; nothing else needs to change.
 */

export default function Wordmark({
  children = "alerti",
  as: Tag = "span",
  round: _round = true,
  className = "",
}: {
  children?: ReactNode;
  as?: "span" | "strong" | "div";
  /** kept for call-site compatibility; no effect now the filter is gone */
  round?: boolean;
  className?: string;
}) {
  return (
    <>
      <Tag
        className={`wordmark ${className}`.trim()}
      >
        {children}
      </Tag>
    </>
  );
}
