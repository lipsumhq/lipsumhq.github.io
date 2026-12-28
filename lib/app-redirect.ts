import type { App, Store } from "./apps";

export type Platform = "ios" | "android" | "other";

export type RedirectableApp = Pick<App, "slug" | "links" | "website" | "page">;

export type HandoffDecision = {
  kind: "handoff";
  platform: "ios" | "android";
  store: Store;
  storeHref: string;
  websiteHref: string;
};

export type RedirectDecision =
  | {
      kind: "redirect";
      destination: string;
    }
  | HandoffDecision;

export type HandoffAppInfo = {
  name: string;
  description: string;
  iconSrc: string;
  websiteHost?: string;
};

// Link-preview scrapers and crawlers sometimes include "Android" or "iPhone"
// in their User-Agent. Treating them as "other" routes them to the app's own
// website or page so messaging apps and search engines see its Open Graph card.
const BOT_PATTERN =
  /bot|crawler|spider|preview|facebookexternalhit|facebot|slackbot|discordbot|twitterbot|whatsapp|telegrambot|linkedinbot|kakaotalk-scrap|applebot|embedly|pinterest|outbrain|vkshare/i;

// Embedded in-app browsers (especially Instagram/Meta WKWebView on iOS) reject
// server-side 302 redirect chains into Apple's `itms-appss://` App Store handoff
// and show a generic load error. Detecting them lets us serve a clean 200 HTML
// handoff screen with a direct user-tap store button instead.
const IN_APP_BROWSER_PATTERN =
  /Instagram|FBAN|FBAV|FB_IAB|FBIOS|Barcelona|BytedanceWebview|musical_ly|TikTok|KAKAOTALK|Line\/|MicroMessenger|Snapchat|LinkedInApp|NAVER\(inapp/i;

/**
 * Identifies whether a request comes from iOS/iPadOS, Android, or anything else
 * (desktop browsers, unsupported mobile OSes, and link-preview crawlers).
 */
export function detectPlatform(headers: Headers): Platform {
  const ua = headers.get("user-agent") ?? "";
  if (BOT_PATTERN.test(ua)) return "other";

  const chPlatform = (headers.get("sec-ch-ua-platform") ?? "")
    .replaceAll('"', "")
    .trim()
    .toLowerCase();
  if (chPlatform === "ios") return "ios";
  if (chPlatform === "android") return "android";

  if (/windows phone/i.test(ua)) return "other";
  if (/iphone|ipad|ipod/i.test(ua)) return "ios";
  if (/android/i.test(ua)) return "android";

  return "other";
}

/**
 * Returns true when the request originates from a social/messaging in-app
 * WebView (Instagram, Facebook, Threads, TikTok, KakaoTalk, LINE, etc.).
 */
export function isInAppBrowser(headers: Headers): boolean {
  const ua = headers.get("user-agent") ?? "";
  if (BOT_PATTERN.test(ua)) return false;
  return IN_APP_BROWSER_PATTERN.test(ua);
}

/**
 * Extracts the numeric App Store ID (e.g. "6777970332") from an App Store URL
 * or an app entry so pages can render Apple's native Smart App Banner without
 * duplicating IDs.
 */
export function getAppStoreId(app: Pick<App, "links">): string | undefined {
  const appStore = app.links.find((link) => link.store === "App Store");
  if (!appStore) return undefined;
  return extractAppStoreId(appStore.href);
}

function extractAppStoreId(href: string): string | undefined {
  const match = href.match(/\/id(\d+)(?:[/?#]|$)/);
  return match?.[1];
}

const SITE_ORIGIN = "https://lipsum.fun";
const GO_HOST = "go.lipsum.fun";

function resolveSiteOrigin(
  headers: Headers,
  requestUrl: Pick<URL, "origin">,
): string {
  const rawHost = (
    headers.get("x-forwarded-host") ??
    headers.get("host") ??
    new URL(requestUrl.origin).host
  )
    .split(",")[0]
    .trim()
    .toLowerCase();

  const [hostname, port] = rawHost.split(":");
  if (hostname === GO_HOST) return SITE_ORIGIN;
  if (hostname === "go.localhost") {
    const proto = new URL(requestUrl.origin).protocol;
    return `${proto}//localhost${port ? `:${port}` : ""}`;
  }
  return requestUrl.origin;
}

function resolveFallbackUrl(
  app: RedirectableApp,
  headers: Headers,
  requestUrl: Pick<URL, "origin" | "searchParams">,
): string {
  const fallback = app.website
    ? new URL(app.website)
    : new URL(app.page ?? "/", resolveSiteOrigin(headers, requestUrl));

  const existingKeys = new Set(fallback.searchParams.keys());
  for (const [key, value] of requestUrl.searchParams) {
    if (!existingKeys.has(key)) {
      fallback.searchParams.append(key, value);
    }
  }

  return fallback.toString();
}

/**
 * Resolves how `/get/[slug]` (and `go.lipsum.fun/[slug]`) should respond:
 * - Normal browsers on iOS/Android with an eligible store link -> 302 to store
 * - In-app WebViews (Instagram, Facebook, TikTok, etc.) with an eligible store
 *   link -> 200 HTML handoff card so the WebView doesn't crash on `itms-appss://`
 * - Desktop, crawlers, or platforms without a store link yet -> 302 to website/page
 */
export function resolveAppAction(
  app: RedirectableApp,
  headers: Headers,
  requestUrl: Pick<URL, "origin" | "searchParams">,
): RedirectDecision {
  const platform = detectPlatform(headers);
  const websiteHref = resolveFallbackUrl(app, headers, requestUrl);

  const storeLink =
    platform === "ios"
      ? app.links.find((link) => link.store === "App Store")
      : platform === "android"
        ? app.links.find((link) => link.store === "Google Play")
        : undefined;

  if (storeLink && (platform === "ios" || platform === "android")) {
    if (isInAppBrowser(headers)) {
      return {
        kind: "handoff",
        platform,
        store: storeLink.store,
        storeHref: storeLink.href,
        websiteHref,
      };
    }
    return { kind: "redirect", destination: storeLink.href };
  }

  return { kind: "redirect", destination: websiteHref };
}

/**
 * Resolves the target URL directly (ignoring in-app browser interstitial mode).
 */
export function resolveAppRedirect(
  app: RedirectableApp,
  headers: Headers,
  requestUrl: Pick<URL, "origin" | "searchParams">,
): string {
  const action = resolveAppAction(app, headers, requestUrl);
  return action.kind === "handoff" ? action.storeHref : action.destination;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/**
 * Renders a self-contained, zero-script Lipsum handoff page for in-app browsers
 * so tapping the store CTA provides a native user gesture and tapping
 * "Open in browser" re-opens `go.lipsum.fun/<slug>` in Safari/Chrome for an
 * automatic store jump.
 */
export function renderHandoffHtml(
  app: HandoffAppInfo,
  decision: HandoffDecision,
): string {
  const name = escapeHtml(app.name);
  const description = escapeHtml(app.description);
  const iconSrc = escapeHtml(app.iconSrc);
  const storeHref = escapeHtml(decision.storeHref);
  const websiteHref = escapeHtml(decision.websiteHref);
  const isIos = decision.platform === "ios";
  const ctaLabel = isIos
    ? "Download on the App Store"
    : "Get it on Google Play";
  const secondaryLabel = app.websiteHost
    ? `Visit ${escapeHtml(app.websiteHost)}`
    : "View app details";
  const storeName = isIos ? "the App Store" : "Google Play";
  const appStoreId = isIos ? extractAppStoreId(decision.storeHref) : undefined;
  const itunesMeta = appStoreId
    ? `<meta name="apple-itunes-app" content="app-id=${escapeHtml(appStoreId)}">`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta name="color-scheme" content="light dark">
${itunesMeta}
<title>${name} — Lipsum</title>
<style>
:root{--bg:#fff;--fg:#0b0b0b;--muted:#5f5f5f;--line:#e8e8e8;--raise:#f5f5f5}
@media (prefers-color-scheme:dark){:root{--bg:#0b0b0b;--fg:#fff;--muted:#a3a3a3;--line:#242424;--raise:#151515}}
*{box-sizing:border-box;margin:0;padding:0}
html,body{min-height:100dvh;background:var(--bg);color:var(--fg);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;-webkit-font-smoothing:antialiased}
body{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:32px 24px;text-align:center}
main{width:100%;max-width:340px;display:flex;flex-direction:column;align-items:center}
.icon{width:84px;height:84px;border-radius:22.5%;object-fit:cover;outline:1px solid color-mix(in oklab,var(--fg) 12%,transparent);outline-offset:-1px}
h1{margin-top:20px;font-size:28px;line-height:1.15;font-weight:600;letter-spacing:-.025em}
.desc{margin-top:10px;font-size:16px;line-height:1.5;color:var(--muted);text-wrap:balance}
.actions{margin-top:28px;width:100%;display:flex;flex-direction:column;gap:10px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;width:100%;height:52px;padding:0 22px;border-radius:9999px;font-size:16px;font-weight:500;text-decoration:none;transition:opacity .15s,background-color .15s}
.btn-primary{background:var(--fg);color:var(--bg)}
.btn-primary:active{opacity:.75}
.btn-secondary{height:48px;border:1px solid var(--line);color:var(--fg);font-size:15px}
.btn-secondary:active{background:var(--raise)}
.hint{margin-top:20px;font-size:13px;line-height:1.5;color:var(--muted);text-wrap:balance}
.hint strong{color:var(--fg);font-weight:500}
footer{margin-top:36px;font-size:14px;letter-spacing:-.03em;color:var(--muted)}
footer a{color:inherit;text-decoration:none}
footer .lip{font-weight:300;color:var(--fg)}
footer .sum{font-weight:600;color:var(--fg)}
</style>
</head>
<body>
<main>
<img class="icon" src="${iconSrc}" alt="${name} app icon" width="84" height="84">
<h1>${name}</h1>
<p class="desc">${description}</p>
<div class="actions">
<a class="btn btn-primary" href="${storeHref}">${ctaLabel}<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5"/></svg></a>
<a class="btn btn-secondary" href="${websiteHref}">${secondaryLabel}<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg></a>
</div>
<p class="hint">Tap <strong>⋯</strong> and choose <strong>Open in browser</strong> if ${storeName} doesn’t open.</p>
</main>
<footer><a href="${SITE_ORIGIN}"><span class="lip">Lip</span><span class="sum">sum</span></a></footer>
</body>
</html>`;
}
