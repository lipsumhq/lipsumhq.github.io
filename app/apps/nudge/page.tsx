import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Image from "next/image";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import {
  LEGAL_TITLES,
  legalHref,
  type LegalDoc,
} from "@/components/legal/legal-page";
import { NudgeCards } from "@/components/nudge/cards";
import { NudgeConnect } from "@/components/nudge/connect";
import { NudgeTiles } from "@/components/nudge/tiles";
import { getApp, getEmail } from "@/lib/apps";

const app = getApp("nudge");
const href = `/apps/${app.slug}`;
const appStore = app.links.find((l) => l.store === "App Store");
const googlePlay = app.links.find((l) => l.store === "Google Play");
const email = getEmail(app);
/** Opens a new email with the app's name as its subject. */
const mailto = `mailto:${email}?subject=${encodeURIComponent(app.name)}`;

const schibsted = localFont({
  src: [
    {
      path: "../../../assets/nudge/fonts/SchibstedGrotesk-700.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../../assets/nudge/fonts/SchibstedGrotesk-800.ttf",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-schibsted",
  display: "swap",
});

export const metadata: Metadata = {
  title: app.name,
  description: `${app.description} Find answers, learn how it works, or write to us.`,
  alternates: { canonical: href },
  openGraph: {
    type: "website",
    siteName: "Lipsum",
    title: app.name,
    description: app.description,
    url: href,
  },
  // Uses the colocated 1200x630 opengraph-image.png.
  twitter: { card: "summary_large_image" },
};

// The page's own Covers palette: see "Nudge" in globals.css.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0E" },
  ],
};

export default function Nudge() {
  return (
    // This class turns the whole document to Nudge's Covers colours.
    <div className={`nudge ${schibsted.variable}`}>
      <div className="nudge-wrap">
        <Hero />
        <NudgeCards />
        <NudgeConnect />
      </div>
      <Support />
      <Legal />
    </div>
  );
}

function Hero() {
  return (
    <section className="nudge-hero" aria-labelledby="nudge-title">
      <NudgeTiles />
      <div className="nudge-head">
        <h1 id="nudge-title">{app.name}</h1>
        <div>
          <p>
            Ask your AI assistant for a plan. It arrives with its own cover,
            ready to tick off.
          </p>
          <StoreLinks />
        </div>
      </div>
    </section>
  );
}

function StoreLinks() {
  return (
    <div className="nudge-stores">
      {appStore ? (
        <a className="nudge-store" href={appStore.href}>
          <AppleMark />
          <span>
            <small>Download on the </small>App Store
          </span>
        </a>
      ) : (
        <span className="nudge-store nudge-store-soon">
          <AppleMark />
          <span>
            <small>Coming soon on the </small>App Store
          </span>
        </span>
      )}
      {googlePlay ? (
        <a className="nudge-store" href={googlePlay.href}>
          <PlayMark />
          <span>
            <small>Get it on </small>Google Play
          </span>
        </a>
      ) : (
        <span className="nudge-store nudge-store-soon">
          <PlayMark />
          <span>
            <small>Coming soon on </small>Google Play
          </span>
        </span>
      )}
    </div>
  );
}

function AppleMark() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.050 12.540c-.03-2.850 2.330-4.220 2.430-4.280-1.320-1.940-3.380-2.200-4.120-2.230-1.750-.18-3.420 1.030-4.310 1.030-.89 0-2.260-1-3.710-.98-1.910.03-3.670 1.110-4.650 2.820-1.980 3.440-.51 8.530 1.420 11.320.94 1.370 2.070 2.900 3.540 2.850 1.420-.06 1.960-.92 3.680-.92s2.200.92 3.710.89c1.530-.03 2.500-1.390 3.440-2.770 1.080-1.590 1.530-3.120 1.550-3.200-.03-.01-2.980-1.140-3.010-4.530zM14.230 4.250c.79-.95 1.320-2.280 1.170-3.600-1.130.05-2.500.75-3.310 1.700-.73.84-1.360 2.190-1.190 3.480 1.260.1 2.550-.64 3.330-1.580z" />
    </svg>
  );
}

function PlayMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M5 3.300c0-.9 1-1.500 1.800-1L20.500 10.900c.8.500.8 1.700 0 2.200L6.800 21.700c-.8.500-1.800-.1-1.800-1z"
      />
    </svg>
  );
}

