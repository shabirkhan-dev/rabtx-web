import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

const components: Components = {
  h2: ({ children }) => <h2 className="mt-6 text-[22px] font-semibold leading-tight tracking-[-0.025em] text-foreground">{children}</h2>,
  h3: ({ children }) => <h3 className="mt-2 text-lg font-semibold text-foreground">{children}</h3>,
  a: ({ href, children }) => (
    <a href={href} className="font-medium text-foreground underline decoration-faint/30 underline-offset-[3px] hover:decoration-faint">
      {children}
    </a>
  ),
  strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
  ul: ({ children }) => <ul className="flex list-disc flex-col gap-2.5 pl-5 marker:text-muted">{children}</ul>,
  ol: ({ children }) => <ol className="flex list-decimal flex-col gap-2.5 pl-5 marker:text-muted">{children}</ol>,
  blockquote: ({ children }) => (
    <blockquote className="flex flex-col gap-5 border-l-2 border-faint pl-5 text-muted">{children}</blockquote>
  ),
  pre: ({ children }) => (
    <pre className="my-1 max-w-full overflow-x-auto rounded-xl border border-line bg-inset p-4 font-mono text-[13px] leading-6 sm:p-5 text-foreground [&_code]:border-0 [&_code]:bg-transparent [&_code]:p-0">
      {children}
    </pre>
  ),
  code: ({ children }) => (
    <code className="rounded-[5px] border border-line bg-surface px-1 py-0.5 font-mono text-[13px] text-foreground">
      {children}
    </code>
  ),
  table: ({ children }) => (
    <div className="max-w-full overflow-x-auto">
      <table className="w-full text-left text-sm">{children}</table>
    </div>
  ),
  th: ({ children }) => <th className="border-b border-line py-2 pr-4 font-semibold text-foreground">{children}</th>,
  td: ({ children }) => <td className="border-b border-line py-2 pr-4">{children}</td>,
  hr: () => <hr className="border-line" />,
  // Markdown wraps an image in a paragraph, so the frame and caption are spans laid out as blocks.
  // `![alt](src "caption")`: the title becomes the caption under the screenshot.
  img: ({ src, alt, title }) => (
    <span className="my-2 block">
      {/* eslint-disable-next-line @next/next/no-img-element -- Markdown images have no known size for next/image */}
      <img
        src={typeof src === "string" ? src : undefined}
        alt={alt ?? ""}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full rounded-2xl border border-line"
      />
      {title && <span className="mt-3 block text-sm leading-6 text-muted">{title}</span>}
    </span>
  ),
};

export function PostBody({ markdown }: { markdown: string }) {
  return (
    <div className="mt-8 flex flex-col gap-5 text-base leading-7 text-foreground/85 [overflow-wrap:anywhere] sm:mt-10 sm:gap-6 sm:text-[17px] sm:leading-[30px]">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
