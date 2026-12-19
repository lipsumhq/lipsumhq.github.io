"use client";

import { useEffect } from "react";
import { LogoMark } from "@/components/logo-mark";

const STYLES = `
:root {
  color-scheme: light dark;
  --bg: #ffffff;
  --fg: #0b0b0b;
  --muted: #5f5f5f;
  --line: #e8e8e8;
  --raise: #f5f5f5;
}
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #0b0b0b;
    --fg: #ffffff;
    --muted: #a3a3a3;
    --line: #242424;
    --raise: #151515;
  }
}
*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }
body {
  min-height: 100dvh;
  background: var(--bg);
  color: var(--fg);
  font-family: ui-sans-serif, system-ui, -apple-system, sans-serif;
  -webkit-font-smoothing: antialiased;
}
::selection { background: var(--fg); color: var(--bg); }
:focus-visible { outline: 2px solid var(--fg); outline-offset: 3px; }
.wrap {
  margin: 0 auto;
  display: flex;
  min-height: 100dvh;
  max-width: 72rem;
  flex-direction: column;
  align-items: center;
  padding: 0 1.25rem;
  text-align: center;
}
.poster {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem 0 3.5rem;
}
.mark { width: 4rem; height: auto; color: var(--fg); }
.code {
  margin: 2rem 0 0;
  font-size: clamp(5rem, 22vw, 9.5rem);
  font-weight: 200;
  line-height: 0.88;
  letter-spacing: -0.045em;
  font-variant-numeric: tabular-nums;
}
.title {
  margin: 1.25rem 0 0;
  font-size: 1.5rem;
  font-weight: 500;
  line-height: 1.25;
  letter-spacing: -0.025em;
  text-wrap: balance;
}
.desc {
  margin: 0.75rem 0 0;
  max-width: 30rem;
  font-size: 1.125rem;
  line-height: 1.6;
  color: var(--muted);
  text-wrap: pretty;
}
.actions {
  margin-top: 2.25rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
}
.btn {
  display: inline-flex;
  height: 3rem;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  border-radius: 9999px;
  font: inherit;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
}
.btn-primary {
  border: 0;
  background: var(--fg);
  color: var(--bg);
  padding: 0 1.5rem;
  transition: opacity 150ms;
}
.btn-primary:hover { opacity: 0.85; }
.btn-primary:active { opacity: 0.7; }
.btn-secondary {
  border: 1px solid var(--line);
  background: transparent;
  color: var(--fg);
  padding: 0 1.25rem 0 1rem;
  transition: border-color 150ms, background-color 150ms;
}
.btn-secondary:hover {
  border-color: color-mix(in oklab, var(--fg) 30%, transparent);
  background: var(--raise);
}
.btn-secondary:active { background: var(--raise); }
.arrow { width: 1rem; height: 1rem; color: var(--muted); }
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
.foot {
  margin: 0;
  padding-bottom: 2rem;
  font-size: 0.875rem;
  color: var(--muted);
}
.foot a {
  color: var(--fg);
  text-decoration: underline;
  text-decoration-color: color-mix(in oklab, var(--fg) 30%, transparent);
  text-decoration-thickness: 1px;
  text-underline-offset: 4px;
  transition: text-decoration-color 150ms;
}
.foot a:hover { text-decoration-color: currentColor; }
@media (min-width: 640px) {
  .wrap { padding: 0 2rem; }
  .poster { padding: 4rem 0 5rem; }
  .mark { width: 5rem; }
  .code { margin-top: 2.5rem; }
  .title { margin-top: 1.5rem; font-size: 1.875rem; }
  .desc { margin-top: 1rem; font-size: 1.25rem; }
  .actions { margin-top: 2.5rem; }
  .foot { padding-bottom: 2.5rem; }
}
`;

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>500 — Lipsum</title>
        <meta name="robots" content="noindex" />
        <style>{STYLES}</style>
      </head>
      <body>
        <main className="wrap">
          <div className="poster">
            <LogoMark className="mark" />
            <p aria-hidden className="code">
              500
            </p>
            <h1 className="title">
              <span className="sr-only">500 — </span>
              Something went wrong
            </h1>
            <p className="desc">
              We ran into an unexpected error on our end. Give it a moment and
              try again.
            </p>
            <div className="actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => retry()}
              >
                Try again
              </button>
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <a href="/" className="btn btn-secondary">
                <svg
                  viewBox="0 0 16 16"
                  className="arrow"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M13 8H3M7 4 3 8l4 4" />
                </svg>
                Back to Lipsum
              </a>
            </div>
          </div>
          <p className="foot">
            Need help?{" "}
            <a href="mailto:support@lipsum.fun">support@lipsum.fun</a>
          </p>
        </main>
      </body>
    </html>
  );
}
