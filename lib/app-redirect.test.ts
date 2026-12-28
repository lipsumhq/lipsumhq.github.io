import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  detectPlatform,
  getAppStoreId,
  resolveAppRedirect,
  type RedirectableApp,
} from "./app-redirect.ts";

const ORIGIN = new URL("https://lipsum.fun/get/test");

const SELAH: RedirectableApp = {
  slug: "selah",
  links: [
    { store: "App Store", href: "https://apps.apple.com/app/id6758890087" },
    {
      store: "Google Play",
      href: "https://play.google.com/store/apps/details?id=kr.selah.selah",
    },
  ],
  website: "https://selah.kr",
};

const CRESCENDO: RedirectableApp = {
  slug: "crescendo",
  links: [
    { store: "App Store", href: "https://apps.apple.com/app/id6777970332" },
  ],
  page: "/apps/crescendo",
};

const NUDGE: RedirectableApp = {
  slug: "nudge",
  links: [],
  page: "/apps/nudge",
};

const UA_IPHONE =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.2 Mobile/15E148 Safari/604.1";
const UA_IPAD =
  "Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1";
const UA_ANDROID =
  "Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36";
const UA_MACOS =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const UA_WINDOWS_PHONE =
  "Mozilla/5.0 (Windows Phone 10.0; Android 6.0.1; Microsoft; Lumia 950) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/52.0.2743.116 Mobile Safari/537.36 Edge/15.14900";

function headersWith(init: Record<string, string>): Headers {
  return new Headers(init);
}

describe("detectPlatform", () => {
  it("detects iPhone and iPad user agents as ios", () => {
    assert.equal(detectPlatform(headersWith({ "user-agent": UA_IPHONE })), "ios");
    assert.equal(detectPlatform(headersWith({ "user-agent": UA_IPAD })), "ios");
  });

  it("detects Android user agents as android", () => {
    assert.equal(
      detectPlatform(headersWith({ "user-agent": UA_ANDROID })),
      "android",
    );
  });

  it("uses Sec-CH-UA-Platform client hints when present", () => {
    assert.equal(
      detectPlatform(headersWith({ "sec-ch-ua-platform": '"iOS"' })),
      "ios",
    );
    assert.equal(
      detectPlatform(headersWith({ "sec-ch-ua-platform": '"Android"' })),
      "android",
    );
    assert.equal(
      detectPlatform(headersWith({ "sec-ch-ua-platform": '"macOS"' })),
      "other",
    );
  });

  it("treats desktop, empty, and Windows Phone user agents as other", () => {
    assert.equal(
      detectPlatform(headersWith({ "user-agent": UA_MACOS })),
      "other",
    );
    assert.equal(detectPlatform(new Headers()), "other");
    assert.equal(
      detectPlatform(headersWith({ "user-agent": UA_WINDOWS_PHONE })),
      "other",
    );
  });

  it("treats link-preview crawlers and mobile bots as other so previews hit the website", () => {
    const bots = [
      "Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
      "WhatsApp/2.24.20 A (Android)",
      "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)",
      "Slackbot-LinkExpanding 1.0 (+https://api.slack.com/robots)",
      "Twitterbot/1.0",
      "Mozilla/5.0 (compatible; Discordbot/2.0; +https://discordapp.com)",
      "kakaotalk-scrap/1.0; +https://devtalk.kakao.com/t/scrap/33984",
    ];
    for (const ua of bots) {
      assert.equal(
        detectPlatform(headersWith({ "user-agent": ua })),
        "other",
        `Expected bot UA to resolve as "other": ${ua}`,
      );
    }
  });
});

describe("getAppStoreId", () => {
  it("extracts the numeric App Store ID from an App Store URL", () => {
    assert.equal(getAppStoreId(SELAH), "6758890087");
    assert.equal(getAppStoreId(CRESCENDO), "6777970332");
    assert.equal(
      getAppStoreId({
        links: [
          {
            store: "App Store",
            href: "https://apps.apple.com/us/app/crescendo/id6777970332?mt=8",
          },
        ],
      }),
      "6777970332",
    );
  });

  it("returns undefined when an app has no App Store link", () => {
    assert.equal(getAppStoreId(NUDGE), undefined);
  });
});

