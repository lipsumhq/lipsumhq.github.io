import type { Metadata } from "next";
import Link from "next/link";
import {
  LegalPage,
  legalHref,
  type LegalSection,
} from "@/components/legal/legal-page";
import { getApp } from "@/lib/apps";

const app = getApp("crescendo");

export const metadata: Metadata = {
  title: "Crescendo Terms of Service",
  description:
    "The terms for using Crescendo and Crescendo Pro, a practice journal for musicians.",
  alternates: { canonical: legalHref(app, "terms") },
};

const CONTACT = "jaycho1214@gmail.com";

const sections: LegalSection[] = [
  {
    id: "agreement",
    title: "Agreement",
    body: (
      <p>
        By downloading or using Crescendo (“the app”), you agree to these Terms
        of Service. If you do not agree, do not use the app. Crescendo is
        developed by Jaeyoung Cho.
      </p>
    ),
  },
  {
    id: "description-of-service",
    title: "Description of Service",
    body: (
      <p>
        Crescendo is a practice journal for musicians. It lets you organize the
        pieces you’re working on, record audio and video takes, write
        timestamped notes, attach YouTube reference videos, and track your
        performances and setlists. Crescendo is a{" "}
        <strong>local-first application</strong>: your content is stored on
        your own device, and we do not operate cloud servers that hold your
        recordings or notes.
      </p>
    ),
  },
  {
    id: "use-of-the-app",
    title: "Use of the App",
    body: (
      <>
        <p>
          You may use Crescendo for personal, non-commercial purposes. You agree
          not to:
        </p>
        <ul>
          <li>Reverse engineer, decompile, or disassemble the app</li>
          <li>
            Use the app for any unlawful purpose, or to infringe anyone’s rights
          </li>
          <li>
            Attempt to gain unauthorized access to any part of the app or its
            services
          </li>
        </ul>
        <p>
          You are responsible for your use of the app and for the content you
          create with it.
        </p>
      </>
    ),
  },
  {
    id: "your-content",
    title: "Your Content and Recordings",
    body: (
      <p>
        You retain full ownership of everything you create in Crescendo — your
        songs, takes, recordings, notes, performances, and setlists. Because
        Crescendo is local-first, this content stays on your device (and, if
        you enable backup, in your own iCloud account). We do not claim any
        license to your content and have no access to it. You are responsible
        for ensuring you have the right to record and store any material you
        capture.
      </p>
    ),
  },
  {
    id: "crescendo-pro",
    title: "Crescendo Pro, Subscriptions, and Purchases",
    body: (
      <>
        <p>
          Crescendo is free to use. <strong>Crescendo Pro</strong> unlocks
          additional features (such as cloud backup, studio recording quality,
          slow-down and A/B looping of your own takes, and unlimited
          performances) and is offered as:
        </p>
        <ul>
          <li>
            An <strong>auto-renewable monthly subscription</strong>
          </li>
          <li>
            An <strong>auto-renewable annual subscription</strong>
          </li>
          <li>
            A one-time <strong>lifetime</strong> purchase (non-consumable)
          </li>
        </ul>
        <p>The following terms apply to auto-renewable subscriptions:</p>
        <ul>
          <li>
            A <strong>free trial</strong> is offered to new subscribers where
            indicated at the point of purchase. If you begin a subscription that
            includes a free trial, any unused portion of the trial is forfeited
            when you purchase the subscription.
          </li>
          <li>
            Payment is charged to your App Store (or Google Play) account at
            confirmation of purchase.
          </li>
          <li>
            Your subscription <strong>automatically renews</strong> for the
            same period unless you cancel it at least 24 hours before the end of
            the current period. Your account is charged for renewal within 24
            hours prior to the end of the current period, at the price of the
            selected plan.
          </li>
          <li>
            You can <strong>manage or cancel</strong> your subscription at any
            time in your App Store or Google Play account settings. Canceling
            stops future renewals; it does not retroactively refund the current
            period.
          </li>
        </ul>
        <p>
          The <strong>lifetime</strong> purchase is a one-time, non-consumable
          purchase with no recurring billing. All purchases are processed by
          Apple’s App Store or Google Play Store and are subject to their terms
          and refund policies — we do not process payments or refunds directly.
          Purchase status is validated through RevenueCat as described in our
          Privacy Policy. We may change the features included in Crescendo Pro,
          or the price and availability of plans, on a going-forward basis.
        </p>
      </>
    ),
  },
  {
    id: "cloud-backup",
    title: "Cloud Backup (Crescendo Pro)",
    body: (
      <p>
        If you enable backup, Crescendo stores backups of your data and media in{" "}
        <strong>your own personal iCloud account</strong>. That storage belongs
        to you, and we cannot access or read its contents. Restoring an
        existing backup is always available, even without an active
        subscription, so you are never locked out of your own data. You are
        responsible for maintaining sufficient storage in your own account, and
        we are not responsible for backups that fail due to insufficient
        storage, account issues, or platform outages outside our control.
      </p>
    ),
  },
  {
    id: "third-party-content",
    title: "Third-Party Content (YouTube)",
    body: (
      <p>
        Crescendo lets you attach a YouTube reference video to a song, played
        through YouTube’s embedded player. Your use of embedded videos is
        subject to{" "}
        <a href="https://policies.google.com/privacy">
          Google’s Privacy Policy
        </a>{" "}
        and{" "}
        <a href="https://www.youtube.com/t/terms">
          YouTube’s Terms of Service
        </a>
        . We do not control, endorse, or take responsibility for third-party
        content.
      </p>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
    body: (
      <p>
        The app, including its design, code, and content, is the property of
        Jaeyoung Cho and is protected by applicable intellectual property laws.
        You may not copy, modify, distribute, or reverse-engineer any part of
        the app. This does not affect your ownership of the content you create
        with the app.
      </p>
    ),
  },
  {
    id: "data-and-privacy",
    title: "Data and Privacy",
    body: (
      <p>
        Your use of the app is also governed by our{" "}
        <Link href={legalHref(app, "privacy")}>Privacy Policy</Link>. Your
        content is stored locally on your device and, optionally, in your own
        iCloud account; we do not collect or store your practice content on our
        servers.
      </p>
    ),
  },
  {
    id: "disclaimer",
    title: "Disclaimer of Warranties",
    body: (
      <p>
        The app is provided “as is” and “as available” without warranties of
        any kind, express or implied. We do not guarantee that the app will be
        error-free, uninterrupted, or meet your specific requirements, or that
        recordings and backups will never be lost. You are responsible for
        keeping copies of recordings that are important to you.
      </p>
    ),
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of Liability",
    body: (
      <p>
        To the maximum extent permitted by law, Jaeyoung Cho shall not be liable
        for any indirect, incidental, special, or consequential damages —
        including loss of data or recordings — arising from your use of the
        app.
      </p>
    ),
  },
  {
    id: "termination",
    title: "Termination",
    body: (
      <p>
        We reserve the right to terminate or restrict your access to the app or
        its services at any time, without notice, for any reason, including
        violation of these Terms. You may stop using the app at any time.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to These Terms",
    body: (
      <p>
        We may update these Terms of Service from time to time. Changes will be
        reflected by updating the effective date above. Continued use of the
        app after changes constitutes acceptance of the updated terms.
      </p>
    ),
  },
  {
    id: "governing-law",
    title: "Governing Law",
    body: <p>These terms are governed by the laws of the Republic of Korea.</p>,
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        If you have questions about these Terms of Service, please contact us
        at <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.
      </p>
    ),
  },
];

export default function Page() {
  return (
    <LegalPage
      app={app}
      doc="terms"
      effective="June 8, 2026"
      sections={sections}
    />
  );
}
