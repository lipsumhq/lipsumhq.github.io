import type { ReactNode } from "react";

/*
 * The figures on Crescendo's page, one for each thing the app does. They
 * share one language: a recording drawn as rounded bars, like the bars of
 * the Lipsum mark, with the app's emerald on the one part each figure is
 * about. Each sits beside words that say the same thing, so they are hidden
 * from screen readers.
 */

const W = 240;
const H = 96;
/** Bars are 4 wide and 8 apart, so 30 of them fill the width. */
const BAR = 4;
const STEP = 8;

const QUIET = "fill-fg/20";
const ACCENT = "fill-(--accent)";

function Figure({
  width = W,
  height = H,
  className,
  children,
}: {
  width?: number;
  height?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={["h-auto", className].filter(Boolean).join(" ")}
      aria-hidden
    >
      {children}
    </svg>
  );
}

/** One bar, `h` tall, centred on the line `mid`. */
function Bar({
  x,
  mid,
  h,
  className,
}: {
  x: number;
  mid: number;
  h: number;
  className: string;
}) {
  return (
    <rect
      x={x}
      y={mid - h / 2}
      width={BAR}
      height={h}
      rx={BAR / 2}
      className={className}
    />
  );
}

// A made-up take, 98 bars long: five phrases that swell and fall. Loudness
// runs from 0 to 1, here and in every list below.
const TAKE = [
  0.25, 0.55, 0.55, 0.65, 0.85, 0.9, 0.7, 1, 0.8, 0.8, 1, 0.7, 0.8, 0.65, 0.6,
  0.75, 0.75, 0.65, 0.55, 0.2, 0.25, 0.35, 0.3, 0.7, 0.6, 0.65, 0.9, 0.95, 1,
  0.95, 0.9, 0.85, 0.55, 0.55, 0.4, 0.45, 0.2, 0.15, 0.45, 0.4, 0.35, 0.5, 0.6,
  0.6, 0.6, 0.8, 0.75, 0.7, 0.85, 0.85, 0.8, 0.85, 0.75, 0.7, 0.85, 0.8, 0.75,
  0.65, 0.65, 0.45, 0.6, 0.35, 0.2, 0.35, 0.35, 0.3, 0.5, 0.55, 0.7, 0.8, 0.7,
  0.75, 0.9, 0.75, 0.85, 1, 0.95, 0.75, 0.7, 0.65, 0.45, 0.35, 0.35, 0.15, 0.5,
  0.6, 0.6, 0.6, 0.85, 0.75, 0.7, 0.8, 0.9, 0.7, 0.5, 0.5, 0.3, 0.4,
];

/** Feedback on the bars `from` to `to`; `lines` is how far each line runs. */
type Finding = { from: number; to: number; lines: number[] };

const FINDINGS: Finding[] = [
  { from: 7, to: 11, lines: [92, 70, 80] },
  { from: 39, to: 42, lines: [84, 96, 56] },
  { from: 70, to: 75, lines: [96, 64, 84] },
];
/** For the narrow figure, which shows the first 30 bars of the take. */
const FINDINGS_NARROW: Finding[] = [
  { from: 3, to: 6, lines: [76, 58, 66] },
  { from: 17, to: 21, lines: [72, 88, 50] },
];

/**
 * A take with feedback on it: each passage to fix is bracketed, as a score
 * brackets a passage, and what was written about it sits above. `wide` is
 * the whole take, three times the width of the other figures, for where
 * there is room; without it, the start of the take at their size.
 */
export function Analysis({
  wide = false,
  className,
}: {
  wide?: boolean;
  className?: string;
}) {
  const take = wide ? TAKE : TAKE.slice(0, W / STEP);
  const findings = wide ? FINDINGS : FINDINGS_NARROW;
  const mid = 80;
  const height = (v: number) => 6 + v * 50;
  return (
    <Figure width={take.length * STEP} height={110} className={className}>
      {take.map((v, i) => (
        <Bar
          key={i}
          x={2 + i * STEP}
          mid={mid}
          h={height(v)}
          className={
            findings.some((f) => i >= f.from && i <= f.to) ? ACCENT : QUIET
          }
        />
      ))}
      {findings.map(({ from, to, lines }) => {
        const left = 1 + from * STEP;
        const right = 3 + to * STEP + BAR;
        return (
          <g key={from}>
            <path
              d={`M${left} 44v-6H${right}v6`}
              className="fill-none stroke-(--accent)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* What to fix, then the detail under it. */}
            {lines.map((w, n) => (
              <rect
                key={n}
                x={left}
                y={4 + n * 9}
                width={w}
                height="3"
                rx="1.5"
                className={n === 0 ? "fill-fg/70" : "fill-fg/30"}
              />
            ))}
          </g>
        );
      })}
    </Figure>
  );
}

