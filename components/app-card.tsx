import Image from "next/image";
import Link from "next/link";
import type { App } from "@/lib/apps";

/*
 * The card lays itself out by its own width, not the screen's, so it must sit
 * in an `@container`. Narrow: icon on top, words below. From 34rem wide: icon
 * to the left, words beside it. Either way the links stay on the bottom edge,
 * so a row of cards lines up whatever the length of each description.
 */
export function AppCard({ app }: { app: App }) {
  return (
    <article className="grid h-full grid-cols-[auto_1fr] grid-rows-[auto_auto_1fr] rounded-[2rem] border border-line p-6 transition-colors duration-300 hover:border-fg/25 @[22rem]:p-7 @[34rem]:grid-cols-[auto_1fr_auto] @[34rem]:grid-rows-[auto_1fr] @[34rem]:gap-x-7 @[34rem]:p-8">
      <Image
        src={app.icon}
        alt={`${app.name} app icon`}
        width={64}
        height={64}
        className="size-16 rounded-[22.5%] outline outline-1 -outline-offset-1 outline-line @[34rem]:row-span-2"
      />
      {/* The corner holds one link: the app's page here, or else its site. */}
      {app.page ? (
        <Link href={app.page} className={CORNER_LINK}>
          About<span className="sr-only"> {app.name}</span>
          <ArrowRight />
        </Link>
      ) : (
        app.website && (
          <a href={app.website} className={CORNER_LINK}>
            <span className="sr-only">{app.name} website: </span>
            {new URL(app.website).host}
            <ArrowUpRight />
          </a>
        )
      )}
      <h3 className="col-span-2 mt-6 text-2xl leading-tight font-medium tracking-[-0.02em] @[34rem]:mt-0.5 @[34rem]:[grid-area:1/2]">
        {app.name}
      </h3>
      <div className="col-span-2 flex flex-col @[34rem]:[grid-area:2/2/3/4]">
        <p className="mt-2 max-w-[30rem] text-pretty text-[1.0625rem] leading-relaxed text-muted">
          {app.description}
        </p>
        <div className="mt-auto flex flex-wrap gap-2 pt-7">
          {app.links.length > 0 ? (
            app.links.map((link) => (
              <a
                key={link.store}
                href={link.href}
                className="group inline-flex h-10 items-center gap-1.5 rounded-full border border-line px-4 text-sm font-medium transition-colors hover:border-fg hover:bg-fg hover:text-bg active:border-fg active:bg-fg active:text-bg @[19rem]:pr-3.5"
              >
                <span className="sr-only">{app.name} on </span>
                {link.store}
                {/* Two stores still share a line on the narrowest phones. */}
                <ArrowUpRight className="hidden @[19rem]:block" />
              </a>
            ))
          ) : (
            <span className="inline-flex h-10 items-center gap-2 rounded-full bg-raise px-4 text-sm text-muted">
              {/* A dot from the logo mark, standing in for "not yet". */}
              <span
                aria-hidden
                className="size-1.5 rounded-full bg-current opacity-60"
              />
              Coming soon
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

const CORNER_LINK =
  "group -mt-1.5 -mr-2 inline-flex h-9 items-center gap-1 self-start justify-self-end rounded-full px-3 text-sm text-muted transition-colors hover:bg-raise hover:text-fg active:bg-raise active:text-fg @[34rem]:-mt-0.5 @[34rem]:[grid-area:1/3]";

/** Leans a little further out while its link (a `group`) is hovered. */
function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={`size-3.5 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-px motion-safe:group-hover:-translate-y-px ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M5 11 11 5M6 5h5v5" />
    </svg>
  );
}

/** The same, for a link that stays on this site. */
function ArrowRight() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="size-3.5 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}
