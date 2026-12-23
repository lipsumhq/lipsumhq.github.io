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
        musicians developed by Jaeyoung Cho. This Privacy Policy explains what
        information the app handles, where it goes, and the choices you have.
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
          We run a small server for recording analysis and for keeping track of
          your membership’s monthly allowance. It does not store your
          recordings, your feedback, or your questions. What it does keep is
          described under{" "}
          <a href="#information-we-collect">Information We Collect</a>.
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
          <li>Device type, OS version, and app version</li>
          <li>
            For an analysis or a question, what it cost us to run and how much
            of the month’s allowance it used
          </li>
          <li>
            Crash and error reports, sent only while usage sharing is on in
            Crescendo’s Settings (it is on by default), with technical details
            such as the type of error, where in the app’s code it happened, and
            the screens and actions that led up to it
          </li>
        </ul>
        <p>
          These events carry no name or email address, and never the content
          of your recordings, song titles, notes, feedback, or questions. Crash
          and error reports are meant to leave these out too: the app filters
          error messages for details such as quoted names, file paths, and
          email addresses, but the filter may not catch everything. If you are
          a member, events and reports are linked to the random purchase ID
          that RevenueCat assigns to the app, so we can tell how members use
          it; we cannot tell who you are from it. IP addresses are not stored
          with your events.
        </p>
        <h3>Purchases (RevenueCat)</h3>
        <p>
          We use RevenueCat to validate purchases of Crescendo Pro, Crescendo
          Ultra, and Extra. RevenueCat processes a random purchase ID and
          transaction data (such as the product, price, and dates) to verify
          your purchase with Apple or Google. It does not receive your name,
          email, or payment details. RevenueCat also sends us purchase events
          (such as a purchase, renewal, cancellation, or refund, and the
          revenue from it) through our analytics, under the same random ID.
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
          category, and your app version and device model. It is delivered
          through PostHog without your email address and is not linked to your
          other activity.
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
            The song’s title and artist, its instrument and accompaniment, and
            the note on the take
          </li>
          <li>
            For a question: your question, the take’s earlier feedback, and the
            questions and answers before it
          </li>
          <li>The random purchase ID, to count it against your allowance</li>
        </ul>
        <p>
          Our server passes this to a third-party AI model provider, through
          Cloudflare, to produce the feedback, and sends the result back to
          your device, where it is stored. Our server does not keep the audio,
          the feedback, or your question; its logs record only technical
          details such as the take’s length, how long the request took, and
          what it cost. The model provider processes the request with zero
          data retention: it does not keep the recording, the clip, or your
          question, and does not use them for training.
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
        <li>We do not receive your location</li>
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
        Crescendo uses your microphone to record audio takes and your camera to
        record video takes. Recordings are captured and stored on your device.
        A recording leaves your device only when you send it for analysis, when
        you back it up to your own iCloud account, or when you share or export
        it yourself. You can grant or revoke camera and microphone access at
        any time in your device settings.
      </p>
    ),
  },
  {
    id: "location",
    title: "Location",
    body: (
      <p>
        If you turn on “Name takes by location,” Crescendo uses your
        approximate location when you record to name the take after the
        neighbourhood, never a street or a business. Apple’s geocoding service
        turns the location into that name; the name is stored with the take on
        your device, and we never receive your location. The app asks before
        using location, and you can turn it off in Crescendo’s Settings or in
        your device settings.
      </p>
    ),
  },
  {
    id: "cloud-backup",
    title: "Cloud Backup (Crescendo Pro)",
    body: (
      <p>
        If you are a member and enable backup, Crescendo creates backups of
        your data and media in{" "}
        <strong>your own personal iCloud account</strong> (on iOS). This
        storage belongs to you — your backups are kept within your Apple
        account, and we have no access to them and cannot read their contents.
        Restoring an existing backup is always available, even without an
        active subscription, so you are never locked out of your own data.
      </p>
    ),
  },
  {
    id: "app-integrity",
    title: "App Integrity",
    body: (
      <p>
        To protect the analysis service from misuse, the app uses Apple’s App
        Attest to show our server that requests come from a genuine copy of
        Crescendo. This does not identify you.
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
        days and times you choose. These notifications, and the app’s widgets
        and Live Activities, are produced entirely on-device. No notification
        data is sent to external servers.
      </p>
    ),
  },
  {
    id: "in-app-purchases",
    title: "In-App Purchases",
    body: (
      <p>
        Purchases are processed by Apple’s App Store or Google Play Store. We
        never see or store your payment details. Purchase validation is handled
        by RevenueCat as described above.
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
            purpose: "Analytics, crash reports, and in-app feedback",
            data:
              "Usage events, crash and error reports, device info, feedback you send",
          },
          {
            service: "RevenueCat",
            purpose: "Purchase validation",
            data: "Random purchase ID, transaction data",
          },
          {
            service: "Vercel",
            purpose: "Hosts our server",
            data: "Analysis requests in transit; technical logs",
          },
          {
            service: "Neon",
            purpose: "Database for membership allowances",
            data: "Random purchase ID, transactions, allowance used",
          },
          {
            service: "Cloudflare and an AI model provider",
            purpose: "Recording analysis and questions",
            data: "The take or clip, song details, your question",
          },
          {
            service: "Apple",
            purpose:
              "iCloud backup, App Attest, location names, App Store purchases",
            data: "Managed by Apple; backups are in your own iCloud account",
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
        app. Membership and allowance records are kept while your membership is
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
          You can use Crescendo without ever sending a recording for analysis,
          and you can turn off location, camera, and microphone access in your
          device settings at any time.
        </p>
        <p>
          You can ask us to access, correct, or delete the information linked to
          your purchase ID, or to stop collecting analytics from your copy of
          the app, by emailing{" "}
          <a href={`mailto:${CONTACT}`}>{CONTACT}</a>. Depending on where you
          live, you may have further rights under laws such as the GDPR or the
          CCPA; we will honor them.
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
        own iCloud account), protected by your device’s and your Apple
        account’s security. Everything the app sends to our server and to the
        services above travels over encrypted connections, and access to our
        server and database is restricted. We recommend keeping your device and
        operating system up to date.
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
      effective="December 22, 2026"
      sections={sections}
    />
  );
}
