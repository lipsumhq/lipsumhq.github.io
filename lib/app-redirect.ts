import type { App } from "./apps";

export type Platform = "ios" | "android" | "other";

export type RedirectableApp = Pick<App, "slug" | "links" | "website" | "page">;

// Link-preview scrapers and crawlers sometimes include "Android" or "iPhone"
// in their User-Agent. Treating them as "other" routes them to the app's own
// website or page so messaging apps and search engines see its Open Graph card.
const BOT_PATTERN =
  /bot|crawler|spider|preview|facebookexternalhit|facebot|slackbot|discordbot|twitterbot|whatsapp|telegrambot|linkedinbot|kakaotalk-scrap|applebot|embedly|pinterest|outbrain|vkshare/i;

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
 * Extracts the numeric App Store ID (e.g. "6777970332") from an app's App Store
 * link so pages can render Apple's native Smart App Banner without duplicating IDs.
 */
export function getAppStoreId(app: Pick<App, "links">): string | undefined {
  const appStore = app.links.find((link) => link.store === "App Store");
  if (!appStore) return undefined;
  const match = appStore.href.match(/\/id(\d+)(?:[/?#]|$)/);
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

/**
 * Resolves the best redirect target for an app given the incoming request:
 * - iOS -> App Store link (if available)
 * - Android -> Google Play link (if available)
 * - Everyone else, or when the visitor's store isn't available -> external
 *   website, else the app's page on this site, else the site homepage.
 *
 * Incoming query parameters (such as UTM tags) are preserved on website/page
 * fallbacks without overwriting parameters already on the target URL.
 */
export function resolveAppRedirect(
  app: RedirectableApp,
  headers: Headers,
  requestUrl: Pick<URL, "origin" | "searchParams">,
): string {
  const platform = detectPlatform(headers);

  if (platform === "ios") {
    const appStore = app.links.find((link) => link.store === "App Store");
    if (appStore) return appStore.href;
  }

  if (platform === "android") {
    const googlePlay = app.links.find((link) => link.store === "Google Play");
    if (googlePlay) return googlePlay.href;
  }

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
