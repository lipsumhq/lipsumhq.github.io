import type { Metadata } from "next";
import Link from "next/link";
import {
  LegalPage,
  legalHref,
  type LegalSection,
} from "@/components/legal/legal-page";
import { getApp, getEmail } from "@/lib/apps";

const app = getApp("crescendo");

export const metadata: Metadata = {
  title: "Crescendo Terms of Service",
  description:
    "The terms for using Crescendo, Crescendo Pro, and Crescendo Ultra, a practice journal for musicians.",
  alternates: { canonical: legalHref(app, "terms") },
};

const CONTACT = getEmail(app);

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
        performances and setlists. With Crescendo Ultra, it can also analyze
        a take and answer questions about it. Crescendo is a{" "}
        <strong>local-first application</strong>: your content is stored on
        your own device, and we do not operate cloud storage for your practice
        library or notes (see our{" "}
        <Link href={legalHref(app, "privacy")}>Privacy Policy</Link> for how
        optional AI feedback sharing works).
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
          <li>
            Automate, resell, or otherwise misuse recording analysis, or try to
            get around its allowance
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
        you enable backup, in your own iCloud account on iOS or Google Drive on
        Android). When you send a take or a question for analysis — or
        explicitly choose to share a specific take — you let us and our service
        providers process it to produce your feedback and, unless you turn off
        “Help improve AI feedback” in Settings (or when you choose to share an
        individual take), to evaluate and improve AI feedback quality via
        PostHog (LLM Analytics), as described in our{" "}
        <Link href={legalHref(app, "privacy")}>Privacy Policy</Link>; we claim
        no other license to your content. You are responsible for
        ensuring you have the right to record, store, and send for analysis
        any material you capture.
      </p>
    ),
  },
  {
    id: "memberships",
    title: "Memberships, Subscriptions, and Purchases",
    body: (
      <>
        <p>Crescendo is free to use. Two memberships add to it:</p>
        <ul>
          <li>
            <strong>Crescendo Pro</strong> unlocks additional features (such as
            cloud backup, studio recording quality, slow-down and A/B looping
            of your own takes, and unlimited performances). It is offered as an
            auto-renewable monthly or annual subscription.
          </li>
          <li>
            <strong>Crescendo Ultra</strong> includes everything in Pro, plus
            recording analysis and questions with a monthly allowance (see{" "}
            <a href="#recording-analysis">Recording Analysis</a>). It is offered
            as an auto-renewable monthly subscription.
          </li>
        </ul>
        <p>The following terms apply to auto-renewable subscriptions:</p>
        <ul>
          <li>
            Where a <strong>free trial</strong> is offered at the point of
            purchase, any unused portion of the trial is forfeited when you
            purchase the subscription.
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
          Earlier versions of Crescendo offered a one-time{" "}
          <strong>lifetime</strong> purchase of Crescendo Pro. It remains valid
          for Crescendo Pro, with no recurring billing.
        </p>
        <p>
          All purchases are processed by Apple’s App Store or Google Play Store
          and are subject to their terms and refund policies — we do not process
          payments or refunds directly. Purchase status is validated through
          RevenueCat as described in our Privacy Policy. We may change the
          features included in a membership, its allowance, or the price and
          availability of plans, on a going-forward basis.
        </p>
      </>
    ),
  },
  {
    id: "recording-analysis",
    title: "Recording Analysis (Crescendo Ultra)",
    body: (
      <>
        <p>
          Crescendo Ultra can analyze a take and answer your questions about
          it. Feedback is produced automatically by a third-party AI model from
          your recording. It can be incomplete or wrong, it is not a
          substitute for a qualified teacher, and it is not medical advice:
          if singing or playing causes pain or strain, stop and see a
          professional. Use your own judgment before acting on it.
        </p>
        <p>
          By sending a take or a question for analysis, you agree that its
          audio and the details listed in our{" "}
          <Link href={legalHref(app, "privacy")}>Privacy Policy</Link> are sent to
          that third-party AI model provider (OpenAI, via Cloudflare AI Gateway,
          with storage and model training disabled) to produce your feedback —
          and, unless you turn off “Help improve AI feedback” in Settings (or
          when you explicitly share a specific take), also to PostHog (LLM
          Analytics) to evaluate and improve AI feedback quality. Nothing is
          sent until you choose to analyze a take, ask a question, or share a
          take. On Android, you can report offensive or misleading feedback or
          answers directly inside the app (or email us on either platform).
        </p>
        <h3>Monthly Allowance</h3>
        <ul>
          <li>
            Each analysis and each question uses part of your monthly allowance,
            which the app shows as the percentage left. How much each one uses
            depends on the work it takes, such as the length of the take.
          </li>
          <li>
            The allowance renews each month on your subscription’s renewal day.
            Unused allowance does not carry over.
          </li>
          <li>
            An analysis or question uses allowance once it has been sent, even if
            you close or leave the app before the answer arrives.
          </li>
          <li>
            When the allowance runs out, analysis and questions pause until the
            next month, unless you have Extra.
          </li>
        </ul>
        <h3>Extra</h3>
        <ul>
          <li>
            <strong>Extra</strong> is a one-time (consumable) purchase that adds
            analysis allowance for Crescendo Ultra members.
          </li>
          <li>
            Extra is used only after the month’s allowance runs out. It does
            not expire or reset, and it stays with your Ultra subscription
            across reinstalls and new devices.
          </li>
          <li>
            Extra can be used only while you are a Crescendo Ultra member. If
            your membership ends, any Extra left stays with your subscription
            and can be used again if you resubscribe. Extra has no cash value
            and cannot be transferred.
          </li>
          <li>
            If a purchase of Extra is refunded, the Extra it added is removed,
            to the extent it has not been used.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "cloud-backup",
    title: "Cloud Backup (Crescendo Pro and Ultra)",
    body: (
      <p>
        If you enable backup, Crescendo stores backups of your data and media in{" "}
        <strong>your own personal iCloud account</strong> (on iOS) or{" "}
        <strong>your own Google Drive</strong> (on Android, in the app’s hidden{" "}
        <code>drive.appdata</code> folder). That storage belongs to you, and we
        cannot access or read its contents. Restoring an existing backup is
        always available, even without an active subscription, so you are never
        locked out of your own data. You are responsible for maintaining
        sufficient storage in your own account, and we are not responsible for
        backups that fail due to insufficient storage, account issues, or
        platform outages outside our control.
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
        iCloud or Google Drive account. A take or question you send for analysis
        passes through our server to OpenAI (which does not store it or use it
        for training) and is not stored in our server’s own database; when “Help
        improve AI feedback” is turned on — or when you explicitly share a
        specific take — the recording (or clip), context, and AI feedback are
        also sent to PostHog (LLM Analytics) to evaluate and improve AI feedback
        quality, as described in our{" "}
        <Link href={legalHref(app, "privacy")}>Privacy Policy</Link>.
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
        error-free, uninterrupted, or meet your specific requirements, that
        recording analysis will be available at all times or its feedback
        accurate, or that recordings and backups will never be lost. You are
        responsible for keeping copies of recordings that are important to you.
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
      effective="December 25, 2026"
      sections={sections}
    />
  );
}
