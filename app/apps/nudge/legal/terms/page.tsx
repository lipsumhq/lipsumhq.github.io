import type { Metadata } from "next";
import Link from "next/link";
import {
  LegalPage,
  legalHref,
  type LegalSection,
} from "@/components/legal/legal-page";
import { getApp, getEmail } from "@/lib/apps";

const app = getApp("nudge");

export const metadata: Metadata = {
  title: { absolute: "Nudge Terms of Service" },
  description:
    "The terms for using Nudge, the mobile companion for interactive plans from your AI assistant.",
  alternates: { canonical: legalHref(app, "terms") },
};

const CONTACT = getEmail(app);

const sections: LegalSection[] = [
  {
    id: "agreement",
    title: "Agreement",
    body: (
      <p>
        By downloading, accessing, or using Nudge (“the app” or “the service”),
        you agree to these Terms of Service. If you do not agree, do not use
        Nudge. Nudge is developed by Jaeyoung Cho (Lipsum).
      </p>
    ),
  },
  {
    id: "description-of-service",
    title: "Description of Service",
    body: (
      <p>
        Nudge turns plans from your connected AI assistants into interactive
        pages on your phone. Using the Model Context Protocol (MCP), Nudge
        provides an offline-capable mobile companion with two-way sync,
        checklists, tracked fields, session history, categories, and optional
        push notifications when a connected assistant creates or updates a plan.
      </p>
    ),
  },
  {
    id: "accounts-and-eligibility",
    title: "Accounts and Eligibility",
    body: (
      <p>
        You must be at least 13 years old (or the minimum age required in your
        country) to create a Nudge account. You sign in
        using Sign in with Apple or Sign in with Google. You are responsible for
        maintaining accurate account access, safeguarding your device and
        connected assistant accounts, and for activity that occurs under your
        account.
      </p>
    ),
  },
  {
    id: "connected-ai-assistants",
    title: "Connected AI Assistants and AI-Generated Plans",
    body: (
      <>
        <p>
          Nudge is a bring-your-own-assistant service. We do not run AI models
          on our servers or provide an AI assistant subscription. When you
          authorize an external assistant (such as Claude, ChatGPT, or Gemini)
          over OAuth, you direct Nudge to share, create, and update your plans,
          saved page data, progress, and tracked entries with that assistant
          according to your requests.
        </p>
        <p>
          Your use of any third-party AI assistant is governed by that
          provider’s own terms and privacy policy. AI-generated plans —
          including fitness, nutrition, wellness, study, travel, or health
          routines — may be incomplete, outdated, or inaccurate. They are{" "}
          <strong>not</strong> medical, fitness, financial, legal, or other
          professional advice. Always use your own judgment, and consult a
          qualified professional before starting or changing any health,
          exercise, or diet program.
        </p>
      </>
    ),
  },
  {
    id: "use-of-the-app",
    title: "Use of the App",
    body: (
      <>
        <p>
          You may use Nudge for personal, lawful purposes. You agree not to:
        </p>
        <ul>
          <li>Reverse engineer, decompile, or disassemble the app</li>
          <li>
            Use the app for any unlawful purpose or to infringe anyone’s rights
          </li>
          <li>
            Attempt to gain unauthorized access to any part of the app, API, MCP
            server, or another person’s account
          </li>
          <li>
            Attempt to bypass WebView sandboxing, Content Security Policy
            restrictions, or usage limits
          </li>
          <li>
            Scrape, overload, resell, or otherwise abuse the Nudge API or MCP
            service
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "your-content",
    title: "Your Content",
    body: (
      <p>
        You retain full ownership of your plans, notes, checklists, saved page
        data, categories, and logged entries. You grant us a limited,
        non-exclusive license solely to store, sync, render on your devices, and
        exchange your content with the devices and OAuth-authorized assistants
        you choose to connect. We claim no other rights to your content.
      </p>
    ),
  },
  {
    id: "plans-and-subscriptions",
    title: "Plans and Subscriptions",
    body: (
      <>
        <p>
          Nudge includes a free tier. Where optional paid subscriptions (such as
          Nudge Pro) are offered through the Apple App Store or Google Play, the
          following terms apply:
        </p>
        <ul>
          <li>
            Payment is charged to your Apple Account or Google Play account at
            confirmation of purchase.
          </li>
          <li>
            Where a <strong>free trial</strong> is offered, any unused portion
            of the trial is forfeited when you purchase a subscription.
          </li>
          <li>
            Subscriptions <strong>automatically renew</strong> for the same
            period unless you cancel at least 24 hours before the end of the
            current period. Your account is charged for renewal within 24 hours
            prior to the end of the current period at the selected plan’s price.
          </li>
          <li>
            You can manage or cancel your subscription at any time in your App
            Store or Google Play account settings. Canceling stops future
            renewals; it does not retroactively refund the current period.
          </li>
          <li>
            All App Store and Google Play payments and refunds are handled by
            Apple or Google under their respective store terms and refund
            policies.
          </li>
        </ul>
        <p>
          We may update features, pricing, or plan availability on a
          going-forward basis.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
    body: (
      <p>
        Nudge — including its design, software, visual assets, and trademarks —
        is the property of Jaeyoung Cho and is protected by applicable
        intellectual property laws. You may not copy, modify, or distribute any
        part of the app without permission. This does not affect your ownership
        of your own content.
      </p>
    ),
  },
  {
    id: "data-and-privacy",
    title: "Data and Privacy",
    body: (
      <p>
        Your use of Nudge is also governed by our{" "}
        <Link href={legalHref(app, "privacy")}>Privacy Policy</Link>, which
        explains what data we store, how syncing works, and how connected AI
        assistants access your plans over OAuth.
      </p>
    ),
  },
  {
    id: "disclaimer",
    title: "Disclaimer of Warranties",
    body: (
      <p>
        Nudge is provided “as is” and “as available” without warranties of any
        kind, express or implied. We do not guarantee that the app, sync, or MCP
        service will be uninterrupted or error-free, that push notifications or
        reminders will always be delivered (they depend on OS settings,
        permissions, and network availability), or that any AI-generated plan
        content will be accurate, safe, or suitable for your goals.
      </p>
    ),
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of Liability",
    body: (
      <p>
        To the maximum extent permitted by law, Jaeyoung Cho shall not be liable
        for any indirect, incidental, special, consequential, or punitive
        damages — including loss of data, personal injury, or reliance on
        AI-generated plans — arising from or related to your use of Nudge.
      </p>
    ),
  },
  {
    id: "termination",
    title: "Account Deletion and Termination",
    body: (
      <p>
        You may stop using Nudge and delete your account at any time in{" "}
        <strong>Nudge → More → Settings → Account → Delete account</strong>,
        which removes your data from our server and revokes connected
        assistants. We may suspend or terminate access to the service if you
        violate these Terms or abuse the API, MCP server, or other users’
        security.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to These Terms",
    body: (
      <p>
        We may update these Terms of Service from time to time. Changes will be
        reflected by updating the effective date above. Continued use of Nudge
        after changes take effect constitutes acceptance of the updated terms.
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
      effective="December 23, 2026"
      sections={sections}
    />
  );
}
