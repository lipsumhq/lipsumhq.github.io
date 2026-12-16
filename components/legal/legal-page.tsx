import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { App } from "@/lib/apps";

export type LegalDoc = "privacy" | "terms";

export type LegalSection = {
  /** Anchor id, e.g. "data-storage". */
  id: string;
  title: string;
  body: ReactNode;
};

export const LEGAL_TITLES: Record<LegalDoc, string> = {
  privacy: "Privacy Policy",
  terms: "Terms of Service",
};

export function legalHref(app: App, doc: LegalDoc) {
  return `/apps/${app.slug}/legal/${doc}`;
}

export function LegalPage({
  app,
  doc,
  effective,
  sections,
}: {
  app: App;
  doc: LegalDoc;
  /** As written in the document, e.g. "June 8, 2026". */
  effective: string;
  sections: LegalSection[];
}) {
  return (
    <article className="mx-auto max-w-6xl px-5 pt-14 pb-24 sm:px-8 sm:pt-20 sm:pb-32">
      <header>
        {/* Back to the app's own page, or to the list of apps. */}
        <Link
          href={app.page ?? "/#apps"}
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
          {LEGAL_TITLES[doc]}
        </h1>
        <p className="mt-4 text-muted">Effective {effective}</p>

        <nav aria-label={`${app.name} legal documents`} className="mt-8">
          <ul className="inline-flex rounded-full border border-line p-1">
            {(Object.keys(LEGAL_TITLES) as LegalDoc[]).map((d) => {
              const current = d === doc;
              return (
                <li key={d}>
                  <Link
                    href={legalHref(app, d)}
                    aria-current={current ? "page" : undefined}
                    className={`block rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      current ? "bg-fg text-bg" : "text-muted hover:text-fg"
                    }`}
                  >
                    {LEGAL_TITLES[d]}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </header>

      <div className="mt-12 border-t border-line pt-10 sm:mt-16 sm:pt-14 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
        <aside>
          {/* Phones: a folded list above the text. */}
          <details className="group rounded-3xl border border-line lg:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between rounded-3xl px-5 py-4 font-medium [&::-webkit-details-marker]:hidden">
              On this page
              <svg
                viewBox="0 0 16 16"
                className="size-4 text-muted transition-transform group-open:rotate-180"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="m4 6 4 4 4-4" />
              </svg>
            </summary>
            <Contents sections={sections} className="px-3 pb-4" />
          </details>

          {/* Wide screens: a list that stays beside the text. */}
          <nav
            aria-label="On this page"
            className="sticky top-10 hidden max-h-[calc(100dvh-5rem)] overflow-y-auto lg:block"
          >
            <p className="px-3 text-sm font-medium">On this page</p>
            <Contents sections={sections} className="mt-3" />
          </nav>
        </aside>

        <div className="mt-10 max-w-2xl lg:mt-0">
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

function Contents({
  sections,
  className,
}: {
  sections: LegalSection[];
  className?: string;
}) {
  return (
    <ol className={className}>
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
  );
}

/** The table of outside services in a privacy policy. */
export function ServicesTable({
  rows,
}: {
  rows: { service: string; purpose: string; data: string }[];
}) {
  return (
    <>
      {/* Phones: one stacked block per service. */}
      <ul className="divide-y divide-line rounded-3xl border border-line sm:hidden">
        {rows.map((r) => (
          <li key={r.service} className="!mt-0 !px-5 py-4 before:!hidden">
            <p className="font-medium text-fg">{r.service}</p>
            <dl className="mt-2 grid grid-cols-[5.5rem_1fr] gap-x-3 gap-y-1 text-[0.9375rem] leading-snug">
              <dt className="text-muted">Purpose</dt>
              <dd>{r.purpose}</dd>
              <dt className="text-muted">Data sent</dt>
              <dd>{r.data}</dd>
            </dl>
          </li>
        ))}
      </ul>

      {/* Wider screens: a table. */}
      <div className="hidden rounded-3xl border border-line sm:block">
        <table className="w-full text-left text-[0.9375rem] leading-snug">
          <thead>
            <tr className="text-sm text-muted">
              <th scope="col" className="px-5 pt-4 pb-3 font-normal">
                Service
              </th>
              <th scope="col" className="px-5 pt-4 pb-3 font-normal">
                Purpose
              </th>
              <th scope="col" className="px-5 pt-4 pb-3 font-normal">
                Data sent
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.service} className="border-t border-line align-top">
                <th scope="row" className="px-5 py-3.5 font-medium text-fg">
                  {r.service}
                </th>
                <td className="px-5 py-3.5">{r.purpose}</td>
                <td className="px-5 py-3.5">{r.data}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
