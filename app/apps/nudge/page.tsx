import type { Metadata, Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import {
  AssistantPlan,
  OfflineTrack,
  PlanAlert,
  TwoWaySync,
} from "@/components/nudge/figures";
import {
  LEGAL_TITLES,
  legalHref,
  type LegalDoc,
} from "@/components/legal/legal-page";
import { getApp, getEmail } from "@/lib/apps";

const app = getApp("nudge");
const href = `/apps/${app.slug}`;
const appStore = app.links.find((l) => l.store === "App Store");
const email = getEmail(app);
/** Opens a new email with the app's name as its subject. */
const mailto = `mailto:${email}?subject=${encodeURIComponent(app.name)}`;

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
    images: [
      {
        url: app.icon.src,
        width: app.icon.width,
        height: app.icon.height,
        alt: `${app.name} app icon`,
      },
    ],
  },
  // The picture is the square icon, so the small card.
  twitter: { card: "summary" },
};

// The page's own Graphite palette: see "Nudge" in globals.css.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0C0D0F" },
  ],
};

export default function Nudge() {
  return (
    // This class turns the whole document to Nudge's Graphite colours.
    <div className="nudge">
      <Hero />
      <WhatItDoes />
      <Support />
      <Legal />
    </div>
  );
}

/** Delay for a `.rise` entrance, in milliseconds. */
const after = (ms: number) => ({ "--d": ms }) as CSSProperties;

function Hero() {
  return (
    <header className="mx-auto max-w-6xl px-5 pt-10 pb-16 sm:px-8 sm:pt-16 sm:pb-24">
      <Image
        src={app.icon}
        alt=""
        width={96}
        height={96}
        loading="eager"
        className="rise size-20 rounded-[22.5%] outline outline-1 -outline-offset-1 outline-fg/15 sm:size-24"
      />
      <div className="mt-9 text-[length:clamp(3.75rem,17vw,8.5rem)] sm:mt-12">
        <h1
          style={after(120)}
          className="rise text-[length:1em] leading-[0.9] font-medium tracking-[-0.035em]"
        >
          {app.name}
        </h1>
        <NudgeRule />
      </div>
      <p
        style={after(260)}
        className="rise mt-7 max-w-[36rem] text-pretty text-xl leading-relaxed text-muted sm:mt-9 sm:text-2xl sm:leading-relaxed"
      >
        {app.description}
      </p>
      <div
        style={after(380)}
        className="rise mt-9 flex flex-wrap items-center gap-3 sm:mt-10"
      >
        {appStore ? (
          <a
            href={appStore.href}
            className="group inline-flex h-12 items-center gap-2 rounded-full bg-fg pr-5 pl-6 font-medium text-bg transition-opacity hover:opacity-85 active:opacity-70"
          >
            Download on the App Store
            <ArrowUpRight />
          </a>
        ) : (
          <span className="inline-flex h-12 items-center gap-2.5 rounded-full bg-raise px-5 font-medium text-muted">
            <span
              aria-hidden
              className="size-2 rounded-full bg-(--accent)"
            />
            Coming soon on the App Store
          </span>
        )}
        <a
          href="#support"
          className="group inline-flex h-12 items-center gap-2 rounded-full border border-line pr-4 pl-5 font-medium transition-colors hover:border-fg/30 hover:bg-raise active:bg-raise"
        >
          Get help
          <svg
            viewBox="0 0 16 16"
            className="size-4 text-muted motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-y-0.5"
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
    </header>
  );
}

/*
 * Nudge's signature mark stretched across the hero as a rule: a rounded
 * lime bar followed by its circle dot.
 */
function NudgeRule() {
  return (
    <div
      aria-hidden
      className="mt-5 flex items-center gap-2.5 sm:mt-6 sm:gap-3"
    >
      <span className="nudge-rule-bar block h-2.5 flex-1 rounded-full bg-(--signal) sm:h-3" />
      <span className="nudge-rule-dot block size-2.5 shrink-0 rounded-full bg-fg sm:size-3" />
    </div>
  );
}

// From 1024px the heading sits in a side column, the same 15rem one the
// homepage and the legal pages use.
function Section({
  id,
  title,
  lead,
  children,
}: {
  id: string;
  title: string;
  lead?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-4">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="border-t border-line py-16 sm:py-24 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
          <div className="lg:sticky lg:top-12 lg:self-start">
            <h2
              id={`${id}-title`}
              className="text-4xl font-medium tracking-[-0.03em] lg:-mt-1"
            >
              {title}
            </h2>
            {lead && (
              <p className="mt-4 max-w-md text-pretty text-lg leading-relaxed text-muted">
                {lead}
              </p>
            )}
          </div>
          <div className="@container mt-10 lg:mt-0">{children}</div>
        </div>
      </div>
    </section>
  );
}

const CAPABILITIES = [
  {
    Figure: OfflineTrack,
    lead: "Check off steps and log progress offline.",
    rest: "Reps, weight, timers, and custom trackers work right on your device.",
  },
  {
    Figure: TwoWaySync,
    lead: "Syncs right back to your assistant.",
    rest: "Your AI sees what you actually did and adapts what comes next.",
  },
  {
    Figure: PlanAlert,
    lead: "Know the moment a plan is ready.",
    rest: "Push notifications alert you when an assistant creates or updates a plan.",
  },
];

