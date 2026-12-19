"use client";

import { useEffect } from "react";
import { StatusPage } from "@/components/status-page";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusPage
      code="500"
      title="Something went wrong"
      description="We ran into an unexpected error on our end. Give it a moment and try again."
      onRetry={retry}
    />
  );
}
