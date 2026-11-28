"use client"; // Error boundaries must be Client Components

import ErrorFallback from "@/common/ErrorFallback";
import Header from "@/common/Header";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  return (
    <div className="min-h-svh">
      <Header />
      <ErrorFallback error={error} retry={retry} />
    </div>
  );
}