describe("resolveAppRedirect", () => {
  it("routes iOS to App Store and Android to Google Play when both exist", () => {
    assert.equal(
      resolveAppRedirect(SELAH, headersWith({ "user-agent": UA_IPHONE }), ORIGIN),
      "https://apps.apple.com/app/id6758890087",
    );
    assert.equal(
      resolveAppRedirect(
        SELAH,
        headersWith({ "user-agent": UA_ANDROID }),
        ORIGIN,
      ),
      "https://play.google.com/store/apps/details?id=kr.selah.selah",
    );
  });

  it("routes desktop and crawlers to the app external website when present", () => {
    assert.equal(
      resolveAppRedirect(SELAH, headersWith({ "user-agent": UA_MACOS }), ORIGIN),
      "https://selah.kr/",
    );
    assert.equal(
      resolveAppRedirect(
        SELAH,
        headersWith({ "user-agent": "Slackbot-LinkExpanding 1.0" }),
        ORIGIN,
      ),
      "https://selah.kr/",
    );
  });

  it("falls back to the app page when the visitor platform has no store link", () => {
    assert.equal(
      resolveAppRedirect(
        CRESCENDO,
        headersWith({ "user-agent": UA_IPHONE }),
        ORIGIN,
      ),
      "https://apps.apple.com/app/id6777970332",
    );
    assert.equal(
      resolveAppRedirect(
        CRESCENDO,
        headersWith({ "user-agent": UA_ANDROID }),
        ORIGIN,
      ),
      "https://lipsum.fun/apps/crescendo",
    );
    assert.equal(
      resolveAppRedirect(
        NUDGE,
        headersWith({ "user-agent": UA_IPHONE }),
        ORIGIN,
      ),
      "https://lipsum.fun/apps/nudge",
    );
    assert.equal(
      resolveAppRedirect(
        NUDGE,
        headersWith({ "user-agent": UA_ANDROID }),
        ORIGIN,
      ),
      "https://lipsum.fun/apps/nudge",
    );
  });

  it("falls back to the site homepage if an app has neither website nor page", () => {
    const bareApp: RedirectableApp = { slug: "bare", links: [] };
    assert.equal(
      resolveAppRedirect(
        bareApp,
        headersWith({ "user-agent": UA_MACOS }),
        ORIGIN,
      ),
      "https://lipsum.fun/",
    );
  });

  it("preserves query parameters on website/page fallbacks without mutating store URLs", () => {
    const withUtm = new URL(
      "https://lipsum.fun/get/crescendo?utm_source=qr&utm_campaign=launch",
    );
    assert.equal(
      resolveAppRedirect(
        CRESCENDO,
        headersWith({ "user-agent": UA_MACOS }),
        withUtm,
      ),
      "https://lipsum.fun/apps/crescendo?utm_source=qr&utm_campaign=launch",
    );
    assert.equal(
      resolveAppRedirect(
        SELAH,
        headersWith({ "user-agent": UA_MACOS }),
        withUtm,
      ),
      "https://selah.kr/?utm_source=qr&utm_campaign=launch",
    );
    assert.equal(
      resolveAppRedirect(
        CRESCENDO,
        headersWith({ "user-agent": UA_IPHONE }),
        withUtm,
      ),
      "https://apps.apple.com/app/id6777970332",
    );
  });

  it("resolves internal page fallbacks on go.lipsum.fun to https://lipsum.fun", () => {
    const goUrl = new URL("https://go.lipsum.fun/crescendo?utm_source=qr");
    assert.equal(
      resolveAppRedirect(
        CRESCENDO,
        headersWith({ host: "go.lipsum.fun", "user-agent": UA_MACOS }),
        goUrl,
      ),
      "https://lipsum.fun/apps/crescendo?utm_source=qr",
    );
    assert.equal(
      resolveAppRedirect(
        NUDGE,
        headersWith({
          "x-forwarded-host": "go.lipsum.fun",
          "user-agent": UA_ANDROID,
        }),
        new URL("https://go.lipsum.fun/nudge"),
      ),
      "https://lipsum.fun/apps/nudge",
    );
    assert.equal(
      resolveAppRedirect(
        { slug: "bare", links: [] },
        headersWith({ host: "go.lipsum.fun", "user-agent": UA_MACOS }),
        new URL("https://go.lipsum.fun/bare"),
      ),
      "https://lipsum.fun/",
    );
  });

  it("maps go.localhost to localhost during local development", () => {
    assert.equal(
      resolveAppRedirect(
        CRESCENDO,
        headersWith({ host: "go.localhost:3000", "user-agent": UA_MACOS }),
        new URL("http://go.localhost:3000/crescendo"),
      ),
      "http://localhost:3000/apps/crescendo",
    );
  });
});
