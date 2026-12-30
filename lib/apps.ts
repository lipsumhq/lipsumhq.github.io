import type { StaticImageData } from "next/image";
import selahIcon from "@/assets/apps/selah.png";
import crescendoIcon from "@/assets/apps/crescendo.jpg";
import nudgeIcon from "@/assets/apps/nudge.png";

export type Store = "App Store" | "Google Play";

export type App = {
  /** Used in URLs, e.g. /apps/crescendo/legal/privacy. */
  slug: string;
  name: string;
  /** One line, plain words: what it helps someone do. */
  description: string;
  /** Square icon, at least 192px. It is shown with the iOS corner radius. */
  icon: StaticImageData;
  /** No links yet means the card shows "Coming soon". */
  links: { store: Store; href: string }[];
  /** The app's own site, if it has one. */
  website?: string;
  /**
   * The app's own page on this site, if it has one, e.g. "/apps/crescendo".
   * The card links to it in the corner where `website` would go.
   */
  page?: string;
  /** Where people write for help. */
  email?: string;
};

// Add a new app by adding an entry. The grid suits one app or a dozen.
// Order matters a little: with an odd number of apps, the first one gets the
// full-width card.
export const apps: App[] = [
  {
    slug: "selah",
    name: "Selah",
    description:
      "Read Scripture like a book, follow reading plans, and reflect on verses with friends.",
    icon: selahIcon,
    links: [
      { store: "App Store", href: "https://apps.apple.com/app/id6758890087" },
      {
        store: "Google Play",
        href: "https://play.google.com/store/apps/details?id=kr.selah.selah",
      },
    ],
    website: "https://selah.kr",
  },
  {
    slug: "crescendo",
    name: "Crescendo",
    description:
      "A practice journal for musicians. Record take after take, and hear yourself grow.",
    icon: crescendoIcon,
    links: [
      { store: "App Store", href: "https://apps.apple.com/app/id6777970332" },
    ],
    page: "/apps/crescendo",
    email: "support@lipsum.fun",
  },
  {
    slug: "nudge",
    name: "Nudge",
    description:
      "Ask your AI assistant for a plan. It arrives with its own cover, ready to tick off.",
    icon: nudgeIcon,
    links: [
      {
        store: "App Store",
        href: "https://apps.apple.com/us/app/nudge-plans-from-your-ai/id6762180649",
      },
      {
        store: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.jaeyoungcho.nudge",
      },
    ],
    page: "/apps/nudge",
    email: "support@lipsum.fun",
  },
];

export function findApp(slug: string): App | undefined {
  const normalized = slug.toLowerCase();
  return apps.find((a) => a.slug === normalized);
}

export function getApp(slug: string): App {
  const app = findApp(slug);
  if (!app) throw new Error(`No app with slug "${slug}"`);
  return app;
}

/** The address an app's pages give for help. Throws if the app has none. */
export function getEmail(app: App): string {
  if (!app.email) throw new Error(`${app.name} has no email`);
  return app.email;
}
