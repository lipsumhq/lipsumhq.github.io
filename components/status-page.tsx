import Link from "next/link";
import type { CSSProperties } from "react";
import { LogoMark } from "@/components/logo-mark";

export type StatusPageProps = {
  code: "404" | "500";
  title: string;
  description: string;
  onRetry?: () => void;
  secondaryHref?: string;
  secondaryLabel?: string;
};

/** Delay for a `.rise` entrance, in milliseconds. */
const after = (ms: number) => ({ "--d": ms }) as CSSProperties;

export function StatusPage({
  code,
  title,
  description,
  onRetry,
  secondaryHref = "/#apps",
  secondaryLabel = "See the apps",
}: StatusPageProps) {
  return (
    <section
      aria-labelledby="status-title"
      className="mx-auto flex min-h-[min(100svh_-_4rem,58rem)] max-w-6xl flex-col items-center px-5 text-center sm:px-8"
    >
      <div className="flex flex-1 flex-col items-center justify-center pt-12 pb-14 sm:pt-16 sm:pb-20">
        <LogoMark className="lm-intro lm-hover w-16 text-fg sm:w-20" />
        <p
          aria-hidden
          style={after(140)}
          className="rise mt-8 text-[length:clamp(5rem,22vw,9.5rem)] leading-[0.88] font-extralight tracking-[-0.045em] text-fg tabular-nums sm:mt-10"
        >
          {code}
        </p>
        <h1
          id="status-title"
          style={after(240)}
          className="rise mt-5 text-balance text-2xl leading-tight font-medium tracking-[-0.025em] text-fg sm:mt-6 sm:text-3xl"
        >
          <span className="sr-only">{code} — </span>
          {title}
        </h1>
        <p
          style={after(320)}
          className="rise mt-3 max-w-[30rem] text-pretty text-lg leading-relaxed text-muted sm:mt-4 sm:text-xl"
        >
          {description}
        </p>
        <div
          style={after(420)}
          className="rise mt-9 flex flex-wrap items-center justify-center gap-3 sm:mt-10"
        >
          {onRetry ? (
            <>
              <button
                type="button"
                onClick={onRetry}
                className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-fg px-6 font-medium text-bg transition-opacity hover:opacity-85 active:opacity-70"
              >
                Try again
              </button>
              <Link
                href="/"
                className="group inline-flex h-12 items-center gap-2 rounded-full border border-line pr-5 pl-4 font-medium text-fg transition-colors hover:border-fg/30 hover:bg-raise active:bg-raise"
              >
                <ArrowLeft className="text-muted" />
                Back to Lipsum
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-fg pr-6 pl-5 font-medium text-bg transition-opacity hover:opacity-85 active:opacity-70"
              >
                <ArrowLeft />
                Back to Lipsum
              </Link>
              <Link
                href={secondaryHref}
                className="group inline-flex h-12 items-center gap-2 rounded-full border border-line pr-4 pl-5 font-medium text-fg transition-colors hover:border-fg/30 hover:bg-raise active:bg-raise"
              >
                {secondaryLabel}
                <ArrowRight className="text-muted" />
              </Link>
            </>
          )}
        </div>
      </div>
      <p style={after(640)} className="rise pb-8 text-sm text-muted sm:pb-10">
        Need help?{" "}
        <a
          href="mailto:support@lipsum.fun"
          className="text-fg underline decoration-fg/30 decoration-1 underline-offset-4 transition-[text-decoration-color] hover:decoration-current"
        >
          support@lipsum.fun
        </a>
      </p>
    </section>
  );
}

function ArrowLeft({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={[
        "size-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-x-0.5",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M13 8H3M7 4 3 8l4 4" />
    </svg>
  );
}

function ArrowRight({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={[
        "size-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}
