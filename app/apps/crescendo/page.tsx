import type { Metadata, Viewport } from "next";
import { Newsreader } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import {
  Analysis,
  Loop,
  Pins,
  Takes,
} from "@/components/crescendo/figures";
import {
  LEGAL_TITLES,
  legalHref,
  type LegalDoc,
} from "@/components/legal/legal-page";
import { getAppStoreId } from "@/lib/app-redirect";
import { getApp, getEmail } from "@/lib/apps";

const app = getApp("crescendo");
const href = `/apps/${app.slug}`;
const appStore = app.links.find((l) => l.store === "App Store");
const googlePlay = app.links.find((l) => l.store === "Google Play");
const appStoreId = getAppStoreId(app);
const email = getEmail(app);
/** Opens a new email with the app's name as its subject. */
const mailto = `mailto:${email}?subject=${encodeURIComponent(app.name)}`;

// The app sets its titles in Newsreader Medium, so its page does too. Asking
// for the one weight keeps the file small: about a fifth of the variable font.
const newsreader = Newsreader({
  subsets: ["latin"],
  weight: "500",
});

export const metadata: Metadata = {
  title: app.name,
  description: `${app.description} Get the app, find answers, or write to us.`,
  alternates: { canonical: href },
  ...(appStoreId ? { itunes: { appId: appStoreId } } : {}),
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

// The page's own paper and espresso: see "Crescendo" in globals.css.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF6EF" },
    { media: "(prefers-color-scheme: dark)", color: "#14110E" },
  ],
};

