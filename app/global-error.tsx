"use client"; // Error boundaries must be Client Components

import { Geist_Mono } from "next/font/google";
import ErrorFallback from "@/common/ErrorFallback";
import "./globals.css";

const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

// Replaces the root layout when the layout itself fails, so it brings its own
// <html>, <body>, styles and font, and skips the header (which may be what broke).
export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en">
      <body className={`${geistMono.variable} antialiased`}>
        <title>Something went wrong</title>
        <ErrorFallback error={error} retry={retry} />
      </body>
    </html>
  );
}
