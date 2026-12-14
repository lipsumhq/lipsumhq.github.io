import type { StaticImageData } from "next/image";
import selahIcon from "@/assets/apps/selah.png";
import crescendoIcon from "@/assets/apps/crescendo.png";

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
    // [App Store link] and [Google Play link] go here once Crescendo is live.
    links: [],
  },
];

export function getApp(slug: string): App {
  const app = apps.find((a) => a.slug === slug);
  if (!app) throw new Error(`No app with slug "${slug}"`);
  return app;
}
