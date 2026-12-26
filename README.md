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
pnpm build      # writes the static site to out/
```

Built with Next.js 16 and Tailwind CSS 4. `pnpm` is pinned in `package.json`.

## Deploy

Every push to `main` publishes the site. The workflow in
`.github/workflows/deploy.yml` lints, runs `pnpm build`, and deploys `out/` to
GitHub Pages. Progress shows in the repo's **Actions** tab.

The site is a static export (`output: "export"` in `next.config.ts`), because
GitHub Pages only serves files. So:

- Every page is rendered at build time. Nothing that needs a server works:
  API routes, server actions, `cookies()`/`headers()`, middleware, redirects.
- Images are not resized. Keep files in `assets/` at about 3× the size they're
  shown at.
- `cacheComponents` and `partialPrefetching` stay off. They don't support
  static export yet.

**Domain:** `lipsum.fun` is set as the custom domain in the repo's Settings →
Pages (with Actions deploys there's no `CNAME` file), and `lipsumhq.github.io`
and `www.lipsum.fun` redirect to it. DNS is on Cloudflare: four A and four AAAA
records on `lipsum.fun` pointing at GitHub Pages, and `www` as a CNAME to
`lipsumhq.github.io`. Keep them **DNS only** (grey cloud); with Cloudflare's
proxy on, GitHub can't issue or renew the HTTPS certificate. If the domain
changes, update `metadataBase` in `app/layout.tsx` too.

## Where things are

| Path                                 | What it is                                            |
| ------------------------------------ | ----------------------------------------------------- |
| `app/page.tsx`                       | The homepage: hero and apps                           |
| `app/apps/<app>/page.tsx`            | An app's own page (Crescendo has one)                 |
| `app/apps/<app>/legal/{privacy,terms}` | Each app's privacy policy and terms of service       |
| `lib/apps.ts`                        | The list of apps shown on the homepage                |
| `assets/apps/`                       | App icons                                             |
| `components/`                        | Logo mark, wordmark, header, app card, legal page, Crescendo's figures |
| `app/globals.css`                    | Colors (light and dark), motion, legal page text      |
| `app/icon.svg`                       | The favicon                                           |
| `brand/`                             | PNG exports of the logo, mark and app icons           |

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
URL on the App Store, as `https://lipsum.fun/apps/crescendo`. (`trailingSlash:
true` in `next.config.ts` emits `<route>/index.html`, so GitHub Pages serves
URLs with a trailing slash and redirects the slashless form to it.)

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
