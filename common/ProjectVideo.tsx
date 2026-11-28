import { youtubeId } from "@/lib/content/helpers";
import type { ProjectVideo as Video } from "@/lib/content/types";

// Embeds a YouTube demo via youtube-nocookie (no tracking cookies until
// played). Placeholders render as a labelled box and never load YouTube.
export default function ProjectVideo({ video }: { video: Video }) {
  const id = youtubeId(video.url);

  if (video.placeholder || !id) {
    return (
      <div className="aspect-video w-full rounded-xl border-2 border-dashed border-amber-400 bg-amber-50 flex flex-col items-center justify-center gap-2 p-6 text-center font-mono text-sm text-amber-900">
        <p className="font-semibold">Demo video placeholder (development only)</p>
        <p className="break-all text-xs">{video.url}</p>
      </div>
    );
  }

  return (
    <div className="aspect-video w-full overflow-hidden rounded-xl border border-slate-200 bg-black">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}`}
        title={video.title}
        loading="lazy"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="h-full w-full"
      />
    </div>
  );
}