// Sending plans from an assistant leads across the full width; the other
// three share the row under it. On a phone all four stack in one column.
function WhatItDoes() {
  return (
    <Section id="what-it-does" title="What it does">
      <ul className="grid gap-x-8 gap-y-14 md:grid-cols-3 lg:gap-x-10">
        <li className="md:col-span-3 md:border-b md:border-line md:pb-14">
          <AssistantPlan className="w-full max-w-[22rem] md:hidden" />
          <AssistantPlan wide className="hidden w-full md:block" />
          <div className="mt-6 max-w-[22rem] md:mt-8 md:grid md:max-w-none md:grid-cols-3 md:gap-x-8 lg:gap-x-10">
            <h3 className="text-balance text-2xl leading-tight font-medium tracking-[-0.02em]">
              Send plans straight from your AI assistant
            </h3>
            <div className="mt-3 md:col-span-2 md:mt-0.5">
              <p className="text-pretty text-lg leading-snug text-muted">
                Connect Claude, ChatGPT, or Gemini over MCP and turn any
                conversation into an interactive plan page on your phone —
                workouts, study sprints, routines, or trips.
              </p>
              <p className="mt-3 text-pretty text-[0.9375rem] leading-normal text-muted">
                Nothing is shared with an assistant until you authorize it. Each
                plan runs in an isolated, non-persistent WebView with a strict
                Content Security Policy that blocks direct API/fetch requests (
                <code>connect-src &apos;none&apos;</code>), form submissions,
                frames, workers, and external page navigation, while allowing
                HTTPS images, media, stylesheets, fonts, and scripts from
                approved public CDNs (<code>cdnjs.cloudflare.com</code>,{" "}
                <code>cdn.jsdelivr.net</code>, <code>unpkg.com</code>) when
                referenced by a plan page.
              </p>
            </div>
          </div>
        </li>
        {CAPABILITIES.map(({ Figure, lead, rest }) => (
          <li key={lead}>
            <Figure className="w-full max-w-[22rem]" />
            <p className="mt-6 max-w-[22rem] text-pretty text-lg leading-snug text-muted">
              <strong className="font-medium text-fg">{lead}</strong> {rest}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Support() {
  return (
    <Section
      id="support"
      title="Support"
      lead="Stuck, or something’s not right? Write to us."
    >
      <div className="divide-y divide-line">
        <Row title="Email us">
          <address className="not-italic">
            <a
              href={mailto}
              className="text-[length:clamp(1.375rem,6.4vw,2.25rem)] leading-tight font-light tracking-[-0.02em] !decoration-[1.5px] !underline-offset-[0.22em]"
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
            Tap + at the top right of Home, choose Claude, ChatGPT, or Gemini,
            and follow the steps to authorize Nudge over OAuth. You can also
            connect another assistant from Settings under Assistants.
          </p>
        </Row>

        <Row title="Turn on plan notifications">
          <Route from="app" steps={["Settings", "Notifications"]} />
          <p>
            Tap <strong>Enable notifications</strong> (first time) or turn on{" "}
            <strong>Plan updates</strong> (once notifications are allowed) to
            hear whenever a connected assistant creates or updates a plan. If
            alerts were turned off earlier, re-enable notifications for Nudge in
            iOS Settings.
          </p>
        </Row>

        <Row title="Disconnect an assistant">
          <Route from="app" steps={["Settings", "Assistants"]} />
          <p>
            Tap a connected assistant and choose Disconnect. Disconnecting
            immediately revokes the assistant’s OAuth consent and refresh token
            so it cannot renew access, and any already-issued short-lived access
            token expires within an hour.
          </p>
        </Row>

        <Row title="Delete your account">
          <Route
            from="app"
            steps={["Settings", "Account", "Delete account"]}
          />
          <p>
            Deleting your account removes your plans, progress, tracked entries,
            push tokens, and assistant connections from our server, wipes local
            data on this device, and revokes Sign in with Apple (if you signed
            in with Apple). This can’t be undone.
          </p>
        </Row>
      </div>
    </Section>
  );
}

function Row({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="py-9 first:pt-0 last:pb-0 @[44rem]:grid @[44rem]:grid-cols-[11.5rem_minmax(0,1fr)] @[44rem]:items-baseline @[44rem]:gap-8">
      <h3 className="text-balance text-xl leading-[1.875rem] font-medium tracking-[-0.01em]">
        {title}
      </h3>
      <div className="legal-body mt-3 @[44rem]:mt-0">{children}</div>
    </div>
  );
}

function Route({
  from,
  steps,
}: {
  from: "app" | "iphone";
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
    ) : (
      "iPhone"
    );
  return (
    <ol
      role="list"
      aria-label="Where to tap"
      className="w-fit rounded-2xl bg-raise px-3.5 py-2 text-balance text-[0.9375rem] leading-6 font-medium text-fg"
    >
      {[start, ...steps].map((step, i, all) => (
        <Fragment key={i}>
          <li className="inline whitespace-nowrap">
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
    <footer className="mx-auto max-w-6xl px-5 sm:px-8">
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

function ArrowUpRight() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="size-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-px motion-safe:group-hover:-translate-y-px"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M5 11 11 5M6 5h5v5" />
    </svg>
  );
}