function Support() {
  return (
    <section
      id="support"
      aria-labelledby="support-title"
      className="nudge-support scroll-mt-4"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="border-t border-line py-16 sm:py-24 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
          <div className="lg:sticky lg:top-12 lg:self-start">
            <h2
              id="support-title"
              className="text-[length:min(2.25rem,11vw)] tracking-[-0.04em] lg:-mt-1"
            >
              Support
            </h2>
            <p className="mt-4 max-w-md text-pretty text-lg leading-relaxed text-muted">
              Stuck, or something’s not right? Write to us.
            </p>
          </div>
          <div className="@container mt-10 min-w-0 lg:mt-0">
            <div className="divide-y divide-line">
              <Row title="Email us">
                <address className="not-italic">
                  <a
                    href={mailto}
                    className="break-words text-[length:clamp(1.25rem,5.8vw,2.25rem)] leading-tight font-light tracking-[-0.02em] !decoration-[1.5px] !underline-offset-[0.22em]"
                  >
                    {email}
                  </a>
                </address>
              </Row>

              <Row title="Connect your assistant">
                <Route
                  from="app"
                  steps={[
                    <span key="connect" aria-label="Connect (+) button">
                      +
                    </span>,
                  ]}
                />
                <p>
                  Tap + at the top right of Home, pick your AI assistant, and
                  follow the steps to authorize Nudge over OAuth. You can also
                  connect another assistant from Settings under Assistants.
                </p>
              </Row>

              <Row title="Turn on plan notifications">
                <Route from="app" steps={["Settings", "Notifications"]} />
                <p>
                  Tap <strong>Enable notifications</strong> (first time) or turn
                  on <strong>Plan updates</strong> (once notifications are
                  allowed) to hear whenever a connected assistant creates or
                  updates a plan. If alerts were turned off earlier, re-enable
                  notifications for Nudge in iOS Settings.
                </p>
              </Row>

              <Row title="Disconnect an assistant">
                <Route from="app" steps={["Settings", "Assistants"]} />
                <p>
                  Tap a connected assistant and choose Disconnect. Disconnecting
                  immediately revokes the assistant’s OAuth consent and refresh
                  token so it cannot renew access, and any already-issued
                  short-lived access token expires within an hour.
                </p>
              </Row>

              <Row title="Delete your account">
                <Route
                  from="app"
                  steps={["Settings", "Account", "Delete account"]}
                />
                <p>
                  Deleting your account removes your plans, progress, tracked
                  entries, push tokens, and assistant connections from our
                  server, wipes local data on this device, and revokes Sign in
                  with Apple (if you signed in with Apple). This can’t be
                  undone.
                </p>
              </Row>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="py-9 first:pt-0 last:pb-0 @[44rem]:grid @[44rem]:grid-cols-[11.5rem_minmax(0,1fr)] @[44rem]:items-baseline @[44rem]:gap-8">
      <h3 className="text-balance text-xl leading-[1.6rem] tracking-[-0.025em]">
        {title}
      </h3>
      <div className="legal-body mt-3 min-w-0 @[44rem]:mt-0">{children}</div>
    </div>
  );
}

function Route({
  from,
  steps,
}: {
  from: "app" | "iphone" | "android";
  steps: ReactNode[];
}) {
  const start =
    from === "app" ? (
      <>
        <Image
          src={app.icon}
          alt=""
          width={20}
          height={20}
          className="mr-2 inline-block size-5 rounded-[22.5%] align-[-0.25rem] outline outline-1 -outline-offset-1 outline-fg/15"
        />
        {app.name}
      </>
    ) : from === "iphone" ? (
      "iPhone"
    ) : (
      "Android"
    );
  return (
    <ol
      role="list"
      aria-label="Where to tap"
      className="max-w-full w-fit rounded-2xl bg-raise px-3.5 py-2 text-balance text-[0.9375rem] leading-6 font-medium text-fg"
    >
      {[start, ...steps].map((step, i, all) => (
        <Fragment key={i}>
          <li className="inline sm:whitespace-nowrap">
            {step}
            {i < all.length - 1 && (
              <svg
                viewBox="0 0 16 16"
                className="mx-1.5 inline-block size-3 align-[-0.0625rem] text-muted"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="m6 4 4 4-4 4" />
              </svg>
            )}
          </li>{" "}
        </Fragment>
      ))}
    </ol>
  );
}

function Legal() {
  return (
    <footer className="nudge-legal mx-auto max-w-6xl px-5 sm:px-8">
      <div className="flex flex-wrap items-baseline gap-x-8 gap-y-1 border-t border-line pt-6 pb-12 text-[0.9375rem] sm:pb-16">
        <h2 className="text-muted">Legal</h2>
        <ul className="flex flex-wrap gap-x-6">
          {(Object.keys(LEGAL_TITLES) as LegalDoc[]).map((doc) => (
            <li key={doc}>
              <Link
                href={legalHref(app, doc)}
                className="inline-block py-2 font-medium underline decoration-fg/30 decoration-1 underline-offset-4 transition-[text-decoration-color] hover:decoration-current"
              >
                {LEGAL_TITLES[doc]}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
