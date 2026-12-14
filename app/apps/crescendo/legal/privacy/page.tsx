import type { Metadata } from "next";
import {
  LegalPage,
  ServicesTable,
  legalHref,
  type LegalSection,
} from "@/components/legal/legal-page";
import { getApp } from "@/lib/apps";

const app = getApp("crescendo");

export const metadata: Metadata = {
  title: "Crescendo Privacy Policy",
  description:
    "How Crescendo, a local-first practice journal for musicians, handles your information.",
  alternates: { canonical: legalHref(app, "privacy") },
};

const CONTACT = "jaycho1214@gmail.com";

const sections: LegalSection[] = [
  {
    id: "overview",
    title: "Overview",
    body: (
      <p>
        Crescendo (“we,” “our,” or “the app”) is a practice journal for
        musicians developed by Jaeyoung Cho. This Privacy Policy explains how we
        handle your information.
      </p>
    ),
  },
  {
    id: "data-storage",
    title: "Data Storage",
    body: (
      <p>
        Crescendo is a <strong>local-first application</strong>. Your songs,
        takes, recordings, notes, performances, setlists, and preferences are
        stored on your device using SQLite, and your audio and video recordings
        are saved as files on your device. We do not operate our own cloud
        servers or databases for storing your content.
      </p>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information We Collect",
    body: (
      <>
        <h3>Analytics (PostHog)</h3>
        <p>
          We use PostHog to collect anonymous usage analytics and error reports.
          This helps us understand how the app is used and fix bugs. Data
          collected may include:
        </p>
        <ul>
          <li>App usage events (e.g., features used, screens viewed)</li>
          <li>Error and crash reports</li>
          <li>Device type, OS version, and app version</li>
        </ul>
        <p>
          This data is sent to PostHog’s servers. It does not include your name,
          email address, or the content of your recordings or notes.
        </p>
        <h3>Purchase Validation (RevenueCat)</h3>
        <p>
          We use RevenueCat to validate in-app purchases for Crescendo Pro. When
          you make a purchase, RevenueCat processes anonymous device and
          transaction data to verify your purchase with Apple or Google.
          RevenueCat does not receive your name, email, or payment details.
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
          identifiers
        </li>
        <li>
          We do not have access to your recordings, takes, notes, or any of your
          practice content
        </li>
        <li>We do not use location services</li>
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
        record video takes. These recordings are captured and stored entirely
        on your device. We never upload, transmit, or access your recordings.
        You can grant or revoke camera and microphone access at any time in
        your device settings.
      </p>
    ),
  },
  {
    id: "cloud-backup",
    title: "Cloud Backup (Crescendo Pro)",
    body: (
      <p>
        If you subscribe to Crescendo Pro and enable backup, Crescendo creates
        backups of your data and media in{" "}
        <strong>your own personal iCloud account</strong> (on iOS). This
        storage belongs to you — your backups are kept within your Apple
        account, and we have no access to them and cannot read their contents.
        Restoring an existing backup is always available, even without an
        active subscription, so you are never locked out of your own data.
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
        days and times you choose. These notifications are scheduled and
        delivered entirely on-device. No notification data is sent to external
        servers.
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
            purpose: "Analytics and error tracking",
            data: "Anonymous usage events, device info",
          },
          {
            service: "RevenueCat",
            purpose: "Purchase validation",
            data: "Anonymous transaction and device data",
          },
          {
            service: "Apple iCloud",
            purpose: "Optional backup (Crescendo Pro)",
            data: "Stored in your own iCloud account; not accessible to us",
          },
          {
            service: "YouTube / Google",
            purpose: "Embedded reference video playback",
            data: "Managed by Google when you play a video",
          },
          {
            service: "Apple App Store / Google Play",
            purpose: "Payment processing",
            data: "Managed by the platform",
          },
        ]}
      />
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
        Because your content stays on your device (and, if you enable backup,
        in your own iCloud account), it is protected by your device’s and your
        Apple account’s security. We recommend keeping your device and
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
      effective="June 8, 2026"
      sections={sections}
    />
  );
}
