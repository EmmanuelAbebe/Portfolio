import { renderToBuffer } from "@react-pdf/renderer";
import { ResumeDocument } from "./ResumeDocument";
import { buildResume, type ResumeOptions } from "./select";

/** Counts page objects; react-pdf writes plain (uncompressed) object dictionaries. */
export function countPdfPages(pdf: Uint8Array): number {
  const text = Buffer.from(pdf).toString("latin1");
  return (text.match(/\/Type\s*\/Page(?![a-zA-Z])/g) ?? []).length;
}

export async function renderResume(options: ResumeOptions) {
  const pdf = await renderToBuffer(<ResumeDocument data={buildResume(options)} />);
  return { pdf, pages: countPdfPages(pdf) };
}
