import type { CSSProperties } from "react";

/*
 * The Lipsum sound wave. Geometry is the brand SVG, unchanged and in its
 * original order; each shape only gains a class and two motion variables:
 *   --i  ring from the centre (0 centre, 1 inner, 2 outer), for stagger
 *   --s  how tall the bar becomes while the mark is hovered
 */
type Bar = { x: number; y: number; h: number; i: number; s: number };

const BARS: Bar[] = [
  { x: -37, y: -25, h: 22, i: 2, s: 0.7 },
  { x: 27, y: -25, h: 22, i: 2, s: 0.7 },
  { x: -21, y: -16, h: 13, i: 1, s: 1.4 },
  { x: 11, y: -16, h: 13, i: 1, s: 1.4 },
  { x: -5, y: -31, h: 28, i: 0, s: 0.82 },
  { x: -37, y: 3, h: 22, i: 2, s: 0.7 },
  { x: 27, y: 3, h: 22, i: 2, s: 0.7 },
  { x: -21, y: 3, h: 13, i: 1, s: 1.4 },
  { x: 11, y: 3, h: 13, i: 1, s: 1.4 },
  { x: -5, y: 3, h: 28, i: 0, s: 0.82 },
];

export function LogoMark({
  className,
  title,
}: {
  className?: string;
  /** Give a title only where the mark stands alone with no visible name. */
  title?: string;
}) {
  return (
    <svg
      viewBox="-56 -34 112 68"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={["lm", className].filter(Boolean).join(" ")}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <circle className="dot" cx="-48" cy="0" r="5" />
      <circle className="dot" cx="48" cy="0" r="5" />
      {BARS.map((b) => (
        <rect
          key={`${b.x},${b.y}`}
          className={`bar ${b.y < 0 ? "bar-t" : "bar-b"}`}
          style={{ "--i": b.i, "--s": b.s } as CSSProperties}
          x={b.x}
          y={b.y}
          width="10"
          height={b.h}
          rx="5"
        />
      ))}
    </svg>
  );
}
