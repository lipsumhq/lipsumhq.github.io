import type { Metadata } from "next";
import {
  LegalPage,
  ServicesTable,
  legalHref,
  type LegalSection,
} from "@/components/legal/legal-page";
import { getApp, getEmail } from "@/lib/apps";

const app = getApp("nudge");

export const metadata: Metadata = {
  title: "Nudge Privacy Policy",
  description:
    "How Nudge, the mobile companion for plans from your AI assistant, handles your information.",
  alternates: { canonical: legalHref(app, "privacy") },
};

const CONTACT = getEmail(app);

const sections: LegalSection[] = [
  {
    id: "overview",
    title: "Overview",
    body: (
      <p>
        Nudge (“we,” “our,” or “the app”) is a mobile companion for interactive
        plans created with your AI assistant, developed by Jaeyoung Cho
        (Lipsum). This Privacy Policy explains what data Nudge handles, where it
        goes, how it is shared with assistants you connect, and the choices you
        have.
      </p>
    ),
  },
  {
    id: "account-information",
    title: "Account Information",
    body: (
      <>
        <p>
          You sign in to Nudge using <strong>Sign in with Apple</strong> or{" "}
          <strong>Sign in with Google</strong>. Depending on the provider you
          choose, we receive and store:
        </p>
        <ul>
          <li>A unique account ID</li>
          <li>
            Your email address (or your Apple Private Relay address if you hide
            your email)
          </li>
          <li>Your display name, if provided</li>
          <li>Your optional profile picture URL, if provided by Google</li>
          <li>Which sign-in provider you used (Apple or Google)</li>
          <li>
            Session metadata (IP address and user agent) stored with active
            sign-in sessions
          </li>
          <li>
            When you sign in with Apple, Apple issues an authorization code that
            our server exchanges for an encrypted refresh token solely to call
            Apple’s <code>/auth/revoke</code> when you delete your account
          </li>
        </ul>
        <p>
          We do not receive or store your Apple or Google password. When you
          sign in with Google, Google access and refresh tokens are discarded
          immediately on your device.
        </p>
      </>
    ),
  },
  {
    id: "plans-and-tracked-data",
    title: "Plans, Progress, and Tracked Data",
    body: (
      <>
        <p>
          To sync your plans across devices and exchange them with AI assistants
          you connect, Nudge stores the following user data on your account and
          may return it through our Model Context Protocol (MCP) tools when you
          invoke a connected assistant:
        </p>
        <ul>
          <li>
            <strong>Plans and structure:</strong> plan titles, summaries,
            interactive HTML plan pages and manifests, categories, repeat modes,
            and trigger schedules
          </li>
          <li>
            <strong>Progress and sessions:</strong> checklist and step
            completion state, active and past session history, and last-opened
            timestamps
          </li>
          <li>
            <strong>Tracked field entries:</strong> values you or your assistant
            log inside a plan, which may include counts, reps, weights, body
            weight, durations, yes/no checks, multiple-choice selections, dates,
            times, or free-text notes (including fitness, wellness, or personal
            routine metrics you choose to track)
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "connected-ai-assistants",
    title: "Connected AI Assistants (MCP & OAuth)",
    body: (
      <>
        <p>
          Nudge connects to external AI assistants — such as Claude, ChatGPT,
          Gemini, or other Model Context Protocol (MCP) clients — using{" "}
          <strong>OAuth</strong>. Nothing is shared with any assistant unless
          you explicitly authorize it.
        </p>
        <p>
          When you ask a connected assistant to create, read, update, archive,
          or log entries to your plans, Nudge sends the requested plan data,
          progress, and tracked entries to that assistant. Once your assistant
          receives that data, the assistant’s provider processes it under its
          own privacy policy and terms of service.
        </p>
        <p>
          You can view every connected assistant and disconnect any of them at
          any time in{" "}
          <strong>Nudge → Settings → Assistants</strong>. Disconnecting an
          assistant immediately revokes its OAuth consent and refresh token so
          it cannot renew access, and any already-issued short-lived access
          token expires within an hour.
        </p>
      </>
    ),
  },
  {
    id: "local-storage-and-sync",
    title: "Local Storage and Sync",
    body: (
      <>
        <p>
          Nudge keeps a local SQLite copy of your plans, checklist ticks,
          sessions, tracked entries, and categories on your device so everything
          works offline. Your session token is stored in Apple’s device-local
          Keychain and is not synced via iCloud Keychain.
        </p>
        <p>
          When your device is online, changes sync with Nudge’s server (
          <code>nudge.lipsum.fun</code>) over encrypted HTTPS connections. To
          keep your devices in sync, we also store a random per-install device
          ID, app version, device IANA time zone (used so daily repeating plans
          reset on your local day), notification preference, and sync change
          history — all removed when you delete your account. Plan pages run in
          an isolated, non-persistent WebView with a strict Content Security
          Policy that blocks direct API/fetch requests (
          <code>connect-src &apos;none&apos;</code>), form submissions, frames,
          workers, and external page navigation, while allowing HTTPS images,
          media, stylesheets, fonts, and scripts from approved public CDNs (
          <code>cdnjs.cloudflare.com</code>, <code>cdn.jsdelivr.net</code>,{" "}
          <code>unpkg.com</code>) when referenced by a plan page.
        </p>
      </>
    ),
  },
  {
    id: "push-notifications",
    title: "Push Notifications",
    body: (
      <>
        <p>
          If you enable notifications, Nudge registers your Apple Push
          Notification service (APNs) device token, a random device ID, and the
          push environment (<code>production</code> or <code>sandbox</code>) so
          our server can alert you when a connected assistant creates or updates
          a plan.
        </p>
        <p>
          You can turn off notifications at any time in{" "}
          <strong>Nudge → Settings → Notifications</strong> or in iOS Settings.
          Signing out or deleting your account removes your push token from our
          server.
        </p>
      </>
    ),
  },
  {
    id: "information-we-do-not-collect",
    title: "Information We Do Not Collect",
    body: (
      <ul>
        <li>
          No third-party advertising SDKs, no cross-app tracking, and no selling
          your data
        </li>
        <li>
          Nudge does not run AI models on our server and does not read your
          assistant conversations outside the tool calls you authorize
        </li>
        <li>We do not collect your location or GPS coordinates</li>
      </ul>
    ),
  },
  {
    id: "third-party-services",
    title: "Third-Party Services",
    body: (
      <ServicesTable
        rows={[
          {
            service: "Apple",
            purpose:
              "Sign in with Apple authentication; Apple Push Notification service (APNs) delivery; App Store billing (when paid plans are offered)",
            data: "Account token and authorization code (exchanged for an encrypted refresh token solely to revoke on account deletion); APNs device token and push environment; purchase receipts managed by Apple",
          },
          {
            service: "Google",
            purpose: "Sign in with Google authentication (OAuth / ID token verification)",
            data: "Google account ID, email address, display name (if provided), and optional profile picture URL (if provided)",
          },
          {
            service: "Vercel",
            purpose: "Hosts Nudge’s API and MCP server (nudge.lipsum.fun)",
            data: "Requests in transit and short-lived technical logs",
          },
          {
            service: "Neon",
            purpose: "Managed PostgreSQL database in the United States",
            data: "Account profiles, session metadata (IP address and user agent), synced plans, progress, tracked entries, categories, OAuth connections, push tokens, random per-install device ID, app version, device IANA time zone, notification preference, and sync change history",
          },
          {
            service: "AI Assistants You Connect",
            purpose:
              "Creating, reading, updating, archiving, and logging to your plans via MCP (e.g., Anthropic Claude, OpenAI ChatGPT, Google Gemini)",
            data: "Plan data, progress, and tracked entries — only when you authorize the assistant over OAuth and invoke it",
          },
        ]}
      />
    ),
  },
  {
    id: "data-retention-and-deletion",
    title: "Data Retention and Account Deletion",
    body: (
      <>
        <p>
          We retain your account profile, active session metadata, plans,
          progress, tracked entries, categories, OAuth connections, push tokens,
          device sync metadata (device ID, app version, time zone, and
          notification preference), and sync change history while your account
          is active so sync and your connected assistants continue to work.
        </p>
        <p>
          You can delete your account at any time in{" "}
          <strong>Nudge → Settings → Account → Delete account</strong>. Deletion
          immediately removes your account, sessions, plans, progress, tracked
          entries, categories, push tokens, device sync metadata, sync change
          history, and OAuth connections from our database, wipes local data
          from your device, and revokes Sign in with Apple tokens (if you signed
          in with Apple). This action cannot be undone.
        </p>
      </>
    ),
  },
  {
    id: "your-choices-and-rights",
    title: "Your Choices and Rights",
    body: (
      <>
        <p>
          You can disconnect any AI assistant in{" "}
          <strong>Settings → Assistants</strong>, turn off push notifications in{" "}
          <strong>Settings → Notifications</strong> or iOS Settings, and delete
          your entire account inside the app at any time.
        </p>
        <p>
          Depending on where you live, you may have rights to access, export,
          correct, or delete your personal data under laws such as the GDPR or
          the CCPA. To exercise these rights or ask a question about your data,
          email <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.
        </p>
      </>
    ),
  },
  {
    id: "where-data-is-processed",
    title: "Where Data Is Processed",
    body: (
      <p>
        Nudge’s server and database are hosted in the United States. By signing
        in and syncing plans with Nudge, your data is processed and stored
        there. Connected AI assistants you authorize may process data in other
        regions according to their own privacy policies.
      </p>
    ),
  },
  {
    id: "childrens-privacy",
    title: "Children’s Privacy",
    body: (
      <p>
        Nudge is not directed at children under 13 (or the minimum age required
        in your country). We do not knowingly collect personal information from
        children under 13 (or the minimum age required in your country). If you
        believe a child has created an account, please contact us so we can
        delete it.
      </p>
    ),
  },
  {
    id: "data-security",
    title: "Data Security",
    body: (
      <p>
        All communication between Nudge, our server, and connected assistants
        travels over TLS-encrypted HTTPS connections. Your session token is
        stored in Apple’s device-local Keychain, plan pages run in an isolated,
        non-persistent WebView with a strict Content Security Policy that blocks
        direct API/fetch requests (<code>connect-src &apos;none&apos;</code>),
        form submissions, frames, workers, and external page navigation, while
        allowing HTTPS images, media, stylesheets, fonts, and scripts from
        approved public CDNs (<code>cdnjs.cloudflare.com</code>,{" "}
        <code>cdn.jsdelivr.net</code>, <code>unpkg.com</code>) when referenced
        by a plan page, and access to our server and database is restricted. We
        recommend keeping your device and operating system up to date.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to This Policy",
    body: (
      <p>
        We may update this Privacy Policy from time to time. Changes will be
        reflected by updating the effective date above. If a change materially
        affects how we handle your data, we will make reasonable efforts to
        notify you in the app or via email.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        If you have questions or requests regarding this Privacy Policy, please
        contact us at <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.
      </p>
    ),
  },
];

export default function Page() {
  return (
    <LegalPage
      app={app}
      doc="privacy"
      effective="December 18, 2026"
      sections={sections}
    />
  );
}
