import type { Metadata } from "next";
import { StatusPage } from "@/components/status-page";

export const metadata: Metadata = {
  title: "404",
  description:
    "This page isn’t here — it may have moved, or the link may be out of date.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <StatusPage
      code="404"
      title="Page not found"
      description="This page isn’t here — it may have moved, or the link may be out of date."
    />
  );
}
