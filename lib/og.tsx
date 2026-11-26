import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/lib/content/profile";

export const OG_SIZE = { width: 1200, height: 630 };

const font = (file: string) => readFile(join(process.cwd(), "assets/fonts", file));

/** Shared Open Graph card: monospace, white, with the site's indigo accent. */
export async function renderOgImage({ title, subtitle }: { title: string; subtitle: string }) {
  const [regular, bold] = await Promise.all([
    font("GeistMono-Regular.ttf"),
    font("GeistMono-Bold.ttf"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#ffffff",
          color: "#0f172a",
          fontFamily: "Geist Mono",
          borderTop: "16px solid #4f46e5",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, letterSpacing: 2 }}>
          {profile.name.toUpperCase().split(" ").join("·")}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 64, fontWeight: 700, lineHeight: 1.1 }}>
            {title}
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#475569", lineHeight: 1.4 }}>
            {subtitle}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#4f46e5" }}>
          {profile.website.replace(/^https:\/\/(www\.)?/, "")}
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Geist Mono", data: regular, weight: 400, style: "normal" },
        { name: "Geist Mono", data: bold, weight: 700, style: "normal" },
      ],
    }
  );
}

/**
 * "EA" monogram on the site's indigo, used for the favicon and Apple icon.
 * iOS rounds home-screen icons itself (and fills transparent corners black),
 * so the Apple icon passes rounded: false.
 */
export async function renderMonogram(px: number, { rounded = true } = {}) {
  const bold = await font("GeistMono-Bold.ttf");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#4f46e5",
          color: "#ffffff",
          fontFamily: "Geist Mono",
          fontWeight: 700,
          fontSize: px * 0.5,
          letterSpacing: -px * 0.03,
          borderRadius: rounded ? px * 0.18 : 0,
        }}
      >
        {profile.name
          .split(" ")
          .map((part) => part[0])
          .join("")}
      </div>
    ),
    {
      width: px,
      height: px,
      fonts: [{ name: "Geist Mono", data: bold, weight: 700, style: "normal" }],
    }
  );
}
