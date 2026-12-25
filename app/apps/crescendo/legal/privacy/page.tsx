import type { Metadata } from "next";
import {
  LegalPage,
  ServicesTable,
  legalHref,
  type LegalSection,
} from "@/components/legal/legal-page";
import { getApp, getEmail } from "@/lib/apps";

const app = getApp("crescendo");

export const metadata: Metadata = {
  title: "Crescendo Privacy Policy",
  description:
    "How Crescendo, a local-first practice journal for musicians, handles your information.",
  alternates: { canonical: legalHref(app, "privacy") },
};

const CONTACT = getEmail(app);

const sections: LegalSection[] = [
  {
    id: "overview",
    title: "Overview",
    body: (
      <p>
        Crescendo (“we,” “our,” or “the app”) is a practice journal for
        musicians developed by Jaeyoung Cho. It is available on iOS (through
        Apple’s App Store) and on Android (through Google Play), and no account
        is required to use it. This Privacy Policy explains what information the
        app handles, where it goes, and the choices you have.
      </p>
    ),
  },
  {
    id: "data-storage",
    title: "Data Storage",
    body: (
      <>
        <p>
          Crescendo is a <strong>local-first application</strong>. Your songs,
          takes, recordings, notes, performances, setlists, feedback, and
          preferences are stored on your device, and your audio and video
          recordings are saved as files on your device.
        </p>
        <p>
          We run a small server (<code>crescendo-api.lipsum.fun</code>, hosted
          on Vercel) for recording analysis and for keeping track of your
          membership’s monthly allowance. It does not store your recordings,
          your feedback, or your questions. What it does keep is described under{" "}
          <a href="#information-we-collect">Information We Collect</a>. On
          Android, the system’s built-in cloud backup covers only your app
          settings, not your database or recordings.
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information We Collect",
    body: (
      <>
        <h3>Analytics (PostHog)</h3>
        <p>
          We use PostHog to understand how the app is used and to fix problems.
          Data collected may include:
        </p>
        <ul>
          <li>
            App usage events (e.g., features used, screens viewed, how long a
            take was, whether an analysis finished)
          </li>
          <li>
            Device type, OS version, and app version (along with basic technical
            details PostHog adds automatically, such as screen size, language,
            time zone, and network type — and, on Android, mobile carrier)
          </li>
          <li>
            Approximate location (country, region, and city) derived by PostHog
            from your device’s IP address
          </li>
          <li>
            For an analysis or a question, what it cost us to run and how much
            of the month’s allowance it used
          </li>
          <li>
            Crash and error reports, with technical details such as the type of
            error, where in the app’s code it happened, and the screens and
            actions that led up to it. Crescendo currently has no in-app switch
            on iOS or Android to turn off anonymous usage analytics or crash
            reporting (if you turned usage sharing off in an earlier iOS
            version, that choice is still respected)
          </li>
        </ul>
        <p>
          These events carry no name or email address, and never the content
          of your recordings, song titles, notes, feedback, or questions. Crash
          and error reports are meant to leave these out too: on iOS, the app
          filters error messages for details such as quoted names, file paths,
          and email addresses, though the filter may not catch everything; on
          Android, error messages are blanked before they leave your device. If
          you are a member, events and reports are linked to the random purchase
          ID that RevenueCat assigns to the app, so we can tell how members use
          it; we cannot tell who you are from it. For analytics on iOS and
          Android, PostHog uses your device’s IP address transiently to derive
          approximate location (country, region, and city) and discards the raw
          IP address; raw IP addresses are not stored with your events.
        </p>
        <h3>Purchases (RevenueCat)</h3>
        <p>
          We use RevenueCat to validate purchases of Crescendo Pro, Crescendo
          Ultra, and Extra. RevenueCat processes a random purchase ID and
          transaction data (such as the product, price, and dates) to verify
          your purchase with Apple’s App Store (on iOS) or Google Play Billing
          (on Android). It does not receive your name, email, or payment
          details. RevenueCat also sends us purchase events (such as a purchase,
          renewal, cancellation, or refund, and the revenue from it) through our
          analytics, under the same random ID.
        </p>
        <h3>Membership Allowance</h3>
        <p>
          Recording analysis comes with a monthly allowance. To keep track of
          it, our server stores, for each membership: the random purchase ID,
          the store’s transaction IDs, the product, purchase and renewal dates,
          and how much of the allowance and of any Extra you have used. It
          stores no recordings or practice content.
        </p>
        <h3>Feedback You Send</h3>
        <p>
          When you send feedback from the app, we receive your message, its
          category, and your app version, OS version, and device model. It is
          delivered through PostHog without your email address and is not linked
          to your other activity.
        </p>
        <h3>Reports on AI Answers</h3>
        <p>
          When you report AI-written feedback or an answer from inside the app
          (currently available on Android), we receive what you are reporting
          (feedback or an answer) and the reason you chose. The AI text itself
          is included only if you switch on including it; your recording is
          never sent. Reports are delivered through PostHog under a separate
          request and are not linked to your other activity.
        </p>
      </>
    ),
  },
  {
    id: "recording-analysis",
    title: "Recording Analysis and Questions",
    body: (
      <>
        <p>
          Crescendo can analyze a take and answer questions about it. This
          happens only when you ask for it, one take or one question at a
          time. When you do, the app sends our server:
        </p>
        <ul>
          <li>
            The take’s audio, or for a question about one moment, a short clip
            around it
          </li>
          <li>
            The song’s title and artist or composer, its instrument and
            accompaniment, and the note on the take
          </li>
          <li>
            For a question: your question, the take’s earlier feedback, and the
            questions and answers before it
          </li>
          <li>
            The random purchase ID (to count it against your allowance), along
            with the take’s length and the app’s language
          </li>
        </ul>
        <p>
          Our server (<code>crescendo-api.lipsum.fun</code>, hosted on Vercel)
          passes this through Cloudflare AI Gateway (with logging turned off) to
          OpenAI, our third-party AI model provider, to produce the feedback,
          and sends the result back to your device, where it is stored. Our
          server does not keep the audio, the feedback, or your question; its
          logs record only technical details such as the take’s length, how long
          the request took, and what it cost. The model provider processes the
          request with zero data retention: it does not keep the recording, the
          clip, or your question, and does not use them for training.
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
          We do not collect your name, email address, or other personal
          identifiers (unless you email us)
        </li>
        <li>
          We do not receive your recordings, takes, notes, or practice content,
          except a take or clip you send for analysis, which our server passes
          on and does not keep
        </li>
        <li>
          We do not receive your precise location (analytics receives only
          approximate country, region, and city derived transiently from your IP
          address, and the raw IP address is discarded)
        </li>
        <li>
          We do not track you across other companies’ apps or websites, and we
          do not use your data for advertising
        </li>
        <li>We do not sell any data to third parties</li>
      </ul>
    ),
  },
  {
    id: "recordings-camera-microphone",
    title: "Recordings, Camera, and Microphone",
    body: (
      <p>
        Crescendo uses your microphone to record audio takes. On iOS, it also
        uses your camera to record video takes; on Android, video takes are
        filmed using your phone’s own camera app. Recordings are captured and
        stored on your device. A recording leaves your device only when you send
        it for analysis, when you back it up to your own iCloud account (on iOS)
        or Google Drive (on Android), or when you share or export it yourself.
        You can grant or revoke microphone (and, on iOS, camera) access at any
        time in your device settings.
      </p>
    ),
  },
  {
    id: "location",
    title: "Location",
    body: (
      <>
        <p>
          If you turn on “Name takes by location,” Crescendo uses your
          approximate (coarse) location — never precise GPS — when you record
          to name the take after the neighbourhood, never a street or a
          business. Apple’s geocoding service (on iOS) or Android’s system
          geocoding service (on Android) turns the location into that name; the
          name is stored with the take on your device, and we never receive that
          location. The app asks before using location, and you can turn it off
          in Crescendo’s Settings or in your device settings.
        </p>
        <p>
          Separately, for analytics on iOS and Android, PostHog uses your
          device’s IP address transiently to derive approximate location
          (country, region, and city) and discards the raw IP address, as
          described under{" "}
          <a href="#information-we-collect">Information We Collect</a>.
        </p>
      </>
    ),
  },
  {
    id: "cloud-backup",
    title: "Cloud Backup (Crescendo Pro)",
    body: (
      <>
        <p>
          If you are a member and enable backup, Crescendo creates backups of
          your data and media in{" "}
          <strong>your own personal iCloud account</strong> (on iOS) or{" "}
          <strong>your own Google Drive</strong> (on Android). This storage
          belongs to you — we have no access to your backups and cannot read
          their contents.
        </p>
        <p>
          On Android, backups are stored only in Google Drive’s hidden,
          app-specific folder (<code>drive.appdata</code>). Crescendo never
          accesses your other Drive files and never reads or receives your
          Google email address. Disconnecting Crescendo in your Google Drive
          settings deletes those backups.
        </p>
        <p>
          Restoring an existing backup is always available, even without an
          active subscription, so you are never locked out of your own data.
        </p>
      </>
    ),
  },
  {
    id: "app-integrity",
    title: "App Integrity",
    body: (
      <p>
        To protect the analysis service from misuse, the app uses Apple’s App
        Attest (on iOS) and Google Play Integrity (on Android) to verify that
        requests come from a genuine copy of Crescendo. On Android, each
        analysis and usage request sends a Play Integrity token and a random
        per-install ID (excluded from backups) so our server and Google can
        confirm that the app and device are genuine. Neither check identifies
        you personally.
      </p>
    ),
  },
  {
    id: "reference-videos",
    title: "Reference Videos (YouTube)",
    body: (
      <p>
        Crescendo lets you attach a YouTube reference video to a song. These
        videos are played through YouTube’s embedded player. When you watch a
        reference video, your interaction is subject to{" "}
        <a href="https://policies.google.com/privacy">
          Google’s Privacy Policy
        </a>{" "}
        and{" "}
        <a href="https://www.youtube.com/t/terms">
          YouTube’s Terms of Service
        </a>
        . We do not receive or store any data from the embedded player.
      </p>
    ),
  },
  {
    id: "notifications",
    title: "Notifications",
    body: (
      <p>
        Crescendo can send local notifications to remind you to practice on the
        days and times you choose. These notifications, along with the app’s
        widgets (and Live Activities on iOS, or playback, recording, and Quick
        Settings controls on Android), are produced entirely on-device. No
        notification data is sent to external servers.
      </p>
    ),
  },
  {
    id: "in-app-purchases",
    title: "In-App Purchases",
    body: (
      <p>
        Purchases are processed by Apple’s App Store (on iOS) or Google Play
        Billing (on Android). We never see or store your payment details.
        Purchase validation is handled by RevenueCat as described above.
      </p>
    ),
  },
  {
    id: "third-party-services",
    title: "Third-Party Services",
    body: (
      <ServicesTable
        rows={[
          {
            service: "PostHog",
            purpose:
              "Analytics, crash reports, in-app feedback, and AI answer reports",
            data:
              "Usage events, crash and error reports, device info, approximate location (country, region, and city derived from IP; raw IP discarded), feedback you send, AI answer reports",
          },
          {
            service: "RevenueCat",
            purpose: "Purchase validation",
            data: "Random purchase ID, transaction data",
          },
          {
            service: "Vercel",
            purpose: "Hosts our server (crescendo-api.lipsum.fun)",
            data: "Analysis requests in transit; technical logs",
          },
          {
            service: "Neon",
            purpose: "Database for membership allowances",
            data: "Random purchase ID, transactions, allowance used",
          },
          {
            service: "Cloudflare AI Gateway and OpenAI",
            purpose: "Recording analysis and questions",
            data:
              "The take or clip, song details, take note, your question (zero data retention)",
          },
          {
            service: "Apple",
            purpose:
              "iCloud backup, App Attest, location names (iOS), App Store purchases",
            data: "Managed by Apple; backups are in your own iCloud account",
          },
          {
            service: "Google",
            purpose:
              "Google Drive backup, Play Integrity, location names (Android), Google Play Billing",
            data:
              "Managed by Google; backups stay in Drive’s hidden app folder, and Crescendo never reads your email address or other Drive files",
          },
          {
            service: "YouTube / Google",
            purpose: "Embedded reference video playback",
            data: "Managed by Google when you play a video",
          },
        ]}
      />
    ),
  },
  {
    id: "data-retention",
    title: "Data Retention",
    body: (
      <p>
        Your practice content stays on your device until you delete it or the
        app. Any backups you turn on stay in your own iCloud or Google Drive
        account until you delete them (or disconnect Crescendo in Google Drive).
        Membership and allowance records are kept while your membership is
        active and afterwards for as long as we need them for accounting,
        refunds, and our legal obligations. Analytics events are kept only as
        long as they help us run and improve the app.
      </p>
    ),
  },
  {
    id: "your-choices",
    title: "Your Choices and Rights",
    body: (
      <>
        <p>
          You can use Crescendo without ever sending a recording for analysis.
          Delete takes, songs, or the app itself to remove data stored on your
          device, and turn off location, microphone, and (on iOS) camera access
          in your device settings at any time. Crescendo currently has no in-app
          switch on iOS or Android to turn off anonymous usage analytics or
          crash reporting (if you turned usage sharing off in an earlier iOS
          version, that choice is still respected).
        </p>
        <p>
          To delete cloud backups, remove them in your iCloud settings (on iOS)
          or disconnect Crescendo in your Google Drive settings (on Android).
        </p>
        <p>
          For inquiries about deleting or accessing server, billing, or
          analytics records linked to your purchase ID — or to ask us to stop
          collecting analytics from your copy of the app — email{" "}
          <a href={`mailto:${CONTACT}`}>{CONTACT}</a>. Please include your
          RevenueCat purchase ID or store order ID if you have one, because the
          app’s Support ID alone does not look up records in those services.
          Depending on where you live, you may have further rights under laws
          such as the GDPR or the CCPA; we will honor them.
        </p>
      </>
    ),
  },
  {
    id: "international-transfers",
    title: "Where Data Is Processed",
    body: (
      <p>
        Our server, database, and analytics are located in the United States.
        By using recording analysis, analytics, or purchases, your information
        is processed there.
      </p>
    ),
  },
  {
    id: "childrens-privacy",
    title: "Children’s Privacy",
    body: (
      <p>
        Crescendo is not directed at children under 13. We do not knowingly
        collect information from children.
      </p>
    ),
  },
  {
    id: "data-security",
    title: "Data Security",
    body: (
      <p>
        Your content stays on your device (and, if you enable backup, in your
        own iCloud or Google Drive account), protected by your device’s and your
        Apple or Google account’s security. Everything the app sends to our
        server and to the services above travels over encrypted connections, and
        access to our server and database is restricted. We recommend keeping
        your device and operating system up to date.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to This Policy",
    body: (
      <p>
        We may update this Privacy Policy from time to time. Changes will be
        reflected by updating the effective date above.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        If you have questions about this Privacy Policy, please contact us at{" "}
        <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.
      </p>
    ),
  },
];

export default function Page() {
  return (
    <LegalPage
      app={app}
      doc="privacy"
      effective="December 25, 2026"
      sections={sections}
    />
  );
}
