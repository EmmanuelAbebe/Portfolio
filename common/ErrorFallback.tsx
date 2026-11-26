"use client";

import { useEffect } from "react";

type Props = {
  /** The thrown value; Client Components can throw non-Errors. */
  error: unknown;
  /** Re-fetches and re-renders the failed segment. */
  retry: () => void;
};

// Shared by app/error.tsx and app/global-error.tsx. Uses plain <a> tags so it
// still works when the error came from the router or the root layout.
export default function ErrorFallback({ error, retry }: Props) {
  // Server Component errors arrive with only a digest that matches the server
  // logs; never show the raw message, which may leak internals.
  const digest =
    error instanceof Error && "digest" in error && typeof error.digest === "string"
      ? error.digest
      : undefined;

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="container py-10 md:py-14">
      <div className="max-w-3xl">
        <p className="font-mono text-sm font-semibold text-red-600">Error</p>
        <h1 className="font-mono text-2xl md:text-3xl font-bold mt-2 mb-3">
          Something went wrong
        </h1>
        <p className="text-sm leading-7 text-slate-700">
          This page hit an unexpected error. Trying again usually fixes it. If it
          keeps happening, let me know through the contact form.
        </p>
        {digest && (
          <p className="mt-3 font-mono text-xs text-slate-500">Reference: {digest}</p>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-5 font-mono text-sm">
          <button
            type="button"
            onClick={() => retry()}
            className="bg-indigo-500 hover:bg-indigo-600 px-5 py-3 font-bold text-white"
          >
            Try again
          </button>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a full reload is the safer recovery after an error */}
          <a href="/" className="text-indigo-600 hover:underline">
            &larr; Home
          </a>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a full reload is the safer recovery after an error */}
          <a href="/#contacts" className="text-indigo-600 hover:underline">
            Contact me
          </a>
        </div>
      </div>
    </main>
  );
}
