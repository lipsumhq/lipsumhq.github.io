import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  detectPlatform,
  getAppStoreId,
  isInAppBrowser,
  renderHandoffHtml,
  resolveAppAction,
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
};

const COMING_SOON: RedirectableApp = {
  slug: "upcoming",
  links: [],
  page: "/apps/upcoming",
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
const UA_IG_IOS =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/22C152 Instagram 360.0.0.29.104 (iPhone16,2; iOS 18_2; en_US; en; scale=3.00; 1290x2796; 672581242)";
const UA_IG_ANDROID =
  "Mozilla/5.0 (Linux; Android 15; Pixel 9 Build/AP3A.241005.015; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/131.0.6778.135 Mobile Safari/537.36 Instagram 360.0.0.52.192 Android (35/15; 420dpi; 1080x2424; Google; Pixel 9; tokay; tokay; en_US; 672581242)";
const UA_FB_IOS =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/22C152 [FBAN/FBIOS;FBAV/490.0.0.45.107;FBBV/672581242]";
const UA_TIKTOK_IOS =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/22C152 BytedanceWebview/d8a21c6";
const UA_KAKAO_IOS =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/22C152 KAKAOTALK 11.2.0";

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
    assert.equal(getAppStoreId(NUDGE), "6762180649");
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
    assert.equal(getAppStoreId(COMING_SOON), undefined);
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
    assert.equal(
      resolveAppRedirect(NUDGE, headersWith({ "user-agent": UA_IPHONE }), ORIGIN),
      "https://apps.apple.com/us/app/nudge-plans-from-your-ai/id6762180649",
    );
    assert.equal(
      resolveAppRedirect(
        NUDGE,
        headersWith({ "user-agent": UA_ANDROID }),
        ORIGIN,
      ),
      "https://play.google.com/store/apps/details?id=com.jaeyoungcho.nudge",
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
        COMING_SOON,
        headersWith({ "user-agent": UA_IPHONE }),
        ORIGIN,
      ),
      "https://lipsum.fun/apps/upcoming",
    );
    assert.equal(
      resolveAppRedirect(
        COMING_SOON,
        headersWith({ "user-agent": UA_ANDROID }),
        ORIGIN,
      ),
      "https://lipsum.fun/apps/upcoming",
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
          "user-agent": UA_MACOS,
        }),
        new URL("https://go.lipsum.fun/nudge"),
      ),
      "https://lipsum.fun/apps/nudge",
    );
    assert.equal(
      resolveAppRedirect(
        COMING_SOON,
        headersWith({
          "x-forwarded-host": "go.lipsum.fun",
          "user-agent": UA_ANDROID,
        }),
        new URL("https://go.lipsum.fun/upcoming"),
      ),
      "https://lipsum.fun/apps/upcoming",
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

describe("isInAppBrowser", () => {
  it("detects Instagram, Facebook, TikTok, and KakaoTalk in-app browsers", () => {
    for (const ua of [
      UA_IG_IOS,
      UA_IG_ANDROID,
      UA_FB_IOS,
      UA_TIKTOK_IOS,
      UA_KAKAO_IOS,
    ]) {
      assert.equal(isInAppBrowser(headersWith({ "user-agent": ua })), true, ua);
    }
  });

  it("returns false for regular Safari, Chrome, desktop, and crawlers", () => {
    for (const ua of [
      UA_IPHONE,
      UA_IPAD,
      UA_ANDROID,
      UA_MACOS,
      "kakaotalk-scrap/1.0; +https://devtalk.kakao.com/t/scrap/33984",
      "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)",
    ]) {
      assert.equal(
        isInAppBrowser(headersWith({ "user-agent": ua })),
        false,
        ua,
      );
    }
  });
});

describe("resolveAppAction", () => {
  it("returns a handoff page for Instagram iOS when an App Store link exists", () => {
    const action = resolveAppAction(
      CRESCENDO,
      headersWith({ host: "go.lipsum.fun", "user-agent": UA_IG_IOS }),
      new URL("https://go.lipsum.fun/crescendo"),
    );
    assert.deepEqual(action, {
      kind: "handoff",
      platform: "ios",
      store: "App Store",
      storeHref: "https://apps.apple.com/app/id6777970332",
      websiteHref: "https://lipsum.fun/apps/crescendo",
    });
  });

  it("returns a handoff page for Instagram Android when Google Play exists", () => {
    const action = resolveAppAction(
      SELAH,
      headersWith({ host: "go.lipsum.fun", "user-agent": UA_IG_ANDROID }),
      new URL("https://go.lipsum.fun/selah"),
    );
    assert.deepEqual(action, {
      kind: "handoff",
      platform: "android",
      store: "Google Play",
      storeHref: "https://play.google.com/store/apps/details?id=kr.selah.selah",
      websiteHref: "https://selah.kr/",
    });
  });

  it("still redirects Instagram Android to the app page when Android store is unavailable", () => {
    const action = resolveAppAction(
      CRESCENDO,
      headersWith({ host: "go.lipsum.fun", "user-agent": UA_IG_ANDROID }),
      new URL("https://go.lipsum.fun/crescendo"),
    );
    assert.deepEqual(action, {
      kind: "redirect",
      destination: "https://lipsum.fun/apps/crescendo",
    });
  });

  it("keeps direct 302 redirect for regular Safari iOS", () => {
    const action = resolveAppAction(
      CRESCENDO,
      headersWith({ host: "go.lipsum.fun", "user-agent": UA_IPHONE }),
      new URL("https://go.lipsum.fun/crescendo"),
    );
    assert.deepEqual(action, {
      kind: "redirect",
      destination: "https://apps.apple.com/app/id6777970332",
    });
  });

  it("routes go.lipsum.fun/nudge to App Store / Google Play on mobile browsers and handoff in in-app browsers", () => {
    assert.deepEqual(
      resolveAppAction(
        NUDGE,
        headersWith({ host: "go.lipsum.fun", "user-agent": UA_IPHONE }),
        new URL("https://go.lipsum.fun/nudge"),
      ),
      {
        kind: "redirect",
        destination:
          "https://apps.apple.com/us/app/nudge-plans-from-your-ai/id6762180649",
      },
    );
    assert.deepEqual(
      resolveAppAction(
        NUDGE,
        headersWith({ host: "go.lipsum.fun", "user-agent": UA_ANDROID }),
        new URL("https://go.lipsum.fun/nudge"),
      ),
      {
        kind: "redirect",
        destination:
          "https://play.google.com/store/apps/details?id=com.jaeyoungcho.nudge",
      },
    );
    assert.deepEqual(
      resolveAppAction(
        NUDGE,
        headersWith({ host: "go.lipsum.fun", "user-agent": UA_IG_IOS }),
        new URL("https://go.lipsum.fun/nudge"),
      ),
      {
        kind: "handoff",
        platform: "ios",
        store: "App Store",
        storeHref:
          "https://apps.apple.com/us/app/nudge-plans-from-your-ai/id6762180649",
        websiteHref: "https://lipsum.fun/apps/nudge",
      },
    );
    assert.deepEqual(
      resolveAppAction(
        NUDGE,
        headersWith({ host: "go.lipsum.fun", "user-agent": UA_IG_ANDROID }),
        new URL("https://go.lipsum.fun/nudge"),
      ),
      {
        kind: "handoff",
        platform: "android",
        store: "Google Play",
        storeHref:
          "https://play.google.com/store/apps/details?id=com.jaeyoungcho.nudge",
        websiteHref: "https://lipsum.fun/apps/nudge",
      },
    );
  });
});

describe("renderHandoffHtml", () => {
  it("renders store CTA, website link, smart banner meta, and escaped content without target=_blank", () => {
    const html = renderHandoffHtml(
      {
        name: 'Crescendo & "Friends"',
        description: "A <practice> journal for musicians.",
        iconSrc: "/_next/static/media/crescendo.jpg",
        websiteHost: undefined,
      },
      {
        kind: "handoff",
        platform: "ios",
        store: "App Store",
        storeHref: "https://apps.apple.com/app/id6777970332",
        websiteHref: "https://lipsum.fun/apps/crescendo",
      },
    );

    assert.match(html, /Crescendo &amp; &quot;Friends&quot;/);
    assert.match(html, /A &lt;practice&gt; journal for musicians\./);
    assert.match(html, /href="https:\/\/apps\.apple\.com\/app\/id6777970332"/);
    assert.match(html, /Download on the App Store/);
    assert.match(html, /href="https:\/\/lipsum\.fun\/apps\/crescendo"/);
    assert.match(html, /apple-itunes-app" content="app-id=6777970332"/);
    assert.doesNotMatch(html, /target="_blank"/);
  });
});
