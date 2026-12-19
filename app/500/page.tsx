import type { Metadata } from "next";
import { StatusPage } from "@/components/status-page";

export const metadata: Metadata = {
  title: "500",
  description:
    "We ran into an unexpected error on our end. Give it a moment and try again.",
  robots: { index: false, follow: false },
};

export default function ServerError() {
  return (
    <StatusPage
      code="500"
      title="Something went wrong"
      description="We ran into an unexpected error on our end. Give it a moment and try again."
    />
  );
}