export default function Crescendo() {
  return (
    // This class is what turns the whole document to Crescendo's colours.
    <div className="crescendo">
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
      {/* In dark the icon's ground is the page's, so its edge is drawn in
          the ink colour: a hairline there, and nothing to see in light. */}
      <Image
        src={app.icon}
        alt=""
        width={96}
        height={96}
        loading="eager"
        className="rise size-20 rounded-[22.5%] outline outline-1 -outline-offset-1 outline-fg/15 sm:size-24"
      />
      {/* The name sets the size and the hairpin is measured in it. No letter
          of the name hangs below the line, so the hairpin can sit close
          under it, where a score would put one. */}
      <div className="mt-9 text-[length:clamp(3.5rem,17vw,8.5rem)] sm:mt-12">
        <h1
          style={after(120)}
          className={`${newsreader.className} rise text-[length:1em] leading-[0.9] font-medium tracking-[-0.025em]`}
        >
          {app.name}
        </h1>
        <Hairpin />
      </div>
      <p
        style={after(260)}
        className="rise mt-7 max-w-[34rem] text-pretty text-xl leading-relaxed text-muted sm:mt-9 sm:text-2xl sm:leading-relaxed"
      >
        {app.description}
      </p>
      <div
        style={after(380)}
        className="rise mt-9 flex flex-wrap items-center gap-3 sm:mt-10"
      >
        {appStore && (
          <a
            href={appStore.href}
            className="group inline-flex h-12 items-center gap-2 rounded-full bg-fg pr-5 pl-6 font-medium text-bg transition-opacity hover:opacity-85 active:opacity-70"
          >
            Download on the App Store
            <ArrowUpRight />
          </a>
        )}
        {googlePlay ? (
          <a
            href={googlePlay.href}
            className="group inline-flex h-12 items-center gap-2 rounded-full bg-fg pr-5 pl-6 font-medium text-bg transition-opacity hover:opacity-85 active:opacity-70"
          >
            Get it on Google Play
            <ArrowUpRight />
          </a>
        ) : (
          <span className="inline-flex h-12 items-center gap-2.5 rounded-full bg-raise px-5 font-medium text-muted">
            {/* A dot from the logo mark, standing in for "not yet". */}
            <span
              aria-hidden
              className="size-1.5 rounded-full bg-current opacity-60"
            />
            Android coming soon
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
 * A crescendo hairpin, the mark a score uses for "gradually louder": two
 * lines opening from a point. It runs the width of the page, so the drawing
 * is stretched to fit while its stroke keeps the same weight.
 */
function Hairpin() {
  return (
    <svg
      viewBox="0 0 100 10"
      preserveAspectRatio="none"
      className="hairpin -mt-[0.07em] block h-[0.2em] w-full overflow-visible text-(--accent)"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M100 0 0 5l100 5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

// From 1024px the heading sits in a side column, the same 15rem one the
// homepage and the legal pages use. What goes beside it is a container, so
// its contents can lay themselves out by the room they have.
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
              className={`${newsreader.className} text-4xl font-medium tracking-[-0.02em] lg:-mt-1`}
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
    Figure: Takes,
    lead: "Record take after take",
    rest: "and hear yourself improve.",
  },
  {
    Figure: Pins,
    lead: "Keep notes",
    rest: "pinned to moments in your takes and reference videos.",
  },
  {
    Figure: Loop,
    lead: "Slow a passage down",
    rest: "and loop it until it’s under your fingers.",
  },
];

// Analysis leads, across the full width; the other three share the row under
// it. On a phone all four are one column, analysis still first.
function WhatItDoes() {
  return (
    <Section id="what-it-does" title="What it does">
      <ul className="grid gap-x-8 gap-y-14 md:grid-cols-3 lg:gap-x-10">
        <li className="md:col-span-3 md:border-b md:border-line md:pb-14">
          {/* The whole take where there is room for it, its start where
              there isn't: bars the same size as the figures below. */}
          <Analysis className="w-full max-w-[22rem] md:hidden" />
          <Analysis wide className="hidden w-full md:block" />
          <div className="mt-6 max-w-[22rem] md:mt-8 md:grid md:max-w-none md:grid-cols-3 md:gap-x-8 lg:gap-x-10">
            <h3 className="text-balance text-2xl leading-tight font-medium tracking-[-0.02em]">
              Have a take analyzed by AI
            </h3>
            <div className="mt-3 md:col-span-2 md:mt-0.5">
              <p className="text-pretty text-lg leading-snug text-muted">
                Crescendo Ultra writes detailed feedback: what to fix, pinned
                to the moments in the take, in the terms a teacher would use.
                Then you can ask questions about any moment.
              </p>
              <p className="mt-3 text-pretty text-[0.9375rem] leading-normal text-muted">
                Feedback is written automatically by a third-party AI model
                from your recording.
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

        <Row title="Restore a purchase">
          <Route
            from="app"
            steps={["Settings", "Crescendo Pro", "Restore purchases"]}
          />
          <p>Use the same Apple Account that bought it.</p>
        </Row>

        <Row title="Cancel or change a subscription">
          <Route
            from="iphone"
            steps={[
              "Settings",
              // Not a name on screen: whatever theirs is.
              <span key="name" className="font-normal text-muted">
                your name
              </span>,
              "Subscriptions",
              "Crescendo",
            ]}
          />
          <p>
            Apple manages subscriptions, so that’s where you cancel or change
            yours.
          </p>
        </Row>

        <Row title="Refunds">
          <p>
            Apple handles refunds. Ask for one at{" "}
            <a href="https://reportaproblem.apple.com">
              reportaproblem.apple.com
            </a>
            .
          </p>
        </Row>

        <Row title="Where your recordings live">
          <p>
            On your iPhone. Crescendo can back them up to your iCloud from
            here:
          </p>
          <Route from="app" steps={["Settings", "Backup"]} />
          <p>Deleting the app without a backup deletes them.</p>
        </Row>

        <Row title="Send feedback or report a bug">
          <Route from="app" steps={["Settings", "Send feedback"]} />
          <p>
            Or <a href={mailto}>email us</a>. Settings also has a Support ID
            you can copy into your email, so we can find your issue faster.
          </p>
        </Row>
      </div>
    </Section>
  );
}

// One line of the support list: what it's about, then the answer. With 44rem
// to itself the answer sits beside its heading; with less, under it.
function Row({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="py-9 first:pt-0 last:pb-0 @[44rem]:grid @[44rem]:grid-cols-[11.5rem_minmax(0,1fr)] @[44rem]:items-baseline @[44rem]:gap-8">
      <h3 className="text-balance text-xl leading-[1.875rem] font-medium tracking-[-0.01em]">
        {title}
      </h3>
      {/* The same text style as the legal documents. */}
      <div className="legal-body mt-3 @[44rem]:mt-0">{children}</div>
    </div>
  );
}

/*
 * Where to tap, in order: first the place it starts (Crescendo itself, or
 * the iPhone), then each screen on the way. The steps are words in a line,
 * so a route too long for its column breaks between steps, into even lines.
 */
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
            {/* The arrow trails its step, so a new line starts with a name. */}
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

// The page ends quietly: the two documents, under one last rule.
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

/** Leans a little further out while its link (a `group`) is hovered. */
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
