import { notFound } from "next/navigation";
import { type NextRequest, NextResponse } from "next/server";
import { resolveAppRedirect } from "@/lib/app-redirect";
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

  const destination = resolveAppRedirect(app, request.headers, request.nextUrl);
  return NextResponse.redirect(destination, {
    status: 302,
    headers: REDIRECT_HEADERS,
  });
}
