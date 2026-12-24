import type { ReactNode } from "react";
import ReactMarkdown, { defaultUrlTransform, type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { PROFILE } from "@/content/profile";
import { Link } from "@/i18n/navigation";
import { findLesson } from "@/lib/guide";
import { highlight } from "@/lib/highlight";

const GUIDE = "guia:";
const GITHUB = "gh:";

/** `guia:trilha/licao` leva a outra lição e `gh:repositorio/caminho`, ao código. Link quebrado derruba o build. */
function LessonLink({ href = "", children }: { href?: string; children?: ReactNode }) {
  if (href.startsWith(GUIDE)) {
    const [trail, lesson] = href.slice(GUIDE.length).split("/");
    if (!findLesson(trail, lesson)) throw new Error(`Link para lição que não existe: ${href}`);
    return <Link href={{ pathname: "/guia/[trail]/[lesson]", params: { trail, lesson } }} className="link">{children}</Link>;
  }
  const url = href.startsWith(GITHUB) ? `${PROFILE.github}/${href.slice(GITHUB.length)}` : href;
  return <a href={url} rel="noopener noreferrer" className="link">{children}</a>;
}

const COMPONENTS: Components = {
  a: ({ href, children }) => <LessonLink href={href}>{children}</LessonLink>,
  h2: ({ children }) => <h2 className="mt-12 text-2xl">{children}</h2>,
  p: ({ children }) => <p className="mt-4">{children}</p>,
  ul: ({ children }) => <ul className="mt-4 list-disc space-y-2 pl-6 marker:text-action">{children}</ul>,
  ol: ({ children }) => <ol className="mt-4 list-decimal space-y-2 pl-6 marker:font-semibold marker:text-action">{children}</ol>,
  strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
  blockquote: ({ children }) => <aside className="mt-12 rounded-panel bg-accent-soft px-6 pb-6 pt-2 md:px-8">{children}</aside>,
  table: ({ children }) => (
    <div className="mt-6 overflow-x-auto" tabIndex={0} role="group" aria-label="Tabela">
      <table className="w-full min-w-[30rem] border-collapse text-left">{children}</table>
    </div>
  ),
  th: ({ children }) => <th scope="col" className="border-b-2 border-line py-3 pr-4 align-bottom font-semibold">{children}</th>,
  td: ({ children }) => <td className="border-b border-line py-3 pr-4 align-top">{children}</td>,
  pre: ({ children }) => <pre tabIndex={0} aria-label="Exemplo de código" className="mt-6 overflow-x-auto rounded-2xl bg-code p-5 font-mono text-sm leading-relaxed text-on-code [font-variant-ligatures:none]">{children}</pre>,
  code: ({ children }) => {
    const text = String(children);
    if (!text.endsWith("\n")) return <code className="rounded bg-soft px-1.5 py-0.5 font-mono text-[0.9em]">{children}</code>;
    return <code className="block w-max min-w-full">{text.trimEnd().split("\n").map((line, index) => <span key={index} className="block">{highlight(line)}{"\n"}</span>)}</code>;
  },
};

export function Markdown({ children }: { children: string }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={COMPONENTS} urlTransform={(url) => (url.startsWith(GUIDE) || url.startsWith(GITHUB) ? url : defaultUrlTransform(url))}>
      {children}
    </ReactMarkdown>
  );
}
