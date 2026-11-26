import type { MDXComponents } from "mdx/types";

// Case-study typography, matching the site: monospace, slate text, indigo links.
const components: MDXComponents = {
  h2: ({ children }) => (
    <h2 className="font-mono text-lg md:text-xl font-bold text-slate-900 border-b border-gray-300 pb-2 mt-12 mb-4">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="font-mono text-base font-semibold text-slate-900 mt-8 mb-2">
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="text-sm leading-7 text-slate-700 my-3">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="text-sm leading-7 text-slate-700 list-disc ps-5 my-3 space-y-1">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="text-sm leading-7 text-slate-700 list-decimal ps-5 my-3 space-y-1">
      {children}
    </ol>
  ),
  a: ({ href, children }) => {
    const external = href?.startsWith("http");
    return (
      <a
        href={href}
        className="text-indigo-600 underline underline-offset-2 hover:text-indigo-800"
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      >
        {children}
      </a>
    );
  },
  strong: ({ children }) => (
    <strong className="font-semibold text-slate-900">{children}</strong>
  ),
  code: ({ children }) => (
    <code className="font-mono text-[0.8125rem] bg-slate-100 rounded px-1 py-0.5 text-slate-800">
      {children}
    </code>
  ),
  // Fenced blocks (used for the ASCII architecture diagrams). The inner
  // <code> keeps its inline styles, so reset them here.
  pre: ({ children }) => (
    <pre className="my-5 overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs leading-[1.25] text-slate-800 [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-xs">
      {children}
    </pre>
  ),
  table: ({ children }) => (
    <div className="my-5 overflow-x-auto">
      <table className="w-full text-sm text-left border-collapse">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th className="font-mono font-semibold text-slate-900 border-b border-slate-300 py-2 pe-4 align-bottom">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="text-slate-700 border-b border-slate-200 py-2 pe-4 align-top leading-6">
      {children}
    </td>
  ),
  blockquote: ({ children }) => (
    <blockquote className="my-5 border-l-4 border-indigo-200 ps-4 text-slate-600 [&_p]:my-1">
      {children}
    </blockquote>
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
