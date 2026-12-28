# Lipsum

The website for Lipsum, an independent studio that designs, builds, and
publishes apps. **Lips for the great I AM.**

Live at **https://lipsum.fun**.

## Develop

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

```bash
pnpm lint
pnpm test
pnpm build
```

Built with Next.js 16 and Tailwind CSS 4. `pnpm` is pinned in `package.json`.

## Deploy

The site is hosted on **Vercel** (auto-deployed on every push to `main`, with
preview deployments on pull requests). GitHub Actions in
`.github/workflows/ci.yml` runs `pnpm lint`, `pnpm test`, and `pnpm build` on
every push and PR.

**Domain:** `lipsum.fun`, `www.lipsum.fun` (redirecting to `lipsum.fun`), and
`go.lipsum.fun` (smart download redirect subdomain) are configured in the
Vercel project's Domains settings. DNS is on Cloudflare; keep the records **DNS
only** (grey cloud) so Vercel manages TLS certificates directly. If the domain
changes, update `metadataBase` in `app/layout.tsx` too.

## Where things are

| Path                                 | What it is                                            |
| ------------------------------------ | ----------------------------------------------------- |
| `app/page.tsx`                       | The homepage: hero and apps                           |
| `app/apps/<app>/page.tsx`            | An app's own page (Crescendo and Nudge have one)      |
| `app/apps/<app>/legal/{privacy,terms}` | Each app's privacy policy and terms of service       |
| `app/get/[slug]/route.ts`            | Smart download redirect handler (`go.lipsum.fun/<app>`) |
| `lib/apps.ts`                        | The list of apps shown on the homepage                |
| `lib/app-redirect.ts`                | Platform detection and redirect target resolution     |
| `assets/apps/`                       | App icons                                             |
| `components/`                        | Logo mark, wordmark, header, app card, legal page, Crescendo's figures |
| `app/globals.css`                    | Colors (light and dark), motion, legal page text      |
| `app/icon.svg`                       | The favicon                                           |
| `brand/`                             | PNG exports of the logo, mark and app icons           |

### Smart download links (`go.lipsum.fun/<app>`)

Every app in `lib/apps.ts` automatically gets a shareable redirect link at
`https://go.lipsum.fun/<slug>` (for example `https://go.lipsum.fun/selah`,
`https://go.lipsum.fun/crescendo`, `https://go.lipsum.fun/nudge`). Locally,
test with `http://go.localhost:3000/<slug>` (or `http://localhost:3000/get/<slug>`):

- **iPhone / iPad** → HTTP 302 to the app's App Store link (when present).
- **Android** → HTTP 302 to the app's Google Play link (when present).
- **Desktop, link-preview crawlers, or unavailable stores** → HTTP 302 to the
  app's external `website`, else its `page` on `https://lipsum.fun`, else
  `https://lipsum.fun/`, keeping any incoming query parameters (such as UTM tags).

App pages with an App Store link also emit Apple's native Smart App Banner
(`<meta name="apple-itunes-app">`) automatically from `lib/apps.ts`.

### Add an app

1. Add a square icon to `assets/apps/` (192px is plenty).
2. Add an entry to `apps` in `lib/apps.ts`: name, a one-line description, the
   icon, store links, and an optional website. With no store links the card
   says "Coming soon".

The grid works for any number of apps. With an odd number, the first app gets
the full-width card, so order matters a little.

### An app's own page

Crescendo's is `app/apps/crescendo/page.tsx`: what the app does, how to get
help, and links to its legal pages. It is Crescendo's Support URL and Marketing
URL on the App Store, as `https://lipsum.fun/apps/crescendo`.

Set `page` on the app in `lib/apps.ts` and the homepage card and the legal
pages link to it. `email` is the address the app's pages give for help.

### Add an app's legal pages

Copy `app/apps/crescendo/legal/` to `app/apps/<slug>/legal/` and replace the
sections. `components/legal/legal-page.tsx` provides the layout: the
privacy/terms switch, numbered sections and the "On this page" list.

## Brand

- **Colors:** near-black `#0B0B0B` and white `#FFFFFF`, plus grays for
  secondary text and hairlines. No gradients, stock photos or clip art. Light
  and dark mode follow the visitor's system setting.
- **Type:** Outfit for everything.
- **Wordmark:** "Lip" in Outfit ExtraLight (200) and "sum" in Medium (500),
  letter spacing -3%. Never change the split. "Sum" is Latin for "I am", and
  the weight on it is the meaning of the name.
- **Logo mark:** a sound wave of rounded bars with a dot at each end. The
  geometry in `components/logo-mark.tsx` is the official SVG; never move or
  resize its shapes.
- **Shapes:** rounded corners and pills, echoing the bars.
- **Motion:** subtle, and none at all for visitors who ask for reduced motion.
- **App pages:** an app's own page may wear that app's colors and set its
  titles in the app's typeface, as Crescendo's does (see "Crescendo" in
  `app/globals.css`). The layout, body type, shapes and voice stay Lipsum's.
- **Voice:** a warm, plain, neutral studio voice ("Lipsum…"). Joyful, never
  salesy. Faith is stated honestly and briefly, without preaching.
