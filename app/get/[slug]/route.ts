import { notFound } from "next/navigation";
import { type NextRequest, NextResponse } from "next/server";
import { renderHandoffHtml, resolveAppAction } from "@/lib/app-redirect";
import { findApp } from "@/lib/apps";

const REDIRECT_HEADERS = {
  "Cache-Control": "private, no-store",
  Vary: "User-Agent, Sec-CH-UA-Platform, Sec-CH-UA-Mobile",
  "X-Robots-Tag": "noindex, nofollow",
};

export async function GET(
  request: NextRequest,
  context: RouteContext<"/get/[slug]">,
) {
  const { slug } = await context.params;
  const app = findApp(slug);

  if (!app) {
    notFound();
  }

  const action = resolveAppAction(app, request.headers, request.nextUrl);

  if (action.kind === "handoff") {
    const html = renderHandoffHtml(
      {
        name: app.name,
        description: app.description,
        iconSrc: app.icon.src,
        websiteHost: app.website ? new URL(app.website).host : undefined,
      },
      action,
    );
    return new NextResponse(html, {
      status: 200,
      headers: {
        ...REDIRECT_HEADERS,
        "Content-Type": "text/html; charset=utf-8",
      },
    });
  }

  return NextResponse.redirect(action.destination, {
    status: 302,
    headers: REDIRECT_HEADERS,
  });
}