// The first take wanders, the second settles, and the third is one even
// swell: the same passage three times, getting better.
const TAKES = [
  [
    0.5, 0.9, 0.3, 0.7, 1, 0.25, 0.6, 0.35, 0.85, 0.2, 0.55, 0.95, 0.4, 0.3,
    0.75, 0.15, 0.65, 1, 0.45, 0.2, 0.8, 0.35, 0.6, 0.9, 0.25, 0.7, 0.4, 0.95,
    0.3, 0.55,
  ],
  [
    0.3, 0.45, 0.35, 0.6, 0.5, 0.4, 0.7, 0.55, 0.45, 0.75, 0.6, 0.5, 0.8, 0.65,
    0.5, 0.7, 0.85, 0.6, 0.75, 0.9, 0.65, 0.8, 0.7, 0.95, 0.75, 0.85, 0.7, 0.9,
    1, 0.8,
  ],
  [
    0.2, 0.22, 0.26, 0.28, 0.32, 0.34, 0.38, 0.42, 0.44, 0.48, 0.52, 0.54,
    0.58, 0.62, 0.64, 0.68, 0.72, 0.74, 0.78, 0.8, 0.84, 0.86, 0.9, 0.92, 0.94,
    0.96, 0.98, 1, 1, 1,
  ],
];
const TAKE_TONES = ["fill-fg/15", "fill-fg/35", ACCENT];

/** Three recordings of one passage, the newest in emerald. */
export function Takes({ className }: { className?: string }) {
  return (
    <Figure className={className}>
      {TAKES.map((take, row) =>
        take.map((v, i) => (
          <Bar
            key={`${row}-${i}`}
            x={2 + i * STEP}
            mid={14 + row * 34}
            h={4 + v * 22}
            className={TAKE_TONES[row]}
          />
        )),
      )}
    </Figure>
  );
}

const PASSAGE = [
  0.3, 0.5, 0.75, 0.45, 0.9, 0.6, 0.35, 0.8, 1, 0.55, 0.4, 0.7, 0.5, 0.85,
  0.65, 0.3, 0.6, 0.95, 0.7, 0.45, 0.8, 0.55, 0.35, 0.65, 0.9, 0.5, 0.75, 0.4,
  0.6, 0.3,
];
/** The bars that have a note pinned to them. */
const PINNED = [6, 19];

/** Two notes, each pinned to its moment in a take. */
export function Pins({ className }: { className?: string }) {
  const mid = 68;
  const height = (v: number) => 6 + v * 44;
  return (
    <Figure className={className}>
      {PASSAGE.map((v, i) => (
        <Bar
          key={i}
          x={2 + i * STEP}
          mid={mid}
          h={height(v)}
          className={PINNED.includes(i) ? ACCENT : QUIET}
        />
      ))}
      {PINNED.map((i) => {
        const x = 2 + i * STEP + BAR / 2;
        const top = mid - height(PASSAGE[i]) / 2;
        return (
          <g key={i}>
            <path
              d={`M${x} 14V${top - 4}`}
              className="stroke-(--accent)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle cx={x} cy="9" r="5" className={ACCENT} />
            {/* The note itself: two lines of writing beside the pin. */}
            <g className="fill-fg/35">
              <rect x={x + 12} y="4" width="46" height="3" rx="1.5" />
              <rect x={x + 12} y="11" width="28" height="3" rx="1.5" />
            </g>
          </g>
        );
      })}
    </Figure>
  );
}

const BEFORE = [0.35, 0.6, 0.45, 0.8, 0.55, 0.9, 0.5, 0.7];
const LOOPED = [0.6, 0.95, 0.7, 0.45, 0.85, 0.55];
const AFTER = [0.75, 0.5, 0.9, 0.6, 0.4, 0.7, 0.45, 0.3];

/**
 * A passage between repeat signs. Its bars stand further apart than the ones
 * around it: the same notes, taking longer.
 */
export function Loop({ className }: { className?: string }) {
  const mid = H / 2;
  const height = (v: number) => 6 + v * 46;
  return (
    <Figure className={className}>
      {BEFORE.map((v, i) => (
        <Bar
          key={i}
          x={2 + i * STEP}
          mid={mid}
          h={height(v)}
          className={QUIET}
        />
      ))}
      {LOOPED.map((v, i) => (
        <Bar
          key={i}
          x={88 + i * 12}
          mid={mid}
          h={height(v)}
          className={ACCENT}
        />
      ))}
      {AFTER.map((v, i) => (
        <Bar
          key={i}
          x={178 + i * STEP}
          mid={mid}
          h={height(v)}
          className={QUIET}
        />
      ))}
      {/* Repeat signs as a score draws them: thick line, thin line, two
          dots, and the same again facing back. */}
      <g className="fill-fg">
        <rect x="69" y="14" width="3" height="68" rx="1" />
        <rect x="75" y="14" width="1.25" height="68" rx="0.625" />
        <circle cx="81" cy="42" r="1.75" />
        <circle cx="81" cy="54" r="1.75" />
        <circle cx="159" cy="42" r="1.75" />
        <circle cx="159" cy="54" r="1.75" />
        <rect x="163.75" y="14" width="1.25" height="68" rx="0.625" />
        <rect x="168" y="14" width="3" height="68" rx="1" />
      </g>
    </Figure>
  );
}
