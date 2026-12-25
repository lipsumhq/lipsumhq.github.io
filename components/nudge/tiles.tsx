import type { CSSProperties } from "react";

/*
 * The four tiles from Nudge's icon, each turning over in CSS to show a
 * plan cover and then turning back. Pure CSS; reduced motion keeps them
 * still on their icon faces.
 */
export function NudgeTiles() {
  return (
    <div className="nudge-tiles" aria-hidden="true">
      <div className="nudge-tile">
        <div className="nudge-turn" style={{ "--i": 0 } as CSSProperties}>
          <span className="nudge-face" style={{ "--g": "#2b41c2" } as CSSProperties}>
            <svg aria-hidden="true" viewBox="0 0 512 512" preserveAspectRatio="xMidYMid meet">
              <circle cx="256" cy="256" r="150" fill="#ee6d52" />
            </svg>
          </span>
          <span className="nudge-face" style={{ "--g": "#2b41c2" } as CSSProperties}>
            <svg aria-hidden="true" viewBox="0 0 400 400">
              <rect width="400" height="400" fill="#2b41c2" />
              <g transform="rotate(-14 200 200)">
                <rect x="22" y="189" width="356" height="22" rx="11" fill="#f3f4ff" />
                <rect x="60" y="118" width="46" height="164" rx="18" fill="#f6bd4d" />
                <rect x="294" y="118" width="46" height="164" rx="18" fill="#f6bd4d" />
                <rect x="112" y="66" width="54" height="268" rx="22" fill="#ee6d52" />
                <rect x="234" y="66" width="54" height="268" rx="22" fill="#ee6d52" />
              </g>
            </svg>
          </span>
        </div>
      </div>

      <div className="nudge-tile">
        <div className="nudge-turn" style={{ "--i": 1 } as CSSProperties}>
          <span className="nudge-face" style={{ "--g": "#f6bd4d" } as CSSProperties}>
            <svg aria-hidden="true" viewBox="0 0 512 512" preserveAspectRatio="xMidYMax slice">
              <path
                d="M128 620V384a128 128 0 0 1 256 0V620"
                fill="none"
                stroke="#231a2c"
                strokeWidth="112"
              />
            </svg>
          </span>
          <span className="nudge-face" style={{ "--g": "#f6bd4d" } as CSSProperties}>
            <svg aria-hidden="true" viewBox="0 0 400 400">
              <rect width="400" height="400" fill="#f6bd4d" />
              <g transform="translate(19 6) scale(.905)">
                <path d="M200 300L10.2 251.3L2.7 207.2L41.4 184.8Z" fill="#df5237" />
                <path d="M200 300L41.4 184.8L50.8 141.1L95 134.5Z" fill="#fff4e2" />
                <path d="M200 300L95 134.5L119.7 97.3L163.3 107.5Z" fill="#df5237" />
                <path d="M200 300L163.3 107.5L200 82L236.7 107.5Z" fill="#fff4e2" />
                <path d="M200 300L236.7 107.5L280.3 97.3L305 134.5Z" fill="#df5237" />
                <path d="M200 300L305 134.5L349.2 141.1L358.6 184.8Z" fill="#fff4e2" />
                <path d="M200 300L358.6 184.8L397.3 207.2L389.8 251.3Z" fill="#df5237" />
                <path d="M200 300L110.9 277.1A92 92 0 0 1 289.1 277.1Z" fill="#231a2c" />
                <circle cx="200" cy="300" r="15" fill="#f6bd4d" />
              </g>
            </svg>
          </span>
        </div>
      </div>

      <div className="nudge-tile">
        <div className="nudge-turn" style={{ "--i": 2 } as CSSProperties}>
          <span className="nudge-face" style={{ "--g": "#bfe5d3" } as CSSProperties}>
            <svg aria-hidden="true" viewBox="0 0 512 512" preserveAspectRatio="xMidYMid meet">
              <circle cx="256" cy="256" r="164" fill="#fff" />
              <circle cx="256" cy="256" r="74" fill="#f6bd4d" />
            </svg>
          </span>
          <span className="nudge-face" style={{ "--g": "#bfe5d3" } as CSSProperties}>
            <svg aria-hidden="true" viewBox="0 0 400 400">
              <rect width="400" height="400" fill="#bfe5d3" />
              <rect
                x="246"
                y="150"
                width="136"
                height="42"
                rx="21"
                fill="#17342c"
                transform="rotate(-24 246 171)"
              />
              <circle cx="172" cy="216" r="144" fill="#17342c" />
              <circle cx="172" cy="216" r="120" fill="#2b5446" />
              <path
                d="M88 198C88 150 138 124 178 138S256 152 256 200 230 292 178 296 88 254 88 198Z"
                fill="#ffffff"
              />
              <circle cx="162" cy="212" r="41" fill="#f6bd4d" />
              <circle cx="240" cy="292" r="14" fill="#ee6d52" />
            </svg>
          </span>
        </div>
      </div>

      <div className="nudge-tile">
        <div className="nudge-turn" style={{ "--i": 3 } as CSSProperties}>
          <span className="nudge-face" style={{ "--g": "#a9d6f5" } as CSSProperties}>
            <svg aria-hidden="true" viewBox="0 0 512 512" preserveAspectRatio="none">
              <path d="M0 512A512 512 0 0 1 512 0V512Z" fill="#2b41c2" />
            </svg>
          </span>
          <span className="nudge-face" style={{ "--g": "#a9d6f5" } as CSSProperties}>
            <svg aria-hidden="true" viewBox="0 0 400 400">
              <rect width="400" height="400" fill="#a9d6f5" />
              <circle cx="316" cy="84" r="46" fill="#ee6d52" />
              <rect x="120" y="58" width="160" height="50" rx="16" fill="#ffffff" />
              <rect x="88" y="84" width="224" height="246" rx="42" fill="#f6bd4d" />
              <rect x="108" y="118" width="50" height="80" rx="12" fill="#231a2c" />
              <rect x="169" y="118" width="62" height="80" rx="12" fill="#231a2c" />
              <rect x="242" y="118" width="50" height="80" rx="12" fill="#231a2c" />
              <rect x="88" y="218" width="224" height="18" fill="#ffffff" />
              <circle cx="200" cy="276" r="23" fill="#ffffff" />
              <rect x="64" y="318" width="272" height="26" rx="13" fill="#2b41c2" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}
