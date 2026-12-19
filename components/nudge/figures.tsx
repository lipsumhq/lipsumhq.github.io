import type { ReactNode } from "react";

/*
 * The figures on Nudge's page, one for each thing the app does. They share
 * the studio's quiet geometric language — rounded pill bars and circles
 * echoed from the Nudge icon — with the app's olive-lime (--accent) and
 * lime (--signal) reserved for the active element each figure is about.
 * Each sits beside words that say the same thing, so they are hidden from
 * screen readers.
 */

const W = 240;
const H = 96;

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

/**
 * Assistant prompt on the left flowing into an interactive plan page on the
 * right. `wide` spans the full width of the lead capability row; without it,
 * the compact version sits comfortably on a phone.
 */
export function AssistantPlan({
  wide = false,
  className,
}: {
  wide?: boolean;
  className?: string;
}) {
  if (!wide) {
    return (
      <Figure width={240} height={110} className={className}>
        {/* Assistant prompt bubble */}
        <rect
          x="2"
          y="18"
          width="74"
          height="52"
          rx="12"
          className="fill-fg/6"
        />
        <rect x="14" y="32" width="44" height="5" rx="2.5" className="fill-fg/45" />
        <rect x="14" y="43" width="50" height="5" rx="2.5" className="fill-fg/20" />
        <rect x="14" y="54" width="28" height="5" rx="2.5" className="fill-(--accent)" />

        {/* Bridge line */}
        <line
          x1="82"
          y1="44"
          x2="108"
          y2="44"
          className="stroke-fg/25"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="95" cy="44" r="3" className="fill-(--accent)" />

        {/* Interactive plan page */}
        <rect
          x="114"
          y="8"
          width="124"
          height="94"
          rx="14"
          className="fill-raise stroke-line"
          strokeWidth="1.5"
        />
        <rect x="128" y="22" width="56" height="6" rx="3" className="fill-fg/80" />
        <circle cx="216" cy="25" r="5" className="fill-(--signal)" />
        <circle cx="216" cy="25" r="2" className="fill-[#141416]" />

        {[40, 56, 72, 88].map((y, i) => (
          <g key={y}>
            <circle
              cx="133"
              cy={y}
              r="4.5"
              className={i < 2 ? "fill-(--accent)" : "fill-none stroke-fg/25"}
              strokeWidth="1.5"
            />
            <rect
              x="145"
              y={y - 2.5}
              width={i === 0 ? 64 : i === 1 ? 52 : i === 2 ? 70 : 42}
              height="5"
              rx="2.5"
              className={i < 2 ? "fill-fg/20" : "fill-fg/45"}
            />
          </g>
        ))}
      </Figure>
    );
  }

  return (
    <Figure width={784} height={116} className={className}>
      {/* Left: AI assistant conversation */}
      <g>
        <rect
          x="2"
          y="16"
          width="206"
          height="84"
          rx="16"
          className="fill-fg/5"
        />
        <circle cx="26" cy="40" r="7" className="fill-fg/18" />
        <rect x="44" y="37" width="118" height="6" rx="3" className="fill-fg/65" />
        <rect x="44" y="51" width="142" height="5" rx="2.5" className="fill-fg/22" />
        <rect x="44" y="63" width="96" height="5" rx="2.5" className="fill-fg/22" />
        {/* Nudge-shaped signal accent */}
        <rect x="44" y="79" width="38" height="7" rx="3.5" className="fill-(--accent)" />
        <circle cx="91" cy="82.5" r="3.5" className="fill-(--accent)" />
      </g>

      {/* Center: OAuth / MCP bridge */}
      <g>
        <line
          x1="224"
          y1="58"
          x2="296"
          y2="58"
          className="stroke-fg/20"
          strokeWidth="1.5"
          strokeDasharray="4 5"
          strokeLinecap="round"
        />
        <rect x="242" y="50" width="26" height="16" rx="8" className="fill-(--signal)" />
        <circle cx="277" cy="58" r="8" className="fill-fg" />
        <path
          d="M275.5 54.75 279 58l-3.5 3.25"
          className="fill-none stroke-bg"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Right: Interactive plan page */}
      <g>
        <rect
          x="312"
          y="6"
          width="470"
          height="104"
          rx="18"
          className="fill-raise stroke-line"
          strokeWidth="1.5"
        />
        {/* Header bar */}
        <rect x="336" y="25" width="140" height="8" rx="4" className="fill-fg/85" />
        <rect x="488" y="26" width="52" height="6" rx="3" className="fill-fg/18" />
        <rect x="702" y="21" width="56" height="16" rx="8" className="fill-(--signal)" />
        <rect x="716" y="27" width="28" height="4" rx="2" className="fill-[#141416]" />

        {/* Divider */}
        <line x1="336" y1="45" x2="758" y2="45" className="stroke-line" strokeWidth="1" />

        {/* Left column: checklist steps */}
        {[61, 77, 93].map((y, i) => (
          <g key={y}>
            <circle
              cx="344"
              cy={y}
              r="5.5"
              className={i < 2 ? "fill-(--accent)" : "fill-none stroke-fg/25"}
              strokeWidth="1.5"
            />
            {i < 2 && (
              <path
                d={`M341.4 ${y + 0.1}l1.8 1.8 3.6-3.6`}
                className="fill-none stroke-bg"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
            <rect
              x="358"
              y={y - 3}
              width={i === 0 ? 128 : i === 1 ? 104 : 138}
              height="6"
              rx="3"
              className={i < 2 ? "fill-fg/22" : "fill-fg/55"}
            />
          </g>
        ))}

        {/* Right column: interactive tracker bars */}
        <g>
          {[
            { y: 58, frac: 0.92, active: true },
            { y: 74, frac: 0.64, active: true },
            { y: 90, frac: 0.36, active: false },
          ].map(({ y, frac, active }) => (
            <g key={y}>
              <rect x="556" y={y} width="46" height="5" rx="2.5" className="fill-fg/30" />
              <rect x="614" y={y - 1} width="144" height="7" rx="3.5" className="fill-fg/10" />
              <rect
                x="614"
                y={y - 1}
                width={Math.round(144 * frac)}
                height="7"
                rx="3.5"
                className={active ? "fill-(--accent)" : "fill-fg/25"}
              />
            </g>
          ))}
        </g>
      </g>
    </Figure>
  );
}

/** Checklist rows and progress bars stored locally on your phone. */
export function OfflineTrack({ className }: { className?: string }) {
  const rows = [
    { y: 18, w: 96, fill: 0.85, done: true },
    { y: 42, w: 78, fill: 0.62, done: true },
    { y: 66, w: 108, fill: 0.35, done: false },
  ];
  return (
    <Figure className={className}>
      {rows.map(({ y, w, fill, done }, i) => (
        <g key={i}>
          <rect
            x="2"
            y={y - 9}
            width="236"
            height="18"
            rx="9"
            className={done ? "fill-fg/5" : "fill-raise"}
          />
          <circle
            cx="14"
            cy={y}
            r="5"
            className={done ? "fill-(--accent)" : "fill-none stroke-fg/25"}
            strokeWidth="1.5"
          />
          {done && (
            <path
              d={`M11.6 ${y + 0.1}l1.6 1.6 3.2-3.2`}
              className="fill-none stroke-bg"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          <rect
            x="28"
            y={y - 2.5}
            width={w}
            height="5"
            rx="2.5"
            className={done ? "fill-fg/25" : "fill-fg/60"}
          />
          <rect
            x="164"
            y={y - 2.5}
            width="62"
            height="5"
            rx="2.5"
            className="fill-fg/12"
          />
          <rect
            x="164"
            y={y - 2.5}
            width={Math.round(62 * fill)}
            height="5"
            rx="2.5"
            className={done ? "fill-(--accent)" : "fill-fg/30"}
          />
        </g>
      ))}
      <rect x="2" y="85" width="236" height="4" rx="2" className="fill-fg/10" />
      <rect x="2" y="85" width="152" height="4" rx="2" className="fill-(--accent)" />
    </Figure>
  );
}

/** Two-way sync between the phone's local plan and the connected assistant. */
export function TwoWaySync({ className }: { className?: string }) {
  return (
    <Figure className={className}>
      {/* Phone side */}
      <rect
        x="2"
        y="12"
        width="82"
        height="72"
        rx="14"
        className="fill-raise stroke-line"
        strokeWidth="1.5"
      />
      <rect x="16" y="28" width="54" height="5" rx="2.5" className="fill-fg/20" />
      <rect x="16" y="42" width="40" height="7" rx="3.5" className="fill-(--accent)" />
      <circle cx="63" cy="45.5" r="3.5" className="fill-(--accent)" />
      <rect x="16" y="59" width="48" height="5" rx="2.5" className="fill-fg/20" />

      {/* Bidirectional arrows */}
      <g
        className="fill-none stroke-fg/35"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M98 38h44M135 32l7 6-7 6" />
        <path d="M142 58H98M105 52l-7 6 7 6" className="stroke-(--accent)" />
      </g>

      {/* Assistant side */}
      <rect
        x="156"
        y="12"
        width="82"
        height="72"
        rx="14"
        className="fill-fg/5"
      />
      <rect x="170" y="28" width="46" height="5" rx="2.5" className="fill-fg/20" />
      <rect x="170" y="42" width="40" height="7" rx="3.5" className="fill-(--accent)" />
      <circle cx="217" cy="45.5" r="3.5" className="fill-(--accent)" />
      <rect x="170" y="59" width="54" height="5" rx="2.5" className="fill-fg/20" />
    </Figure>
  );
}

/** Dynamic Island capsule above a Home Screen widget and an arriving notification. */
export function LiveSurfaces({ className }: { className?: string }) {
  return (
    <Figure className={className}>
      {/* Dynamic Island capsule */}
      <rect
        x="44"
        y="4"
        width="152"
        height="24"
        rx="12"
        fill="#141416"
        className="stroke-fg/18"
        strokeWidth="1.25"
      />
      {/* Mini lime Nudge mark */}
      <rect x="55" y="13.5" width="9" height="5" rx="2.5" className="fill-(--signal)" />
      <circle cx="67.5" cy="16" r="2.5" className="fill-(--signal)" />
      {/* Active step bar */}
      <rect x="78" y="13.5" width="66" height="5" rx="2.5" fill="#f4f4f6" fillOpacity="0.72" />
      {/* Lime timer pill */}
      <rect x="154" y="10" width="32" height="12" rx="6" className="fill-(--signal)" />
      <rect x="162" y="14" width="16" height="4" rx="2" fill="#141416" />

      {/* Home Screen Widget tile */}
      <rect
        x="2"
        y="38"
        width="106"
        height="54"
        rx="14"
        className="fill-raise stroke-line"
        strokeWidth="1.5"
      />
      <rect x="14" y="49" width="44" height="5" rx="2.5" className="fill-fg/75" />
      <circle cx="94" cy="51.5" r="3.5" className="fill-(--accent)" />
      {/* Done row */}
      <circle cx="18" cy="66" r="4" className="fill-(--accent)" />
      <path
        d="M16.1 66.1l1.3 1.3 2.5-2.5"
        className="fill-none stroke-bg"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="28" y="63.5" width="54" height="5" rx="2.5" className="fill-fg/22" />
      {/* Next row */}
      <circle cx="18" cy="80" r="4" className="fill-none stroke-fg/25" strokeWidth="1.4" />
      <rect x="28" y="77.5" width="66" height="5" rx="2.5" className="fill-fg/55" />

      {/* Notification pill */}
      <rect
        x="118"
        y="38"
        width="120"
        height="32"
        rx="14"
        className="fill-raise stroke-line"
        strokeWidth="1.5"
      />
      {/* Mini Nudge icon tile */}
      <rect x="128" y="45" width="18" height="18" rx="5" className="fill-fg" />
      <rect x="131" y="52" width="8.5" height="4" rx="2" className="fill-bg" />
      <circle cx="142" cy="54" r="2" className="fill-bg" />
      {/* Message lines */}
      <rect x="153" y="47" width="52" height="5" rx="2.5" className="fill-fg" />
      <rect x="153" y="56" width="62" height="4" rx="2" className="fill-fg/25" />
      {/* Accent dot */}
      <circle cx="226" cy="54" r="3.5" className="fill-(--accent)" />

      {/* Quiet stacked echo */}
      <rect x="126" y="76" width="104" height="16" rx="8" className="fill-fg/6" />
      <rect x="138" y="82" width="46" height="4" rx="2" className="fill-fg/18" />
    </Figure>
  );
}
