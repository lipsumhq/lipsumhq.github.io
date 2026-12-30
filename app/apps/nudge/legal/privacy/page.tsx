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
  title: { absolute: "Nudge Privacy Policy" },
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
            When you sign in with Apple, we keep an Apple refresh token solely
            to call Apple’s <code>/auth/revoke</code> when you delete your
            account (exchanged from Apple’s authorization code and stored
            encrypted on iPhone, or obtained through Apple’s web sign-in flow on
            Android using a single-use PKCE code valid for two minutes, with no
            browser session cookie kept)
          </li>
        </ul>
        <p>
          We do not receive or store your Apple or Google password. When you
          sign in with Google, we verify your Google ID token and do not store
          Google access or refresh tokens (on iPhone, any other Google OAuth
          tokens are discarded immediately on your device; on Android,
          Credential Manager supplies only the ID token).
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
            interactive plan pages and manifests, plan covers (background
            colour and vector shapes), schedule times (<code>when</code> and
            trigger schedules), assistant-defined layouts for Home, widgets,
            Live Activities or Live Updates, and the plan bar, categories, and
            repeat modes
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
          <li>
            <strong>What a plan’s page remembers:</strong> key-value data that a
            plan page stores through <code>nudge.store</code> (up to 256 KB per
            plan) so it stays in sync across your devices and can be read or
            updated by connected assistants. Running timer keys (
            <code>nudge.timer.*</code>) stay only on your device and are never
            synced. Deleting a plan removes its saved page data; archiving keeps
            it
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
          Gemini, Grok, Muse, or other Model Context Protocol (MCP) clients —
          using <strong>OAuth</strong>. Nothing is shared with any assistant
          unless you explicitly authorize it.
        </p>
        <p>
          When you ask a connected assistant to create, read, update, archive,
          log entries to, or read or update saved page data in your plans, Nudge
          sends the requested plan data, saved page data, progress, and tracked
          entries to that assistant. Once your assistant receives that data, the
          assistant’s provider processes it under its own privacy policy and
          terms of service.
        </p>
        <p>
          You can view every connected assistant and disconnect any of them at
          any time in{" "}
          <strong>Nudge → More → Settings → Assistants</strong>. Disconnecting
          an assistant immediately revokes its OAuth consent and refresh token
          so it cannot renew access, and any already-issued short-lived access
          token expires within an hour.
        </p>
      </>
    ),
  },
  {
    id: "local-storage-and-sync",
    title: "Local Storage, Widgets, and Sync",
    body: (
      <>
        <p>
          Nudge keeps a local SQLite copy of your plans, saved page data,
          checklist ticks, sessions, tracked entries, and categories on your
          device so everything works offline. On iPhone, your session token is
          stored in Apple’s device-local Keychain and is not synced via iCloud
          Keychain. On Android, your session token is encrypted with a key in
          Android Keystore and kept in app-private files excluded from cloud
          backup and device-to-device transfer.
        </p>
        <p>
          To power widgets, controls, and device search without opening a
          network connection, Nudge keeps a small local copy of what Home shows
          on your device:
        </p>
        <ul>
          <li>
            <strong>On iPhone:</strong> Nudge writes a compact summary file (
            <code>home.json</code>, under 200 KB) covering up to 12 upcoming
            plans — their titles, covers, progress lines, next items, and
            scheduled times for the next 24 hours — along with a small queue of
            widget taps waiting to sync, into an App Group container (
            <code className="break-all">group.com.jaeyoungcho.nudge</code>)
            shared only with Nudge’s own widgets and controls. Active plan titles, summaries, and covers
            are also indexed in on-device Spotlight (protected until unlocked),
            and a running session’s step and timer are shared with iOS Live
            Activities. Lock Screen widgets hide plan words while your phone is
            locked. Signing out or deleting your account clears these files,
            Live Activities, and Spotlight entries.
          </li>
          <li>
            <strong>On Android:</strong> widgets and the Quick Settings tile
            read directly from Nudge’s local database inside the app’s process,
            and Nudge publishes launcher shortcuts for your top plans. Plan
            words are hidden on a locked screen. Signing out or deleting your
            account clears the database, widgets, ongoing session notifications,
            and shortcuts.
          </li>
        </ul>
        <p>
          When your device is online, changes sync with Nudge’s server (
          <code>nudge.lipsum.fun</code>) over encrypted HTTPS connections. To
          keep your devices in sync, we store a random per-install device ID,
          device IANA time zone (used so daily repeating plans reset on your
          local day), notification preference, and sync change history — all
          removed when you delete your account. The app also sends its version
          number in an HTTP header (<code>Nudge-App-Version</code>) so our
          server can check compatibility; it is not stored in your account
          profile. Plan pages run in an isolated WebView (a non-persistent{" "}
          <code>WKWebView</code> on iPhone; a sandboxed Android{" "}
          <code>WebView</code> with Safe Browsing enabled and no file or window
          access) with a strict Content Security Policy that blocks direct
          API/fetch requests (<code>connect-src &apos;none&apos;</code>), form
          submissions, frames, workers, and external page navigation, while
          allowing HTTPS images, media, stylesheets, fonts, and scripts from
          approved public CDNs (<code>cdnjs.cloudflare.com</code>,{" "}
          <code>cdn.jsdelivr.net</code>, <code>unpkg.com</code>) when
          referenced by a plan page.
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
          If you enable notifications, Nudge registers a device push token and a
          random per-install device ID with our server so we can alert you when
          a connected assistant creates or updates a plan:
        </p>
        <ul>
          <li>
            <strong>On iPhone (APNs):</strong> Nudge registers your Apple Push
            Notification service (APNs) device token and push environment (
            <code>production</code> or <code>sandbox</code>). When a plan
            notification is sent, Apple receives the device token and the
            notification payload (the alert heading, the connected assistant’s
            name, the plan title, and the plan ID).
          </li>
          <li>
            <strong>On Android (Firebase Cloud Messaging):</strong> Nudge
            registers your Firebase Cloud Messaging (FCM) registration token
            with our server. Firebase Messaging is only used to deliver plan
            update notifications when notifications are allowed and turned on.
            When a plan notification is sent, Google’s Firebase Cloud Messaging
            service receives your FCM token and the notification payload (the
            alert heading, the plan title, and the plan ID).
          </li>
        </ul>
        <p>
          You can turn off notifications at any time in{" "}
          <strong>Nudge → More → Settings → Notifications</strong> or in iOS
          Settings or Android settings. Signing out or deleting your account
          removes your push token from our server (and on Android, asks Firebase
          to delete the device’s registration token). Permanently invalid tokens
          reported by Apple or Firebase are removed automatically.
        </p>
      </>
    ),
  },
  {
    id: "on-device-location-and-calendar",
    title: "On-Device Location and Calendar (Optional Triggers)",
    body: (
      <>
        <p>
          Inside any plan’s <strong>When</strong> screen, you can optionally set
          a plan to come up when you are at a saved place or during a matching
          calendar event. Both permissions are optional, asked only when you add
          that trigger, and processed entirely on your device:
        </p>
        <ul>
          <li>
            <strong>Saved places (location):</strong> saved place names,
            addresses, and coordinates are stored only in Nudge’s local database
            on your device and are never uploaded to Nudge’s server or shared
            with connected assistants. On iPhone, Nudge asks for location only
            while using the app and never reads location in the background. On
            Android, Nudge asks for location when you add a place; if you also
            turn on arrival notifications for a place, Nudge explains first and
            asks for background location so it can notify you when you arrive
            even while the app is closed. You can revoke location permission at
            any time in iOS Settings or Android settings.
          </li>
          <li>
            <strong>Calendar events:</strong> if you add a calendar-event
            trigger, Nudge asks for read-only calendar access to check matching
            event times on your device. Calendar events and titles are never
            uploaded to our server or shared with connected assistants. You can
            revoke calendar access at any time in iOS Settings or Android
            settings.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "usage-crash-reports-and-approximate-location",
    title: "Usage, Crash Reports, and Approximate Location",
    body: (
      <>
        <p>
          We use PostHog to understand how Nudge is used and to fix problems.
          The app sends it:
        </p>
        <ul>
          <li>
            <strong>Usage events:</strong> for example opening the app, the
            screens you view, and actions such as connecting an assistant or
            opening the Nudge Pro page
          </li>
          <li>
            <strong>Crash and error reports:</strong> the type of error, where
            in the app’s code it happened, and the screens and actions that led
            up to it
          </li>
          <li>
            <strong>Device and app details:</strong> device model, operating
            system and app version, screen size, language, and network type
          </li>
          <li>
            <strong>IP address and approximate location:</strong> PostHog uses
            your IP address to derive an approximate location (country, region,
            city, postal code, and approximate coordinates), then discards the
            address. This doesn’t use your phone’s location permission or your
            saved places
          </li>
        </ul>
        <p>
          These are linked to your Nudge account ID and to whether you have
          Nudge Pro. They are not meant to include your name, email address, or
          the content of your plans. The app filters error messages for such
          details, though the filter may not catch everything.
        </p>
        <p>
          This is on by default. You can turn it off at any time in{" "}
          <strong>Nudge → More → Settings</strong> with{" "}
          <strong>Share usage & crash diagnostics</strong>. Our server also
          records its own usage events and errors under your account ID, such as
          a completed sync or a connected assistant using Nudge. The switch
          doesn’t affect those, and no location is derived from them.
        </p>
        <p>
          When you send feedback from the app, we receive your message, its
          category, your app and operating system version, and your device model.
          It is delivered through PostHog, even when the switch is off, and
          isn’t linked to your account.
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
        <li>
          We do not collect, upload, or share your saved places, GPS
          coordinates, or calendar events — optional place and calendar triggers
          stay strictly on your device. The approximate location we do collect
          comes only from your IP address, as described above
        </li>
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
              "Sign in with Apple authentication; Apple Push Notification service (APNs) delivery on iPhone; App Store distribution and billing (when paid plans are offered)",
            data: "Account token and Apple refresh token (kept solely to revoke on account deletion); on iPhone, APNs device token, push environment, and plan-update notification payloads (alert heading, assistant name, plan title, plan ID); purchase receipts managed by Apple",
          },
          {
            service: "Google (Sign-In, Firebase Cloud Messaging, Google Play)",
            purpose:
              "Sign in with Google authentication (OAuth / ID token verification); Firebase Cloud Messaging (FCM) push delivery on Android; Google Play distribution and billing (when paid plans are offered)",
            data: "Google account ID, email address, display name (if provided), and optional profile picture URL (if provided); on Android when push notifications are enabled, FCM registration token and plan-update notification payloads (alert heading, plan title, plan ID); purchase records managed by Google Play",
          },
          {
            service: "Vercel",
            purpose: "Hosts Nudge’s API and MCP server (nudge.lipsum.fun)",
            data: "Requests in transit (including app version header) and short-lived technical logs",
          },
          {
            service: "Neon",
            purpose: "Managed PostgreSQL database in the United States",
            data: "Account profiles, active session metadata (IP address and user agent), synced plans (including covers, schedule times, and surfaces), saved page data, progress, sessions, tracked entries, categories, OAuth connections, push tokens, random per-install device ID, device IANA time zone, notification preference, and sync change history",
          },
          {
            service: "PostHog",
            purpose:
              "Usage analytics, crash and error reports, and delivery of in-app feedback",
            data: "Nudge account ID, usage events, crash and error reports, device and app details, IP address (discarded once the approximate location is derived), that approximate location, and feedback messages. Stored in the United States",
          },
          {
            service: "RevenueCat",
            purpose:
              "Checking and managing Nudge Pro subscriptions bought through Apple or Google",
            data: "Nudge account ID, the products, prices, and dates of purchases and renewals, and basic app and device details. It doesn’t receive your payment details",
          },
          {
            service: "AI Assistants You Connect",
            purpose:
              "Creating, reading, updating, archiving, logging entries to, and reading or updating saved page data in your plans via MCP (e.g., Anthropic Claude, OpenAI ChatGPT, Google Gemini, xAI Grok, Meta Muse)",
            data: "Plan data, saved page data, progress, and tracked entries — only when you authorize the assistant over OAuth and invoke it",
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
          We retain your account profile, active session metadata, plans
          (including covers, schedule times, and surfaces), saved page data,
          progress, sessions, tracked entries, categories, OAuth connections,
          push tokens, device sync metadata (device ID, time zone, and
          notification preference), and sync change history while your account
          is active so sync and your connected assistants continue to work.
          Single-use sign-in exchange codes for Sign in with Apple on Android
          expire after two minutes and are deleted as soon as they are used.
          Push tokens are removed when you sign out, delete your account, or
          when Apple or Firebase reports a token is no longer registered.
          Operational logs at Vercel are short-lived.
        </p>
        <p>
          You can delete your account at any time in{" "}
          <strong>Nudge → More → Settings → Account → Delete account</strong>.
          Deletion immediately removes your account, sessions, plans, saved page
          data, progress, tracked entries, categories, push tokens, device sync
          metadata, sync change history, and OAuth connections from our
          database, clears local data, widgets, shortcuts, and Spotlight entries
          from your device, and revokes Sign in with Apple tokens (if you signed
          in with Apple). This action cannot be undone.
        </p>
        <p>
          Deleting your account also deletes the usage data linked to it in
          PostHog and your customer record in RevenueCat. PostHog may take some
          time to finish. Apple and Google keep their own purchase records, and
          deleting your account doesn’t cancel a subscription: cancel it in the
          App Store or Google Play.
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
          <strong>More → Settings → Assistants</strong>, turn off push
          notifications in <strong>More → Settings → Notifications</strong> or
          in iOS Settings or Android settings, and delete your entire account
          inside the app at any time.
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
        stored in Apple’s device-local Keychain on iPhone or encrypted with
        Android Keystore (excluded from cloud backup and device transfer) on
        Android. Plan pages run in an isolated WebView (non-persistent{" "}
        <code>WKWebView</code> on iPhone; sandboxed Android{" "}
        <code>WebView</code> with Safe Browsing enabled) with a strict Content
        Security Policy that blocks direct API/fetch requests (
        <code>connect-src &apos;none&apos;</code>), form submissions, frames,
        workers, and external page navigation, while allowing HTTPS images,
        media, stylesheets, fonts, and scripts from approved public CDNs (
        <code>cdnjs.cloudflare.com</code>, <code>cdn.jsdelivr.net</code>,{" "}
        <code>unpkg.com</code>) when referenced by a plan page, and access to
        our server and database is restricted. We recommend keeping your device
        and operating system up to date.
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
      effective="December 29, 2026"
      sections={sections}
    />
  );
}
