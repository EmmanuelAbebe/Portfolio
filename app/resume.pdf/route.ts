import { renderResume } from "@/lib/resume/render";
import { parseOptions } from "@/lib/resume/options";
import { resumeFilename } from "@/lib/resume/select";

export const runtime = "nodejs";

// GET /resume.pdf?preset=frontend&projects=a,b&skills=X,Y[&download=1]
// The URL fully describes the PDF, so it's shareable and safe to cache.
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const options = parseOptions(params);
  const { pdf, pages } = await renderResume(options);
  const disposition = params.get("download") ? "attachment" : "inline";

  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `${disposition}; filename="${resumeFilename(options)}"`,
      // Lets the builder warn when a selection spills onto a second page.
      "X-Resume-Pages": String(pages),
      "Access-Control-Expose-Headers": "X-Resume-Pages",
      // Content only changes on deploy; let the CDN keep each variant.
      "Cache-Control": "public, max-age=0, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
