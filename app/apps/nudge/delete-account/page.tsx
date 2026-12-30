import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { legalHref } from "@/components/legal/legal-page";
import { getApp, getEmail } from "@/lib/apps";

const app = getApp("nudge");
const CONTACT = getEmail(app);
const MAILTO = `mailto:${CONTACT}?subject=${encodeURIComponent("Delete my Nudge account")}&body=${encodeURIComponent(
  "Please delete my Nudge account and all associated data.\n\nSign-in method (Google or Apple): \nEmail address on the account: ",
)}`;

export const metadata: Metadata = {
  title: { absolute: "Delete your Nudge account" },
  description:
    "How to delete your Nudge account and associated data from the app or by email without reinstalling Nudge.",
  alternates: { canonical: "/apps/nudge/delete-account" },
};

const sections = [
  {
    id: "in-app",
    title: "Delete immediately in the Nudge app",
    body: (
      <>
        <p>
          The fastest way to delete your <strong>Nudge</strong> account (by{" "}
          <strong>Lipsum</strong>) is directly inside the app on iPhone or
          Android:
        </p>
        <ol>
          <li>
            Open <strong>Nudge</strong> and sign in to the account you want to
            remove.
          </li>
          <li>
            Go to <strong>More → Settings → Account → Delete account</strong>.
          </li>
          <li>
            Tap <strong>Delete account</strong> and confirm.
          </li>
        </ol>
        <p>
          Deletion starts immediately on our server, clears Nudge’s local
          database, widgets, shortcuts, and Spotlight entries from your device,
          and cannot be undone.
        </p>
      </>
    ),
  },
  {
    id: "without-the-app",
    title: "Request deletion without the app",
    body: (
      <>
        <p>
          If you have already uninstalled Nudge or cannot access the app, you
          can request full account and data deletion by email:
        </p>
        <p>
          <a href={MAILTO} className="font-medium underline underline-offset-4">
            Email {CONTACT} to delete your Nudge account
          </a>
        </p>
        <p>
          Send the request from the email address linked to your Nudge account
          (for Sign in with Apple using Hide My Email, include your Apple
          Private Relay address so we can locate the account and verify
          ownership). We process verified email deletion requests within{" "}
          <strong>7 days</strong> and confirm by email once complete.
        </p>
      </>
    ),
  },
  {
    id: "what-is-deleted",
    title: "What data is deleted",
    body: (
      <>
        <p>Deleting your Nudge account permanently deletes:</p>
        <ul>
          <li>
            <strong>Account and sign-in data:</strong> your Nudge account
            profile, active sessions, and Sign in with Apple refresh tokens
            (which we also revoke with Apple).
          </li>
          <li>
            <strong>Plans and synced data:</strong> all active and archived
            plans (including covers, schedule times, and layouts), saved page
            data (<code>nudge.store</code>), checklist progress, timed sessions,
            tracked entries, and categories.
          </li>
          <li>
            <strong>Connections and device metadata:</strong> all connected AI
            assistant OAuth grants (Claude, ChatGPT, Gemini, Grok, Muse, or
            other MCP clients), push notification tokens (APNs and Firebase
            Cloud Messaging), device sync IDs, time zone, notification
            preference, and sync change history.
          </li>
          <li>
            <strong>Analytics and subscription profile:</strong> your customer
            record in RevenueCat and the usage and crash data linked to your
            Nudge account ID in PostHog (PostHog removes records asynchronously
            and may take some time to finish).
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "what-is-retained",
    title: "What may be retained & subscriptions",
    body: (
      <>
        <ul>
          <li>
            <strong>Store billing records:</strong> Apple App Store and Google
            Play retain their own purchase and tax records under their policies.
          </li>
          <li>
            <strong>Subscriptions:</strong> deleting your Nudge account does{" "}
            <strong>not</strong> automatically cancel an active{" "}
            <strong>Nudge Pro</strong> subscription. Cancel your subscription in{" "}
            <strong>App Store</strong> or <strong>Google Play</strong> settings
            to stop future renewals.
          </li>
          <li>
            <strong>Unlinked feedback and operational logs:</strong> messages
            sent through <strong>Send feedback</strong> are not linked to your
            account ID, and short-lived Vercel server logs expire automatically.
          </li>
        </ul>
        <p>
          For full details, see our{" "}
          <Link href={legalHref(app, "privacy")}>Privacy Policy</Link> and{" "}
          <Link href={legalHref(app, "terms")}>Terms of Service</Link>.
        </p>
      </>
    ),
  },
];

export default function NudgeDeleteAccountPage() {
  return (
    <article className="mx-auto max-w-6xl px-5 pt-14 pb-24 sm:px-8 sm:pt-20 sm:pb-32">
      <header>
        <Link
          href={app.page ?? "/apps/nudge"}
          className="-ml-1 inline-flex items-center gap-3 rounded-full py-1 pr-4 pl-1 text-muted transition-colors hover:bg-raise hover:text-fg"
        >
          <Image
            src={app.icon}
            alt=""
            width={32}
            height={32}
            className="size-8 rounded-[22.5%] outline outline-1 -outline-offset-1 outline-line"
          />
          <span className="text-[0.9375rem] font-medium">{app.name}</span>
        </Link>
        <h1 className="mt-7 text-[2.75rem] leading-[1.05] font-extralight tracking-[-0.03em] sm:text-6xl">
          Delete your account
        </h1>
        <p className="mt-4 max-w-2xl text-muted">
          Nudge: Plans from your AI · Published by Lipsum (Jaeyoung Cho)
        </p>
      </header>

      <div className="mt-12 border-t border-line pt-10 sm:mt-16 sm:pt-14 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
        <aside>
          <nav
            aria-label="On this page"
            className="sticky top-10 hidden max-h-[calc(100dvh-5rem)] overflow-y-auto lg:block"
          >
            <p className="px-3 text-sm font-medium">On this page</p>
            <ol className="mt-3">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="flex gap-3 rounded-full px-3 py-1.5 text-sm text-muted transition-colors hover:bg-raise hover:text-fg"
                  >
                    <span className="w-5 shrink-0 tabular-nums opacity-60">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <div className="max-w-2xl">
          {sections.map((s, i) => (
            <section
              key={s.id}
              id={s.id}
              aria-labelledby={`${s.id}-title`}
              className="scroll-mt-10 border-t border-line py-10 first:border-t-0 first:pt-0 last:pb-0"
            >
              <div className="flex items-baseline gap-4 sm:gap-6">
                <span
                  className="w-6 shrink-0 text-sm text-muted tabular-nums"
                  aria-hidden
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2
                  id={`${s.id}-title`}
                  className="text-2xl font-medium tracking-[-0.02em]"
                >
                  {s.title}
                </h2>
              </div>
              <div className="legal-body mt-5 sm:pl-12">{s.body}</div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
