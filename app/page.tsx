import type { CSSProperties } from "react";
import { AppCard } from "@/components/app-card";
import { LogoMark } from "@/components/logo-mark";
import { apps } from "@/lib/apps";

export default function Home() {
  return (
    <>
      <Hero />
      <Apps />
    </>
  );
}

/** Delay for a `.rise` entrance, in milliseconds. */
const after = (ms: number) => ({ "--d": ms }) as CSSProperties;

// One screen tall (less the header), so the page opens like a poster: the
// mark, the slogan and one sentence, with the name's meaning as a footnote.
function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="mx-auto flex min-h-[min(100svh_-_4rem,58rem)] max-w-6xl flex-col items-center px-5 text-center sm:px-8"
    >
      {/* The mark is symmetrical both ways, so the hero is too. */}
      <div className="flex flex-1 flex-col items-center justify-center pt-12 pb-14 sm:pt-16 sm:pb-20">
        <LogoMark className="lm-intro lm-hover w-32 sm:w-40 lg:w-48" />
        {/* Two lines on a phone, one from 768px; the size follows the
            viewport so neither ever has to squeeze. */}
        <h1
          id="hero-title"
          style={after(260)}
          className="rise mt-10 text-balance text-[length:clamp(3rem,15vw,4.5rem)] leading-none font-extralight tracking-[-0.03em] sm:mt-12 md:text-[length:clamp(4.5rem,0.5rem_+_8.33vw,6.5rem)] lg:mt-14"
        >
          Lips for the great{" "}
          {/* The name it all points to arrives a beat after the rest. */}
          <span
            style={after(480)}
            className="rise inline-block font-medium whitespace-nowrap"
          >
            I AM
          </span>
        </h1>
        <p
          style={after(420)}
          className="rise mt-6 max-w-[34rem] text-balance text-lg leading-relaxed text-muted sm:mt-8 sm:text-xl"
        >
          Lipsum is an independent studio that designs, builds, and publishes
          apps for the joy of it.
        </p>
        <a
          href="#apps"
          style={after(560)}
          className="group rise mt-9 inline-flex h-12 items-center gap-2 rounded-full bg-fg pr-5 pl-6 font-medium text-bg transition-opacity hover:opacity-85 active:opacity-70 sm:mt-10"
        >
          See the apps
          <svg
            viewBox="0 0 16 16"
            className="size-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-y-0.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M8 3v10M4 9l4 4 4-4" />
          </svg>
        </a>
      </div>
      {/* The name, taken apart: the same two weights as the wordmark. */}
      <p style={after(900)} className="rise pb-8 text-sm text-muted sm:pb-10">
        <span className="font-extralight text-fg">Lip</span>
        {" + "}
        <span lang="la" className="font-medium text-fg">
          sum
        </span>
        , Latin for “I am.”
      </p>
    </section>
  );
}

// From 1024px the heading sits in a side column, the same 15rem one the legal
// pages use.
function Apps() {
  return (
    <section id="apps" aria-labelledby="apps-title">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="border-t border-line py-20 sm:py-28 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
          {/* Stays in view beside a long list of apps. */}
          <div className="lg:sticky lg:top-12 lg:self-start">
            <h2
              id="apps-title"
              className="text-4xl font-extralight tracking-[-0.03em] sm:text-5xl lg:-mt-1.5"
            >
              Apps
            </h2>
            <p className="mt-4 max-w-md text-pretty text-lg leading-relaxed text-muted lg:mt-5">
              Every app here began as an idea too good to leave unmade.
            </p>
          </div>
          <ul className="app-grid mt-12 grid gap-4 min-[44rem]:grid-cols-2 sm:gap-5 lg:mt-0">
            {apps.map((app) => (
              <li key={app.slug} className="@container">
                <AppCard app={app} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
