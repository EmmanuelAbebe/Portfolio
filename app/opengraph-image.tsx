import { profile } from "@/lib/content/profile";
import { OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = `${profile.name}, ${profile.headline}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({ title: profile.headline, subtitle: profile.description });
}
